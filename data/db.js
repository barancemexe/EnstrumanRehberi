// Veri tabanı bağlantısı (Sequelize nesnesi)
// Tüm modeller bu dosyadan dönen "db" nesnesini kullanarak tablo tanımlar.
require("dotenv").config();
const { Sequelize } = require("sequelize"); // npm install sequelize mysql2
const mysqlOptions = require("./mysqlOptions");

const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    dialectOptions: mysqlOptions, // mysql2'ye giden ek seçenekler (bkz. data/mysqlOptions.js)
    timezone: "+03:00", // tarih alanları Türkiye saatine göre yazılır
    // DB_LOGGING=true ise çalıştırılan her SQL sorgusu konsola yazılır (hata ayıklama için)
    logging: process.env.DB_LOGGING === "true" ? console.log : false,
    define: {
        charset: "utf8mb4",            // Türkçe karakterler ve emoji desteği
        collate: "utf8mb4_turkish_ci"  // Türkçe alfabetik sıralama
    }
});

async function connect() {
    try {
        await db.authenticate();
        console.log("Veri tabanına bağlandı:", process.env.DB_NAME);
    } catch (error) {
        console.error("Veri tabanına bağlanılamadı:", error.message);
        throw error;
    }
}

module.exports = db;
module.exports.connect = connect;
