// Ürünün teknik özellikleri (anahtar - değer şeklinde)
// Örn: name="Tuş Sayısı", value="88"  |  name="Gövde Ağacı", value="Kızılağaç"
// Her kategorinin özellikleri farklı olduğu için ayrı tabloda tutulur.
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const ProductSpec = db.define("productSpec", {   // tablo adı: productSpecs
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    value: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    sortOrder: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, { timestamps: false });

module.exports = ProductSpec;
