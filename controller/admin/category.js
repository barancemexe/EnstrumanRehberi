// Kategori yönetimi (CRUD: Create - Read - Update - Delete)
const db = require("../../data/db");
const { Category } = require("../../models/associations");
const uniqueSlug = require("../../helpers/uniqueSlug");
const { publicPath, deleteFile, deleteUploaded } = require("../../helpers/files");

const FOLDER = "categories";

function readForm(body) {
    return {
        name: String(body.name || "").trim(),
        description: String(body.description || "").trim(),
        icon: String(body.icon || "").trim() || "bi-music-note-beamed",
        sortOrder: parseInt(body.sortOrder, 10) || 0
    };
}

function validate(data) {
    const errors = [];
    if (!data.name) errors.push("Kategori adı zorunludur.");
    if (data.name.length > 100) errors.push("Kategori adı en fazla 100 karakter olabilir.");
    return errors;
}

function renderForm(res, { title, item, action, errors = [], status = 200 }) {
    res.status(status).render("admin/categories/form", { title, item, action, errors });
}

// GET /admin/kategoriler
exports.list = async (req, res, next) => {
    try {
        const categories = await Category.findAll({
            attributes: {
                include: [[db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.categoryId = category.id)"), "productCount"]]
            },
            order: [["sortOrder", "ASC"], ["name", "ASC"]]
        });
        res.render("admin/categories/list", { title: "Kategoriler", categories });
    } catch (err) {
        next(err);
    }
};

// GET /admin/kategoriler/ekle
exports.get_create = (req, res) => {
    renderForm(res, { title: "Kategori Ekle", item: {}, action: "/admin/kategoriler/ekle" });
};

// POST /admin/kategoriler/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, { title: "Kategori Ekle", item: data, action: "/admin/kategoriler/ekle", errors, status: 400 });
        }

        data.slug = await uniqueSlug(Category, data.name);
        if (req.file) data.image = publicPath(FOLDER, req.file);

        await Category.create(data);
        req.session.message = { text: `"${data.name}" kategorisi eklendi.`, class: "success" };
        res.redirect("/admin/kategoriler");
    } catch (err) {
        next(err);
    }
};

// GET /admin/kategoriler/:id/duzenle
exports.get_edit = async (req, res, next) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) return next();
        renderForm(res, { title: "Kategori Düzenle", item: category, action: `/admin/kategoriler/${category.id}/duzenle` });
    } catch (err) {
        next(err);
    }
};

// POST /admin/kategoriler/:id/duzenle
exports.post_edit = async (req, res, next) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) return next();

        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, {
                title: "Kategori Düzenle", item: { ...category.get(), ...data },
                action: `/admin/kategoriler/${category.id}/duzenle`, errors, status: 400
            });
        }

        // İsim değiştiyse slug da güncellenir
        if (data.name !== category.name) data.slug = await uniqueSlug(Category, data.name, category.id);

        const oldImage = category.image;
        if (req.file) data.image = publicPath(FOLDER, req.file);
        if (req.body.removeImage === "on" && !req.file) data.image = null;

        await category.update(data);
        if (oldImage && oldImage !== category.image) deleteFile(oldImage);

        req.session.message = { text: `"${category.name}" kategorisi güncellendi.`, class: "success" };
        res.redirect("/admin/kategoriler");
    } catch (err) {
        next(err);
    }
};

// POST /admin/kategoriler/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) return next();

        try {
            await category.destroy();
        } catch (err) {
            // İlişkide onDelete: RESTRICT olduğu için içinde ürün olan kategori silinemez
            if (err.name === "SequelizeForeignKeyConstraintError") {
                req.session.message = { text: `"${category.name}" kategorisinde ürünler var. Önce ürünleri silin veya başka kategoriye taşıyın.`, class: "danger" };
                return res.redirect("/admin/kategoriler");
            }
            throw err;
        }

        deleteFile(category.image);
        req.session.message = { text: `"${category.name}" kategorisi silindi.`, class: "success" };
        res.redirect("/admin/kategoriler");
    } catch (err) {
        next(err);
    }
};
