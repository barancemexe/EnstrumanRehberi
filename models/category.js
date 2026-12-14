// Enstrüman kategorileri: Elektro Gitar, Dijital Piyano, Bateri ...
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const Category = db.define("category", {   // tablo adı: categories
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    slug: {   // URL'de kullanılan hali: "elektro-gitar"
        type: DataTypes.STRING(150),
        allowNull: false
    },
    description: {   // kategori tanıtım yazısı
        type: DataTypes.TEXT
    },
    icon: {   // Bootstrap Icons sınıf adı, örn: "bi-lightning-charge"
        type: DataTypes.STRING(50),
        defaultValue: "bi-music-note-beamed"
    },
    image: {   // kapak görselinin yolu
        type: DataTypes.STRING(255)
    },
    sortOrder: {   // menüdeki sıra
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    timestamps: true,
    indexes: [{ unique: true, fields: ["slug"], name: "categories_slug_unique" }]
});

module.exports = Category;
