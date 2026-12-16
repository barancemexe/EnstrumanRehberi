// Giriş, kayıt, çıkış ve şifremi unuttum işlemleri
const crypto = require("crypto");
const { Op } = require("sequelize");
const bcrypt = require("bcrypt"); // npm install bcrypt
const { User, Role } = require("../models/associations");
const ROLES = require("../helpers/roles");
const { safeUrl } = require("../helpers/redirect");
const v = require("../helpers/validate");             // e-posta, ad ve şifre kuralları
const mailer = require("../helpers/mailer");          // e-posta gönderimi (yerel posta kutusu)
const mails = require("../helpers/mailTemplates");    // hoş geldin / şifre sıfırlama e-postaları

const RESET_MINUTES = 60;                              // sıfırlama bağlantısı 1 saat geçerli
const REMEMBER_DAYS = 30;                              // "Beni hatırla" işaretliyse oturum süresi

// Sitenin tam adresi (e-postadaki bağlantılar için). .env'de APP_URL varsa o kullanılır.
const siteUrl = (req) => process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
// Sıfırlama anahtarının veri tabanında saklanan özeti (anahtarın kendisi saklanmaz)
const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

// Giriş yapan kullanıcı için oturumu başlatır (girişte ve kayıttan hemen sonra kullanılır)
async function startSession(req, user, roleName, { remember = false } = {}) {
    // Session Fixation saldırısına karşı girişte yeni bir oturum kimliği oluşturulur
    await new Promise((resolve, reject) => req.session.regenerate(err => err ? reject(err) : resolve()));
    req.session.user = {
        id: user.id,
        name: user.name,
        fullname: `${user.name} ${user.surname}`,
        email: user.email,
        role: roleName
    };
    // "Beni hatırla": çerez 30 gün yaşar; işaretli değilse varsayılan 24 saat (middleware/config_Session.js)
    if (remember) req.session.cookie.maxAge = REMEMBER_DAYS * 24 * 60 * 60 * 1000;
    user.lastLogin = new Date();
    await user.save();
}

// ===================================================================== GİRİŞ
// GET /auth/login
exports.get_login = (req, res) => {
    if (req.session.user) return res.redirect("/");
    res.render("auth/login", { title: "Giriş Yap", url: req.query.url || "", email: "" });
};

// POST /auth/login
exports.post_login = async (req, res, next) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const returnUrl = req.body.url || "";
    const loginPage = "/auth/login" + (returnUrl ? "?url=" + encodeURIComponent(returnUrl) : "");

    // Biçimi bozuk e-posta veya boş şifre: veri tabanına hiç sorulmadan geri gönderilir
    if (!v.isEmail(email) || !password) {
        req.session.message = { text: "Geçerli bir e-posta adresi ve şifre girin.", class: "danger" };
        return res.redirect(loginPage);
    }

    try {
        const user = await User.findOne({ where: { email }, include: { model: Role, attributes: ["name"] } });

        // Güvenlik: "e-posta yok" ile "şifre yanlış" ayrı ayrı söylenmez, saldırgana bilgi verilmez
        if (!user || !(await bcrypt.compare(password, user.password))) {
            req.session.message = { text: "E-posta adresi veya şifre hatalı.", class: "danger" };
            return res.redirect(loginPage);
        }
        if (!user.isActive) {
            req.session.message = { text: "Hesabınız pasif durumda. Yönetici ile iletişime geçin.", class: "warning" };
            return res.redirect(loginPage);
        }

        await startSession(req, user, user.role.name, { remember: req.body.remember === "on" });
        req.session.message = { text: `Hoş geldin, ${user.name}!`, class: "success" };

        // Admin/Editör panele, üyeler ana sayfaya yönlenir (ya da gitmek istedikleri sayfaya)
        const fallback = ROLES.PANEL.includes(user.role.name) ? "/admin" : "/";
        req.session.save(err => err ? next(err) : res.redirect(safeUrl(returnUrl, fallback)));
    } catch (err) {
        next(err);
    }
};

// ===================================================================== KAYIT
// GET /auth/register
exports.get_register = (req, res) => {
    if (req.session.user) return res.redirect("/");
    res.render("auth/register", { title: "Üye Ol", old: {}, errors: [] });
};

