// Üyelerin ürünlere yaptığı yorum ve puanlar (1-5 yıldız)
// Yorumlar admin/editör onayından sonra yayınlanır.
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const Comment = db.define("comment", {   // tablo adı: comments
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    rating: {
        type: DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        validate: { min: 1, max: 5 }
    },
    isApproved: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, { timestamps: true });

module.exports = Comment;
