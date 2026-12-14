// Kategori ağacı yardımcıları.
// Veri tabanında kategoriler parentId ile iki seviyeli bir ağaç oluşturur:
//   Telli Çalgılar (parentId = NULL)
//     ├── Elektro Gitar (parentId = Telli Çalgılar'ın id'si)
//     └── Bas Gitar ...
const db = require("../data/db");
const Category = require("../models/category");

// Ana grupları alt kategorileri ve ürün sayılarıyla birlikte döndürür (menü ve filtre paneli için)
async function getTree() {
    const categories = await Category.findAll({
        attributes: {
            include: [[
                db.literal("(SELECT COUNT(*) FROM products AS p WHERE p.categoryId = category.id AND p.isActive = true)"),
                "productCount"
            ]]
        },
        order: [["sortOrder", "ASC"], ["name", "ASC"]],
        raw: true
    });

    const groups = categories.filter(c => !c.parentId);
    return groups.map(g => {
        const children = categories
            .filter(c => c.parentId === g.id)
            .map(c => ({ ...c, productCount: Number(c.productCount) }));
        return {
            ...g,
            children,
            productCount: children.reduce((sum, c) => sum + c.productCount, Number(g.productCount))
        };
    });
}

// Bir kategori slug'ının kapsadığı kategori id'leri: grup ise kendisi + tüm alt kategorileri
async function idsForSlug(slug) {
    const category = await Category.findOne({ where: { slug }, include: { model: Category, as: "children", attributes: ["id"] } });
    if (!category) return { category: null, ids: [] };
    return { category, ids: [category.id, ...category.children.map(c => c.id)] };
}

module.exports = { getTree, idsForSlug };