// POST /auth/register
exports.post_register = async (req, res, next) => {
    const old = {
        name: String(req.body.name || "").trim(),
        surname: String(req.body.surname || "").trim(),
        email: String(req.body.email || "").trim().toLowerCase(),
        terms: req.body.terms === "on"
    };
    const password = String(req.body.password || "");
    const passwordAgain = String(req.body.passwordAgain || "");

    try {
        // Sunucu tarafı doğrulama (tarayıcıdaki "required" kolayca atlatılabilir, asıl kontrol burada)
        // Kurallar helpers/validate.js içinde: ad/soyad sadece harf, e-posta biçimi, şifre 6-72 bayt
        const errors = [];
        v.personName(errors, old.name, "Ad");
        v.personName(errors, old.surname, "Soyad");
        v.email(errors, old.email);
        v.password(errors, password);
        if (password !== passwordAgain) errors.push("Şifreler birbiriyle eşleşmiyor.");
        if (!old.terms) errors.push("Üyelik için kullanım koşullarını ve aydınlatma metnini onaylamalısınız.");
        if (errors.length === 0 && await User.findOne({ where: { email: old.email } })) {
            errors.push("Bu e-posta adresiyle kayıtlı bir hesap zaten var. Şifrenizi unuttuysanız sıfırlayabilirsiniz.");
        }
        if (errors.length > 0) {
            return res.status(400).render("auth/register", { title: "Üye Ol", old, errors });
        }

        // Kullanıcı veri tabanına kaydedilir (users tablosu). Şifre bcrypt ile hash'lenir, düz metin saklanmaz.
        const memberRole = await Role.findOne({ where: { name: ROLES.MEMBER } });
        const user = await User.create({
            name: old.name,
            surname: old.surname,
            email: old.email,
            password: await bcrypt.hash(password, 10),
            roleId: memberRole.id
        });

        // Hoş geldin e-postası + kayıttan sonra otomatik giriş (gerçek sitelerdeki gibi)
        await mailer.send({ to: user.email, ...mails.welcome({ name: user.name, email: user.email, siteUrl: siteUrl(req) }) });
        await startSession(req, user, memberRole.name);
        req.session.message = { text: `Hesabın oluşturuldu, hoş geldin ${user.name}! ${user.email} adresine bir karşılama e-postası gönderdik.`, class: "success" };
        req.session.save(err => err ? next(err) : res.redirect("/"));
    } catch (err) {
        next(err);
    }
};

// ===================================================================== ŞİFREMİ UNUTTUM
// GET /auth/sifremi-unuttum
exports.get_forgot = (req, res) => {
    res.render("auth/forgot", { title: "Şifremi Unuttum", email: "", sent: req.query.gonderildi === "1", errors: [] });
};

// POST /auth/sifremi-unuttum
exports.post_forgot = async (req, res, next) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    try {
        const errors = [];
        v.email(errors, email);
        if (errors.length) return res.status(400).render("auth/forgot", { title: "Şifremi Unuttum", email, sent: false, errors });

        const user = await User.findOne({ where: { email, isActive: true } });
        if (user) {
            // 32 baytlık rastgele anahtar e-postayla gider; veri tabanına sadece SHA-256 özeti yazılır
            const token = crypto.randomBytes(32).toString("hex");
            user.resetTokenHash = hashToken(token);
            user.resetTokenExpires = new Date(Date.now() + RESET_MINUTES * 60 * 1000);
            await user.save();
            const resetUrl = `${siteUrl(req)}/auth/sifre-sifirla/${token}`;
            await mailer.send({ to: user.email, ...mails.passwordReset({ name: user.name, resetUrl, minutes: RESET_MINUTES }) });
        }
        // Güvenlik: e-posta kayıtlı olsun olmasın aynı cevap verilir (hangi e-postaların üye olduğu öğrenilemez)
        res.redirect("/auth/sifremi-unuttum?gonderildi=1");
    } catch (err) {
        next(err);
    }
};

// Bağlantıdaki anahtarla, süresi dolmamış sıfırlama isteği olan kullanıcıyı bulur
async function findByResetToken(token) {
    if (!/^[a-f0-9]{64}$/.test(String(token))) return null;
    return User.findOne({ where: { resetTokenHash: hashToken(token), resetTokenExpires: { [Op.gt]: new Date() } } });
}

// GET /auth/sifre-sifirla/:token
exports.get_reset = async (req, res, next) => {
    try {
        const user = await findByResetToken(req.params.token);
        res.status(user ? 200 : 400).render("auth/reset", { title: "Yeni Şifre Belirle", token: req.params.token, valid: !!user, errors: [] });
    } catch (err) {
        next(err);
    }
};

// POST /auth/sifre-sifirla/:token
exports.post_reset = async (req, res, next) => {
    const password = String(req.body.password || "");
    const passwordAgain = String(req.body.passwordAgain || "");
    try {
        const user = await findByResetToken(req.params.token);
        if (!user) return res.status(400).render("auth/reset", { title: "Yeni Şifre Belirle", token: "", valid: false, errors: [] });

        const errors = [];
        v.password(errors, password);
        if (password !== passwordAgain) errors.push("Şifreler birbiriyle eşleşmiyor.");
        if (errors.length) return res.status(400).render("auth/reset", { title: "Yeni Şifre Belirle", token: req.params.token, valid: true, errors });

        user.password = await bcrypt.hash(password, 10);
        user.resetTokenHash = null;              // bağlantı tek kullanımlık: kullanıldıktan sonra geçersiz
        user.resetTokenExpires = null;
        await user.save();
        await mailer.send({ to: user.email, ...mails.passwordChanged({ name: user.name, siteUrl: siteUrl(req) }) });

        req.session.message = { text: "Şifren değiştirildi. Yeni şifrenle giriş yapabilirsin.", class: "success" };
        res.redirect("/auth/login");
    } catch (err) {
        next(err);
    }
};

// ===================================================================== ÇIKIŞ
// POST /auth/logout  (çıkış da CSRF korumalı olsun diye POST ile yapılır)
exports.post_logout = (req, res, next) => {
    req.session.destroy(err => {
        if (err) return next(err);
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
};
