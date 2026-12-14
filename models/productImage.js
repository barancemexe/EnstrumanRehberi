// Ürün detay sayfasındaki fotoğraf galerisi
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const ProductImage = db.define("productImage", {   // tablo adı: productImages
    path: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    caption: {
        type: DataTypes.STRING(255)
    },
    sortOrder: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, { timestamps: true });

module.exports = ProductImage;
