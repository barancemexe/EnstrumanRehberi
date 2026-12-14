// Kullanıcı rolleri tablosu: Admin, Editör, Üye
// (Hocanın örneğindeki "usercategory" tablosunun karşılığı)
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const Role = db.define("role", {   // tablo adı: roles
    name: {
        type: DataTypes.STRING(50),
        allowNull: false
    }
}, { timestamps: true });

module.exports = Role;
