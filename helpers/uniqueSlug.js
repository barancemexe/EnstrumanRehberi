// Aynı slug'dan iki tane olmasın diye sonuna -2, -3 ekler.
// "fender-stratocaster" varsa yeni kayıt "fender-stratocaster-2" olur.
// excludeId: düzenleme sırasında kaydın kendisini kontrol dışı bırakmak için.
const { Op } = require("sequelize");
const slugField = require("./slugfield");

async function uniqueSlug(Model, text, excludeId = null) {
    const base = slugField(text) || "kayit";
    let slug = base;
    let counter = 2;

    while (true) {
        const where = { slug };
        if (excludeId) where.id = { [Op.ne]: excludeId };
        const exists = await Model.findOne({ where, attributes: ["id"] });
        if (!exists) return slug;
        slug = `${base}-${counter++}`;
    }
}

module.exports = uniqueSlug;
