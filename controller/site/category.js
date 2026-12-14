// Kategori sayfası.
//  - Ana grup (örn. "Üflemeli Çalgılar"): alt kategori kartları + gruptaki tüm ürünler
//  - Alt kategori (örn. "Saksafon"): tanıtım yazısı + o kategorinin ürünleri
const { Op } = require("sequelize");
const { Category, Product, Brand } = require("../../models/associations");
const { getTree } = require("../../helpers/categoryTree");

// GET /kategori/:slug
exports.detail = async (req, res, next) => {
    try {
        const category = await Category.findOne({
            where: { slug: req.params.slug },
            include: [
                { model: Category, as: "parent" },
                { model: Category, as: "children" }
            ],
            order: [[{ model: Category, as: "children" }, "sortOrder", "ASC"]]
        });
        if (!category) return next();

        const isGroup = category.children.length > 0;
        const ids = [category.id, ...category.children.map(c => c.id)];

        const products = await Product.findAll({
            where: { categoryId: { [Op.in]: ids }, isActive: true },
            include: [{ model: Brand, attributes: ["name", "slug"] }, { model: Category, attributes: ["name", "slug"] }],
            order: [["isFeatured", "DESC"], ["viewCount", "DESC"], ["name", "ASC"]]
        });

        // Grup sayfasında alt kategori kartları için ürün sayıları ve kapak görselleri
        let subcategories = [];
        if (isGroup) {
            const tree = await getTree();
            const group = tree.find(g => g.id === category.id);
            subcategories = (group ? group.children : []).map(c => ({
                ...c,
                cover: (products.find(p => p.categoryId === c.id && p.mainImage) || {}).mainImage
            }));
        }

        res.render("site/category", {
            title: category.name,
            metaDescription: category.description ? category.description.slice(0, 160) : undefined,
            category,
            isGroup,
            subcategories,
            products
        });
    } catch (err) {
        next(err);
    }
};
