// Ürünler (enstrümanlar). Sitenin ana tablosu.
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const LEVELS = ["Başlangıç", "Orta", "Profesyonel"];

const Product = db.define("product", {   // tablo adı: products
    name: {   // model adı, örn: "Player Stratocaster"
        type: DataTypes.STRING(150),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    summary: {   // listelerde görünen kısa açıklama
        type: DataTypes.STRING(500)
    },
    description: {   // detay sayfasındaki uzun açıklama
        type: DataTypes.TEXT("long")
    },
    level: {   // hangi seviyedeki müzisyen için uygun
        type: DataTypes.ENUM(...LEVELS),
        defaultValue: "Başlangıç"
    },
    minPrice: {   // yaklaşık fiyat aralığı (TL)
        type: DataTypes.INTEGER.UNSIGNED
    },
    maxPrice: {
        type: DataTypes.INTEGER.UNSIGNED
    },
    pros: {   // artılar: her satır bir madde
        type: DataTypes.TEXT
    },
    cons: {   // eksiler: her satır bir madde
        type: DataTypes.TEXT
    },
    mainImage: {   // ana görselin yolu
        type: DataTypes.STRING(255)
    },
    manufacturerUrl: {   // üreticinin ürün sayfası
        type: DataTypes.STRING(500)
    },
    storeUrl: {   // ürünün Türkiye'de satıldığı mağaza sayfası (fiyatın alındığı yer)
        type: DataTypes.STRING(500)
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    isFeatured: {   // ana sayfada "öne çıkan" olarak gösterilsin mi
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    viewCount: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0
    }
    // categoryId ve brandId alanları ilişkilerle eklenir (models/associations.js)
}, {
    timestamps: true,
    indexes: [{ unique: true, fields: ["slug"], name: "products_slug_unique" }]
});

Product.LEVELS = LEVELS;

module.exports = Product;
