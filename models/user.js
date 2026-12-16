// Kullanıcılar tablosu. Şifreler bcrypt ile hash'lenerek saklanır, düz metin olarak asla tutulmaz.
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const User = db.define("user", {   // tablo adı: users
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    surname: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        validate: { isEmail: { msg: "Geçerli bir e-posta adresi girin." } }
    },
    password: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    lastLogin: {
        type: DataTypes.DATE
    },
    // Şifremi unuttum: e-postayla gönderilen bağlantıdaki anahtarın SHA-256 özeti ve son geçerlilik zamanı.
    // Anahtarın kendisi saklanmaz; veri tabanı ele geçse bile bağlantı üretilemez.
    resetTokenHash: {
        type: DataTypes.STRING(64)
    },
    resetTokenExpires: {
        type: DataTypes.DATE
    }
    // roleId alanı models/associations.js içindeki ilişkiyle otomatik eklenir
}, {
    timestamps: true,
    indexes: [{ unique: true, fields: ["email"], name: "users_email_unique" }]
});

module.exports = User;
