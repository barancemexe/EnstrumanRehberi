// Ziyaretçi sayacı ve online kullanıcı sayısı için kullanılan tablo.
// Her oturum (session) için günde bir satır tutulur:
//   - Satır sayısı           -> toplam ziyaretçi
//   - visitDate = bugün      -> bugünkü ziyaretçi
//   - SUM(pageViews)         -> toplam sayfa görüntüleme
//   - lastActivity son 5 dk  -> şu an online olanlar
const { DataTypes } = require("sequelize");
const db = require("../data/db");

const Visitor = db.define("visitor", {   // tablo adı: visitors
    sessionId: {
        type: DataTypes.STRING(128),
        allowNull: false
    },
    ipAddress: {
        type: DataTypes.STRING(45)
    },
    userAgent: {
        type: DataTypes.STRING(255)
    },
    visitDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    pageViews: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 1
    },
    lastActivity: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    timestamps: true,
    indexes: [
        { unique: true, fields: ["sessionId", "visitDate"], name: "visitors_session_date_unique" },
        { fields: ["lastActivity"], name: "visitors_last_activity" }
    ]
});

module.exports = Visitor;
