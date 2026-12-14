// Kullanıcı yönetimi (sadece Admin rolü erişebilir - routes/admin.js içinde authorize("Admin"))
const bcrypt = require("bcrypt");
const { Op } = require("sequelize");
const { User, Role } = require("../../models/associations");
const paginate = require("../../helpers/pagination");
const ROLES = require("../../helpers/roles");

const PER_PAGE = 25;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readForm(body) {
    return {
        name: String(body.name || "").trim(),
        surname: String(body.surname || "").trim(),
        email: String(body.email || "").trim().toLowerCase(),
        roleId: parseInt(body.roleId, 10) || null,
        isActive: body.isActive === "on"
    };
}

async function validate(data, password, { isNew, userId }) {
    const errors = [];
    if (!data.name) errors.push("Ad zorunludur.");
    if (!data.surname) errors.push("Soyad zorunludur.");
    if (!EMAIL_REGEX.test(data.email)) errors.push("Geçerli bir e-posta girin.");
    if (!data.roleId || !(await Role.findByPk(data.roleId))) errors.push("Geçerli bir rol seçin.");
    if (isNew && password.length < 6) errors.push("Şifre en az 6 karakter olmalıdır.");
    if (!isNew && password && password.length < 6) errors.push("Yeni şifre en az 6 karakter olmalıdır.");

    const where = { email: data.email };
    if (userId) where.id = { [Op.ne]: userId };
    if (await User.findOne({ where })) errors.push("Bu e-posta başka bir kullanıcıya ait.");
    return errors;
}

async function renderForm(res, { title, item, action, errors = [], status = 200 }) {
    const roles = await Role.findAll({ raw: true });
    res.status(status).render("admin/users/form", { title, item, action, errors, roles });
}

// GET /admin/kullanicilar
exports.list = async (req, res, next) => {
    try {
        const q = String(req.query.q || "").trim();
        const where = q ? {
            [Op.or]: [
                { name: { [Op.like]: `%${q}%` } },
                { surname: { [Op.like]: `%${q}%` } },
                { email: { [Op.like]: `%${q}%` } }
            ]
        } : {};

        const total = await User.count({ where });
        const pagination = paginate(req, total, PER_PAGE);
        const users = await User.findAll({
            where,
            include: { model: Role, attributes: ["name"] },
            attributes: { exclude: ["password"] }, // şifre hash'i view'a hiç gönderilmez
            order: [["createdAt", "DESC"]],
            limit: PER_PAGE,
            offset: pagination.offset
        });
        res.render("admin/users/list", { title: "Kullanıcılar", users, q, pagination });
    } catch (err) {
        next(err);
    }
};

// GET /admin/kullanicilar/ekle
exports.get_create = async (req, res, next) => {
    try {
        const memberRole = await Role.findOne({ where: { name: ROLES.MEMBER } });
        await renderForm(res, { title: "Kullanıcı Ekle", item: { isActive: true, roleId: memberRole && memberRole.id }, action: "/admin/kullanicilar/ekle" });
    } catch (err) {
        next(err);
    }
};

// POST /admin/kullanicilar/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const password = String(req.body.password || "");
        const errors = await validate(data, password, { isNew: true });
        if (errors.length) {
            return await renderForm(res, { title: "Kullanıcı Ekle", item: data, action: "/admin/kullanicilar/ekle", errors, status: 400 });
        }

        await User.create({ ...data, password: await bcrypt.hash(password, 10) });
        req.session.message = { text: `${data.name} ${data.surname} eklendi.`, class: "success" };
        res.redirect("/admin/kullanicilar");
    } catch (err) {
        next(err);
    }
};

// GET /admin/kullanicilar/:id/duzenle
exports.get_edit = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id, { attributes: { exclude: ["password"] } });
        if (!user) return next();
        await renderForm(res, { title: "Kullanıcı Düzenle", item: user, action: `/admin/kullanicilar/${user.id}/duzenle` });
    } catch (err) {
        next(err);
    }
};

// POST /admin/kullanicilar/:id/duzenle
exports.post_edit = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return next();

        const data = readForm(req.body);
        const password = String(req.body.password || "");
        const errors = await validate(data, password, { isNew: false, userId: user.id });

        // Admin kendi hesabını pasif yapamaz veya kendi admin yetkisini kaldıramaz (panele kilitlenmesin)
        if (user.id === req.session.user.id) {
            const adminRole = await Role.findOne({ where: { name: ROLES.ADMIN } });
            if (data.roleId !== adminRole.id) errors.push("Kendi admin yetkinizi kaldıramazsınız.");
            if (!data.isActive) errors.push("Kendi hesabınızı pasif yapamazsınız.");
        }

        if (errors.length) {
            return await renderForm(res, {
                title: "Kullanıcı Düzenle", item: { ...user.get(), ...data, id: user.id },
                action: `/admin/kullanicilar/${user.id}/duzenle`, errors, status: 400
            });
        }

        if (password) data.password = await bcrypt.hash(password, 10);
        await user.update(data);

        req.session.message = { text: `${user.name} ${user.surname} güncellendi.`, class: "success" };
        res.redirect("/admin/kullanicilar");
    } catch (err) {
        next(err);
    }
};

// POST /admin/kullanicilar/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return next();

        if (user.id === req.session.user.id) {
            req.session.message = { text: "Kendi hesabınızı silemezsiniz.", class: "danger" };
            return res.redirect("/admin/kullanicilar");
        }

        await user.destroy(); // yorumları ve favorileri CASCADE ile silinir, haberlerde yazar NULL olur
        req.session.message = { text: `${user.name} ${user.surname} silindi.`, class: "success" };
        res.redirect("/admin/kullanicilar");
    } catch (err) {
        next(err);
    }
};
