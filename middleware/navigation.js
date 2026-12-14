// Üst menüdeki kategori listesini veri tabanından çekip tüm sayfalara gönderir.
const Category = require("../models/category");

module.exports = async (req, res, next) => {
    if (req.method !== "GET") return next();
    try {
        res.locals.navCategories = await Category.findAll({
            attributes: ["name", "slug", "icon"],
            order: [["sortOrder", "ASC"], ["name", "ASC"]],
            raw: true
        });
    } catch (err) {
        console.error("Menü kategorileri alınamadı:", err.message);
        res.locals.navCategories = [];
    }
    next();
};
