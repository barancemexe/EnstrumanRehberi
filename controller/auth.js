// Giriş, kayıt ve çıkış işlemleri
const bcrypt = require("bcrypt"); // npm install bcrypt
const { User, Role } = require("../models/associations");
const ROLES = require("../helpers/roles");
const { safeUrl } = require("../helpers/redirect");
const v = require("../helpers/validate"); // e-posta, ad ve şifre kuralları

// GET /auth/login
exports.get_login = (req, res) => {
    if (req.session.user) return res.redirect("/");
    res.render("auth/login", {
        title: "Giriş Yap",
        url: req.query.url || "",
        email: ""
    });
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
        const user = await User.findOne({
            where: { email },
            include: { model: Role, attributes: ["name"] }
        });

        // Güvenlik: "e-posta yok" ile "şifre yanlış" ayrı ayrı söylenmez, saldırgana bilgi verilmez
        if (!user || !(await bcrypt.compare(password, user.password))) {
            req.session.message = { text: "E-posta adresi veya şifre hatalı.", class: "danger" };
            return res.redirect(loginPage);
        }

        if (!user.isActive) {
            req.session.message = { text: "Hesabınız pasif durumda. Yönetici ile iletişime geçin.", class: "warning" };
            return res.redirect(loginPage);
        }

        // Session Fixation saldırısına karşı girişte yeni bir oturum kimliği oluşturulur
        await new Promise((resolve, reject) => req.session.regenerate(err => err ? reject(err) : resolve()));

        req.session.user = {
            id: user.id,
            name: user.name,
            fullname: `${user.name} ${user.surname}`,
            email: user.email,
            role: user.role.name
        };
        req.session.message = { text: `Hoş geldin, ${user.name}!`, class: "success" };

        user.lastLogin = new Date();
        await user.save();

        // Admin/Editör panele, üyeler ana sayfaya yönlenir (ya da gitmek istedikleri sayfaya)
        const fallback = ROLES.PANEL.includes(user.role.name) ? "/admin" : "/";
        req.session.save(err => err ? next(err) : res.redirect(safeUrl(returnUrl, fallback)));
    } catch (err) {
        next(err);
    }
};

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
        email: String(req.body.email || "").trim().toLowerCase()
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
        if (errors.length === 0 && await User.findOne({ where: { email: old.email } })) {
            errors.push("Bu e-posta adresiyle kayıtlı bir hesap zaten var.");
        }

        if (errors.length > 0) {
            return res.status(400).render("auth/register", { title: "Üye Ol", old, errors });
        }

        const memberRole = await Role.findOne({ where: { name: ROLES.MEMBER } });
        await User.create({
            ...old,
            password: await bcrypt.hash(password, 10), // şifre hash'lenerek kaydedilir
            roleId: memberRole.id
        });

        req.session.message = { text: "Kaydınız tamamlandı. Şimdi giriş yapabilirsiniz.", class: "success" };
        res.redirect("/auth/login");
    } catch (err) {
        next(err);
    }
};

// POST /auth/logout  (çıkış da CSRF korumalı olsun diye POST ile yapılır)
exports.post_logout = (req, res, next) => {
    req.session.destroy(err => {
        if (err) return next(err);
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
};
