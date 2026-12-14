// Duyuru - Haber modülü (rehber yazıları, yeni modeller, kampanyalar)
// Hocanın örneğindeki "anc" tablosunun karşılığı
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const News = db.define("news", {   // tablo adı: news
    title: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(250),
        allowNull: false
    },
    summary: {
        type: DataTypes.STRING(500)
    },
    content: {   // CKEditor ile yazılan HTML içerik
        type: DataTypes.TEXT("long"),
        allowNull: false
    },
    image: {
        type: DataTypes.STRING(255)
    },
    videoUrl: {   // YouTube linki: haber sayfasında gömülü video olarak gösterilir
        type: DataTypes.STRING(255)
    },
    sources: {   // Kaynakça: her satır "Başlık | https://adres" şeklinde
        type: DataTypes.TEXT
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    viewCount: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0
    }
}, {
    timestamps: true,
    freezeTableName: true,   // "news" kelimesi çoğul yapılmasın
    indexes: [{ unique: true, fields: ["slug"], name: "news_slug_unique" }]
});

module.exports = News;
