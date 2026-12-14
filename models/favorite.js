// Favoriler: kullanıcılar ile ürünler arasındaki çoka-çok (many-to-many) ilişkinin ara tablosu.
// Bir kullanıcının birçok favori ürünü, bir ürünün de birçok kullanıcısı olabilir.
const db = require("../data/db");

const Favorite = db.define("favorite", {}, { timestamps: true });   // tablo adı: favorites (userId, productId)

module.exports = Favorite;
