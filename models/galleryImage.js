// Galeri albümlerindeki fotoğraflar
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const GalleryImage = db.define("galleryImage", {   // tablo adı: galleryImages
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

module.exports = GalleryImage;
