// Ürün yönetimi (CRUD) + ürün özellikleri + ürün görselleri
const { Op } = require("sequelize");
const db = require("../../data/db");
const { Product, Category, Brand, ProductSpec, ProductImage } = require("../../models/associations");
const uniqueSlug = require("../../helpers/uniqueSlug");
const paginate = require("../../helpers/pagination");
const { publicPath, deleteFile, deleteUploaded } = require("../../helpers/files");
const v = require("../../helpers/validate");

const FOLDER = "products";
const PER_PAGE = 20;
const MAX_PRICE = 100000000; // 100 milyon TL: INTEGER.UNSIGNED sütununun taşmasını önler

// "12.000" -> 12000 (rakam dışı karakterler atılır)
const toInt = (value) => {
    const n = parseInt(String(value || "").replace(/\D/g, ""), 10);
    return Number.isFinite(n) ? n : null;
};

function readForm(body) {
    return {
        name: String(body.name || "").trim(),
        summary: String(body.summary || "").trim(),
        description: String(body.description || ""),
        level: Product.LEVELS.includes(body.level) ? body.level : Product.LEVELS[0],
        minPrice: toInt(body.minPrice),
        maxPrice: toInt(body.maxPrice),
        pros: String(body.pros || "").trim(),
        cons: String(body.cons || "").trim(),
        manufacturerUrl: String(body.manufacturerUrl || "").trim(),
        storeUrl: String(body.storeUrl || "").trim() || null,
        isActive: body.isActive === "on",
        isFeatured: body.isFeatured === "on",
        categoryId: toInt(body.categoryId),
        brandId: toInt(body.brandId)
    };
}

// Formdaki "özellik adı / değeri" satırlarını diziye çevirir. Boş satırlar atlanır.
function readSpecs(body) {
    const names = [].concat(body.specName || []);
    const values = [].concat(body.specValue || []);
    return names
        .map((name, i) => ({ name: String(name).trim(), value: String(values[i] || "").trim() }))
        .filter(s => s.name && s.value)
        .map((s, i) => ({ ...s, sortOrder: i }));
}

// Uzunluklar models/product.js ve models/productSpec.js ile aynı
function validate(data, specs = []) {
    const errors = [];
    v.text(errors, data.name, "Ürün adı", { required: true, max: 150 });
    if (!data.categoryId) errors.push("Kategori seçmelisiniz.");
    if (!data.brandId) errors.push("Marka seçmelisiniz.");
    v.text(errors, data.summary, "Kısa açıklama", { max: 500, multiline: true });
    v.text(errors, data.description, "Açıklama", { max: 100000, multiline: true });
    v.text(errors, data.pros, "Artılar", { max: 5000, multiline: true });
    v.text(errors, data.cons, "Eksiler", { max: 5000, multiline: true });
    if ((data.minPrice || 0) > MAX_PRICE || (data.maxPrice || 0) > MAX_PRICE) errors.push("Fiyat en fazla 100.000.000 TL olabilir.");
    if (data.minPrice && data.maxPrice && data.minPrice > data.maxPrice) errors.push("En düşük fiyat en yüksek fiyattan büyük olamaz.");
    v.url(errors, data.manufacturerUrl, "Üretici linki", { max: 500 });
    v.url(errors, data.storeUrl, "Mağaza linki", { max: 500 });
    specs.forEach((s, i) => {
        v.text(errors, s.name, `${i + 1}. özellik adı`, { max: 100 });
        v.text(errors, s.value, `${i + 1}. özellik değeri`, { max: 255 });
    });
    return errors;
}

async function renderForm(res, { title, item, specs, images = [], action, errors = [], status = 200 }) {
    const [categories, brands] = await Promise.all([
        Category.findAll({ order: [["sortOrder", "ASC"]], raw: true }),
        Brand.findAll({ order: [["name", "ASC"]], raw: true })
    ]);
    res.status(status).render("admin/products/form", {
        title, item, specs, images, action, errors, categories, brands, levels: Product.LEVELS
    });
}

// GET /admin/urunler?q=&kategori=
exports.list = async (req, res, next) => {
    try {
        const q = String(req.query.q || "").trim();
        const categoryId = parseInt(req.query.kategori, 10) || null;

        const where = {};
        if (q) where.name = { [Op.like]: `%${q}%` };
        if (categoryId) where.categoryId = categoryId;

        const total = await Product.count({ where });
        const pagination = paginate(req, total, PER_PAGE);

        const [products, categories] = await Promise.all([
            Product.findAll({
                where,
                include: [{ model: Category, attributes: ["name"] }, { model: Brand, attributes: ["name"] }],
                order: [["updatedAt", "DESC"]],
                limit: PER_PAGE,
                offset: pagination.offset
            }),
            Category.findAll({ order: [["sortOrder", "ASC"]], raw: true })
        ]);

        res.render("admin/products/list", { title: "Ürünler", products, categories, q, categoryId, pagination });
    } catch (err) {
        next(err);
    }
};

