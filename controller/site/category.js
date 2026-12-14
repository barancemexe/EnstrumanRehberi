// Kategori sayfası: kategori tanıtım yazısı + o kategorideki ürünler
const { Category, Product, Brand } = require("../../models/associations");

// GET /kategori/:slug
exports.detail = async (req, res, next) => {
    try {
        const category = await Category.findOne({ where: { slug: req.params.slug } });
        if (!category) return next();

        const products = await Product.findAll({
            where: { categoryId: category.id, isActive: true },
            include: { model: Brand, attributes: ["name", "slug"] },
            order: [["isFeatured", "DESC"], ["name", "ASC"]]
        });

        res.render("site/category", {
            title: category.name,
            metaDescription: category.description ? category.description.slice(0, 160) : undefined,
            category,
            products
        });
    } catch (err) {
        next(err);
    }
};
