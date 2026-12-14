// Ana sayfa
const db = require("../../data/db");
const { Product, Category, Brand, News } = require("../../models/associations");

// GET /
exports.index = async (req, res, next) => {
    try {
        const productInclude = [
            { model: Brand, attributes: ["name", "slug"] },
            { model: Category, attributes: ["name", "slug"] }
        ];

        const [featured, categories, latestNews, counts] = await Promise.all([
            Product.findAll({
                where: { isActive: true, isFeatured: true },
                include: productInclude,
                order: [["updatedAt", "DESC"]],
                limit: 8
            }),
            Category.findAll({
                attributes: {
                    include: [
                        [db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.categoryId = category.id AND p.isActive = true)"), "productCount"],
                        // Kategori kartında gösterilecek görsel: kategorinin öne çıkan ürününün fotoğrafı
                        [db.literal("(SELECT p.mainImage FROM products AS p WHERE p.categoryId = category.id AND p.isActive = true AND p.mainImage IS NOT NULL ORDER BY p.isFeatured DESC, p.viewCount DESC LIMIT 1)"), "coverImage"]
                    ]
                },
                order: [["sortOrder", "ASC"], ["name", "ASC"]]
            }),
            News.findAll({
                where: { isActive: true },
                order: [["createdAt", "DESC"]],
                limit: 3
            }),
            Promise.all([Product.count({ where: { isActive: true } }), Brand.count(), Category.count()])
        ]);

        // Öne çıkan ürün seçilmemişse en son eklenen ürünler gösterilir
        const products = featured.length > 0 ? featured : await Product.findAll({
            where: { isActive: true },
            include: productInclude,
            order: [["createdAt", "DESC"]],
            limit: 8
        });

        res.render("site/index", {
            title: "Ana Sayfa",
            products,
            categories,
            latestNews,
            heroProducts: products.filter(p => p.mainImage).slice(0, 3),
            siteCounts: { products: counts[0], brands: counts[1], categories: counts[2] }
        });
    } catch (err) {
        next(err);
    }
};
