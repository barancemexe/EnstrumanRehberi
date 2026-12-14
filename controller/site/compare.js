// Ürün karşılaştırma. Seçilen ürünlerin id'leri session'da (req.session.compare) tutulur.
const { Op } = require("sequelize");
const { Product, Brand, Category, ProductSpec } = require("../../models/associations");
const { backUrl } = require("../../helpers/redirect");

const MAX_COMPARE = 3;

// GET /karsilastir
exports.index = async (req, res, next) => {
    try {
        const ids = req.session.compare || [];
        const products = ids.length === 0 ? [] : await Product.findAll({
            where: { id: { [Op.in]: ids }, isActive: true },
            include: [
                { model: Brand, attributes: ["name"] },
                { model: Category, attributes: ["name", "slug"] },
                { model: ProductSpec, as: "specs" }
            ]
        });

        // Tüm ürünlerdeki özellik adlarını birleştir (tablonun satırları)
        const specNames = [];
        products.forEach(p => p.specs
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .forEach(s => { if (!specNames.includes(s.name)) specNames.push(s.name); }));

        // Her ürün için { özellikAdı: değer } sözlüğü
        const specMap = products.map(p => Object.fromEntries(p.specs.map(s => [s.name, s.value])));

        res.render("site/compare", { title: "Karşılaştır", products, specNames, specMap, max: MAX_COMPARE });
    } catch (err) {
        next(err);
    }
};

// POST /karsilastir/:id/ekle
exports.post_add = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id, { attributes: ["id", "name"] });
        if (!product) return next();

        const list = req.session.compare || [];
        if (list.includes(product.id)) {
            req.session.message = { text: `${product.name} zaten karşılaştırma listesinde.`, class: "info" };
        } else if (list.length >= MAX_COMPARE) {
            req.session.message = { text: `En fazla ${MAX_COMPARE} ürün karşılaştırabilirsiniz.`, class: "warning" };
        } else {
            list.push(product.id);
            req.session.compare = list;
            req.session.message = { text: `${product.name} karşılaştırma listesine eklendi.`, class: "success" };
        }
        res.redirect(backUrl(req, "/karsilastir"));
    } catch (err) {
        next(err);
    }
};

// POST /karsilastir/:id/cikar
exports.post_remove = (req, res) => {
    const id = parseInt(req.params.id, 10);
    req.session.compare = (req.session.compare || []).filter(x => x !== id);
    res.redirect(backUrl(req, "/karsilastir"));
};

// POST /karsilastir/temizle
exports.post_clear = (req, res) => {
    req.session.compare = [];
    res.redirect("/karsilastir");
};