// GET /admin/urunler/ekle
exports.get_create = async (req, res, next) => {
    try {
        await renderForm(res, {
            title: "Ürün Ekle",
            item: { isActive: true },
            specs: [],
            action: "/admin/urunler/ekle"
        });
    } catch (err) {
        next(err);
    }
};

// POST /admin/urunler/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const specs = readSpecs(req.body);
        const errors = validate(data, specs);
        if (errors.length) {
            deleteUploaded(req);
            return await renderForm(res, { title: "Ürün Ekle", item: data, specs, action: "/admin/urunler/ekle", errors, status: 400 });
        }

        data.slug = await uniqueSlug(Product, data.name);
        const files = req.files || {};
        if (files.mainImage) data.mainImage = publicPath(FOLDER, files.mainImage[0]);

        // Transaction: ürün, özellikleri ve görselleri ya hep birlikte kaydedilir ya da hiçbiri.
        // Ortada bir hata olursa yapılan tüm işlemler geri alınır (rollback).
        await db.transaction(async (t) => {
            const product = await Product.create(data, { transaction: t });

            if (specs.length) {
                await ProductSpec.bulkCreate(specs.map(s => ({ ...s, productId: product.id })), { transaction: t });
            }
            if (files.images) {
                await ProductImage.bulkCreate(files.images.map((f, i) => ({
                    path: publicPath(FOLDER, f), sortOrder: i, productId: product.id
                })), { transaction: t });
            }
        });

        req.session.message = { text: `"${data.name}" ürünü eklendi.`, class: "success" };
        res.redirect("/admin/urunler");
    } catch (err) {
        next(err);
    }
};

// GET /admin/urunler/:id/duzenle
exports.get_edit = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ model: ProductSpec, as: "specs" }, { model: ProductImage, as: "images" }],
            order: [[{ model: ProductSpec, as: "specs" }, "sortOrder", "ASC"], [{ model: ProductImage, as: "images" }, "sortOrder", "ASC"]]
        });
        if (!product) return next();

        await renderForm(res, {
            title: "Ürün Düzenle",
            item: product,
            specs: product.specs,
            images: product.images,
            action: `/admin/urunler/${product.id}/duzenle`
        });
    } catch (err) {
        next(err);
    }
};

// POST /admin/urunler/:id/duzenle
exports.post_edit = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, { include: { model: ProductImage, as: "images" } });
        if (!product) return next();

        const data = readForm(req.body);
        const specs = readSpecs(req.body);
        const errors = validate(data, specs);
        if (errors.length) {
            deleteUploaded(req);
            return await renderForm(res, {
                title: "Ürün Düzenle", item: { ...product.get(), ...data }, specs, images: product.images,
                action: `/admin/urunler/${product.id}/duzenle`, errors, status: 400
            });
        }

        if (data.name !== product.name) data.slug = await uniqueSlug(Product, data.name, product.id);

        const files = req.files || {};
        const oldMainImage = product.mainImage;
        if (files.mainImage) data.mainImage = publicPath(FOLDER, files.mainImage[0]);

        await db.transaction(async (t) => {
            await product.update(data, { transaction: t });

            // Özellikler: eskiler silinip formdaki güncel liste yeniden yazılır
            await ProductSpec.destroy({ where: { productId: product.id }, transaction: t });
            if (specs.length) {
                await ProductSpec.bulkCreate(specs.map(s => ({ ...s, productId: product.id })), { transaction: t });
            }

            if (files.images) {
                const start = product.images.length;
                await ProductImage.bulkCreate(files.images.map((f, i) => ({
                    path: publicPath(FOLDER, f), sortOrder: start + i, productId: product.id
                })), { transaction: t });
            }
        });

        if (files.mainImage && oldMainImage) deleteFile(oldMainImage);

        req.session.message = { text: `"${product.name}" ürünü güncellendi.`, class: "success" };
        res.redirect(`/admin/urunler/${product.id}/duzenle`);
    } catch (err) {
        next(err);
    }
};

// POST /admin/urunler/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, { include: { model: ProductImage, as: "images" } });
        if (!product) return next();

        const filesToDelete = [product.mainImage, ...product.images.map(i => i.path)];

        // onDelete: CASCADE sayesinde özellikler, görseller, yorumlar ve favoriler de silinir
        await product.destroy();
        filesToDelete.forEach(deleteFile);

        req.session.message = { text: `"${product.name}" ürünü silindi.`, class: "success" };
        res.redirect("/admin/urunler");
    } catch (err) {
        next(err);
    }
};

// POST /admin/urunler/gorsel/:id/sil   (ürün galerisinden tek bir görsel siler)
exports.post_deleteImage = async (req, res, next) => {
    try {
        const image = await ProductImage.findByPk(req.params.id);
        if (!image) return next();

        await image.destroy();
        deleteFile(image.path);

        req.session.message = { text: "Görsel silindi.", class: "success" };
        res.redirect(`/admin/urunler/${image.productId}/duzenle#gorseller`);
    } catch (err) {
        next(err);
    }
};
