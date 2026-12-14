// Resim galerisi albümleri
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const GalleryAlbum = db.define("galleryAlbum", {   // tablo adı: galleryAlbums
    title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT
    },
    coverImage: {
        type: DataTypes.STRING(255)
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    timestamps: true,
    indexes: [{ unique: true, fields: ["slug"], name: "gallery_albums_slug_unique" }]
});

module.exports = GalleryAlbum;
