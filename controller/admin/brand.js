// Marka yönetimi (CRUD)
const db = require("../../data/db");
const { Brand } = require("../../models/associations");
const uniqueSlug = require("../../helpers/uniqueSlug");
const { publicPath, deleteFile, deleteUploaded } = require("../../helpers/files");
const v = require("../../helpers/validate");

const FOLDER = "brands";

function readForm(body) {
    return {
        name: String(body.name || "").trim(),
        country: String(body.country || "").trim(),
        website: String(body.website || "").trim(),
        description: String(body.description || "").trim()
    };
}

function validate(data) {
    const errors = [];
    // Uzunluklar models/brand.js ile aynı: name STRING(100), country STRING(100), website STRING(255)
    v.text(errors, data.name, "Marka adı", { required: true, max: 100 });
    v.text(errors, data.country, "Ülke", { max: 100 });
    v.url(errors, data.website, "Web sitesi", { max: 255 });
    v.text(errors, data.description, "Açıklama", { max: 5000, multiline: true });
    return errors;
}

function renderForm(res, { title, item, action, errors = [], status = 200 }) {
    res.status(status).render("admin/brands/form", { title, item, action, errors });
}

// GET /admin/markalar
exports.list = async (req, res, next) => {
    try {
        const brands = await Brand.findAll({
            attributes: {
                include: [[db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.brandId = brand.id)"), "productCount"]]
            },
            order: [["name", "ASC"]]
        });
        res.render("admin/brands/list", { title: "Markalar", brands });
    } catch (err) {
        next(err);
    }
};

// GET /admin/markalar/ekle
exports.get_create = (req, res) => {
    renderForm(res, { title: "Marka Ekle", item: {}, action: "/admin/markalar/ekle" });
};

// POST /admin/markalar/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, { title: "Marka Ekle", item: data, action: "/admin/markalar/ekle", errors, status: 400 });
        }

        data.slug = await uniqueSlug(Brand, data.name);
        if (req.file) data.logo = publicPath(FOLDER, req.file);

        await Brand.create(data);
        req.session.message = { text: `"${data.name}" markası eklendi.`, class: "success" };
        res.redirect("/admin/markalar");
    } catch (err) {
        next(err);
    }
};

// GET /admin/markalar/:id/duzenle
exports.get_edit = async (req, res, next) => {
    try {
        const brand = await Brand.findByPk(req.params.id);
        if (!brand) return next();
        renderForm(res, { title: "Marka Düzenle", item: brand, action: `/admin/markalar/${brand.id}/duzenle` });
    } catch (err) {
        next(err);
    }
};

// POST /admin/markalar/:id/duzenle
exports.post_edit = async (req, res, next) => {
    try {
        const brand = await Brand.findByPk(req.params.id);
        if (!brand) return next();

        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, {
                title: "Marka Düzenle", item: { ...brand.get(), ...data },
                action: `/admin/markalar/${brand.id}/duzenle`, errors, status: 400
            });
        }

        if (data.name !== brand.name) data.slug = await uniqueSlug(Brand, data.name, brand.id);

        const oldLogo = brand.logo;
        if (req.file) data.logo = publicPath(FOLDER, req.file);
        if (req.body.removeImage === "on" && !req.file) data.logo = null;

        await brand.update(data);
        if (oldLogo && oldLogo !== brand.logo) deleteFile(oldLogo);

        req.session.message = { text: `"${brand.name}" markası güncellendi.`, class: "success" };
        res.redirect("/admin/markalar");
    } catch (err) {
        next(err);
    }
};

// POST /admin/markalar/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const brand = await Brand.findByPk(req.params.id);
        if (!brand) return next();

        try {
            await brand.destroy();
        } catch (err) {
            if (err.name === "SequelizeForeignKeyConstraintError") {
                req.session.message = { text: `"${brand.name}" markasına ait ürünler var. Önce ürünleri silin.`, class: "danger" };
                return res.redirect("/admin/markalar");
            }
            throw err;
        }

        deleteFile(brand.logo);
        req.session.message = { text: `"${brand.name}" markası silindi.`, class: "success" };
        res.redirect("/admin/markalar");
    } catch (err) {
        next(err);
    }
};
