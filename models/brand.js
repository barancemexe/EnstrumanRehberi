// Markalar: Fender, Yamaha, Roland ...
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const Brand = db.define("brand", {   // tablo adı: brands
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    slug: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    country: {
        type: DataTypes.STRING(100)
    },
    website: {
        type: DataTypes.STRING(255)
    },
    description: {
        type: DataTypes.TEXT
    },
    logo: {
        type: DataTypes.STRING(255)
    }
}, {
    timestamps: true,
    indexes: [{ unique: true, fields: ["slug"], name: "brands_slug_unique" }]
});

module.exports = Brand;
