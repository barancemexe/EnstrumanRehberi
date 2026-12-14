// Slugify: Başlıkları URL'ye uygun hale getirir.
// "Yeni Başlayanlar İçin Gitar Seçimi" -> "yeni-baslayanlar-icin-gitar-secimi"
const slugify = require("slugify"); // npm install slugify

const options = {
    replacement: "-",  // boşluklar yerine "-" koy
    remove: undefined, // silinecek karakterler için regex (yok)
    lower: true,       // küçük harfe çevir
    strict: true,      // "-" dışındaki özel karakterleri sil
    locale: "tr",      // Türkçe karakterleri doğru çevir (ş->s, ı->i, ğ->g)
    trim: true         // baştaki ve sondaki "-" karakterlerini sil
};

function slugField(str) {
    return slugify(String(str || ""), options);
}

module.exports = slugField;
