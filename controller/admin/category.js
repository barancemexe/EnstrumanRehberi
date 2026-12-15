// Kategori yönetimi (CRUD: Create - Read - Update - Delete)
const db = require("../../data/db");
const { Category } = require("../../models/associations");
const uniqueSlug = require("../../helpers/uniqueSlug");
const { publicPath, deleteFile, deleteUploaded } = require("../../helpers/files");
const v = require("../../helpers/validate");

const FOLDER = "categories";

function readForm(body) {
    return {
        name: String(body.name || "").trim(),
        description: String(body.description || "").trim(),
        icon: String(body.icon || "").trim() || "bi-music-note-beamed",
        sortOrder: parseInt(body.sortOrder, 10) || 0,
        parentId: parseInt(body.parentId, 10) || null   // boşsa ana grup
    };
}

// Kategori ağacı iki seviyelidir: ana grup > alt kategori
async function validate(data, currentId = null) {
    const errors = [];
    // Uzunluklar models/category.js ile aynı: name STRING(100), icon STRING(50)
    v.text(errors, data.name, "Kategori adı", { required: true, max: 100 });
    v.text(errors, data.description, "Açıklama", { max: 5000, multiline: true });
    v.text(errors, data.icon, "İkon", { max: 50 });
    v.icon(errors, data.icon);
    if (data.parentId) {
        if (data.parentId === currentId) errors.push("Bir kategori kendisinin üst kategorisi olamaz.");
        const parent = await Category.findByPk(data.parentId);
        if (!parent) errors.push("Seçilen üst kategori bulunamadı.");
        else if (parent.parentId) errors.push("Üst kategori olarak sadece ana gruplar seçilebilir.");
        if (currentId && await Category.count({ where: { parentId: currentId } }) > 0) {
            errors.push("Alt kategorisi olan bir ana grup başka bir grubun altına taşınamaz.");
        }
    }
    return errors;
}

async function renderForm(res, { title, item, action, errors = [], status = 200 }) {
    // Üst kategori seçeneği olarak sadece ana gruplar (kendisi hariç)
    const groups = await Category.findAll({ where: { parentId: null }, order: [["sortOrder", "ASC"]], raw: true });
    res.status(status).render("admin/categories/form", {
        title, item, action, errors,
        groups: groups.filter(g => !item.id || g.id !== item.id)
    });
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
        // Ağaç sırası: her ana grubun hemen altında kendi alt kategorileri
        const groups = categories.filter(c => !c.parentId);
        const ordered = [];
        groups.forEach(g => {
            ordered.push({ item: g, level: 0 });
            categories.filter(c => c.parentId === g.id).forEach(c => ordered.push({ item: c, level: 1 }));
        });
        res.render("admin/categories/list", { title: "Kategoriler", rows: ordered });
    } catch (err) {
        next(err);
    }
};

// GET /admin/kategoriler/ekle
exports.get_create = async (req, res, next) => {
    try {
        await renderForm(res, { title: "Kategori Ekle", item: { parentId: parseInt(req.query.ust, 10) || null }, action: "/admin/kategoriler/ekle" });
    } catch (err) {
        next(err);
    }
};

// POST /admin/kategoriler/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const errors = await validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return await renderForm(res, { title: "Kategori Ekle", item: data, action: "/admin/kategoriler/ekle", errors, status: 400 });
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
        await renderForm(res, { title: "Kategori Düzenle", item: category, action: `/admin/kategoriler/${category.id}/duzenle` });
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
        const errors = await validate(data, category.id);
        if (errors.length) {
            deleteUploaded(req);
            return await renderForm(res, {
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
                req.session.message = { text: `"${category.name}" kategorisine bağlı ürünler veya alt kategoriler var. Önce onları silin veya başka kategoriye taşıyın.`, class: "danger" };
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
