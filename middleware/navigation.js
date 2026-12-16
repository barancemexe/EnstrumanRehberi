// Üst menüdeki kategori ağacını (ana gruplar + alt kategoriler) veri tabanından çekip tüm sayfalara gönderir.
const { getTree } = require("../helpers/categoryTree");

module.exports = async (req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api/")) return next();   // JSON isteklerinde menü gerekmez
    try {
        res.locals.navTree = await getTree();
        // Düz liste (alt kategoriler): footer ve eski kullanımlar için
        res.locals.navCategories = res.locals.navTree.flatMap(g => g.children);
    } catch (err) {
        console.error("Menü kategorileri alınamadı:", err.message);
        res.locals.navTree = [];
        res.locals.navCategories = [];
    }
    next();
};
