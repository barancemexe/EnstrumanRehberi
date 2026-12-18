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
            // Ana sayfada ana gruplar gösterilir. Ürün sayısı ve kapak görseli grubun alt kategorilerinden hesaplanır.
            Category.findAll({
                where: { parentId: null },
                attributes: {
                    include: [
                        [db.literal("(SELECT COUNT(*) FROM products AS p JOIN categories AS c ON c.id = p.categoryId WHERE (c.parentId = category.id OR c.id = category.id) AND p.isActive = true)"), "productCount"],
                        [db.literal("(SELECT p.mainImage FROM products AS p JOIN categories AS c ON c.id = p.categoryId WHERE (c.parentId = category.id OR c.id = category.id) AND p.isActive = true AND p.mainImage IS NOT NULL ORDER BY p.isFeatured DESC, p.viewCount DESC LIMIT 1)"), "coverImage"],
                        [db.literal("(SELECT COUNT(*) FROM categories AS c WHERE c.parentId = category.id)"), "childCount"]
                    ]
                },
                order: [["sortOrder", "ASC"], ["name", "ASC"]]
            }),
            News.findAll({
                where: { isActive: true },
                order: [["createdAt", "DESC"]],
                limit: 3
            }),
            Promise.all([Product.count({ where: { isActive: true } }), Brand.count(), Category.count({ where: { parentId: { [require("sequelize").Op.ne]: null } } })])
        ]);

        // Öne çıkan ürün seçilmemişse en son eklenen ürünler gösterilir
        const products = featured.length > 0 ? featured : await Product.findAll({
            where: { isActive: true },
            include: productInclude,
            order: [["createdAt", "DESC"]],
            limit: 8
        });

        const [heroNews, latestProducts, topBrands, subCategories] = await Promise.all([
            // Vitrin (carousel) slaytları: kapak görseli olan en son haber ve duyurular
            News.findAll({
                where: { isActive: true, image: { [require("sequelize").Op.ne]: null } },
                order: [["createdAt", "DESC"]],
                limit: 6
            }),
            // Yeni eklenenler şeridi
            Product.findAll({
                where: { isActive: true },
                include: productInclude,
                order: [["createdAt", "DESC"], ["id", "DESC"]],
                limit: 12
            }),
            // Popüler markalar: en çok ürünü olan 16 marka (alt sorgu ile ürün sayısı)
            Brand.findAll({
                attributes: ["name", "slug", [db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.brandId = brand.id AND p.isActive = true)"), "productCount"]],
                order: [[db.literal("productCount"), "DESC"], ["name", "ASC"]],
                limit: 16
            }),
            // Alt kategoriler: her ana grubun altında resimli kart olarak gösterilir (kapak görseli = kategorinin öne çıkan ürünü)
            Category.findAll({
                where: { parentId: { [require("sequelize").Op.ne]: null } },
                attributes: {
                    include: [
                        [db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.categoryId = category.id AND p.isActive = true)"), "productCount"],
                        [db.literal("(SELECT p.mainImage FROM products AS p WHERE p.categoryId = category.id AND p.isActive = true AND p.mainImage IS NOT NULL ORDER BY p.isFeatured DESC, p.viewCount DESC LIMIT 1)"), "coverImage"]
                    ]
                },
                order: [["sortOrder", "ASC"], ["name", "ASC"]]
            })
        ]);

        // Her ana gruba kendi alt kategorilerini (ürünü olanları) ekle
        const categoryGroups = categories.map(g => ({
            group: g,
            children: subCategories.filter(c => c.parentId === g.id && Number(c.get("productCount")) > 0)
        })).filter(x => x.children.length);

        res.render("site/index", {
            heroNews,
            categoryGroups,
            latestProducts,
            topBrands,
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
