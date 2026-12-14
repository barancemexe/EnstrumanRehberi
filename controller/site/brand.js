// Marka dizini ve marka sayfası
const db = require("../../data/db");
const { Brand, Product, Category } = require("../../models/associations");

// Türkçe alfabetik sıralama ve baş harf (A-Z barı için)
const collator = new Intl.Collator("tr");
const firstLetter = (name) => name.charAt(0).toLocaleUpperCase("tr");

// GET /markalar
exports.list = async (req, res, next) => {
    try {
        const brands = await Brand.findAll({
            attributes: {
                include: [
                    [db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.brandId = brand.id AND p.isActive = true)"), "productCount"],
                    // Markanın ürün bulunan kategorileri (virgülle ayrılmış), kartta gösterilir
                    [db.literal("(SELECT GROUP_CONCAT(DISTINCT c.name ORDER BY c.name SEPARATOR ', ') FROM products AS p JOIN categories AS c ON c.id = p.categoryId WHERE p.brandId = brand.id AND p.isActive = true)"), "categoryNames"]
                ]
            }
        });
        brands.sort((a, b) => collator.compare(a.name, b.name));

        // Harflere göre grupla: { A: [...], B: [...] }
        const groups = {};
        brands.forEach(b => {
            const letter = firstLetter(b.name);
            (groups[letter] = groups[letter] || []).push(b);
        });

        res.render("site/brands", {
            title: "Markalar",
            metaDescription: "Sitedeki tüm müzik aleti markaları: gitar, piyano, davul, üflemeli çalgılar, amfi ve aksesuar markaları.",
            groups,
            letters: Object.keys(groups).sort(collator.compare),
            total: brands.length
        });
    } catch (err) {
        next(err);
    }
};

// GET /marka/:slug
exports.detail = async (req, res, next) => {
    try {
        const brand = await Brand.findOne({ where: { slug: req.params.slug } });
        if (!brand) return next();

        const products = await Product.findAll({
            where: { brandId: brand.id, isActive: true },
            include: [{ model: Brand, attributes: ["name", "slug"] }, { model: Category, attributes: ["name", "slug"] }],
            order: [["isFeatured", "DESC"], ["name", "ASC"]]
        });

        res.render("site/brand", {
            title: brand.name,
            metaDescription: brand.description,
            brand,
            products
        });
    } catch (err) {
        next(err);
    }
};
