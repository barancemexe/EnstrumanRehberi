// Uygulama ilk açıldığında veri tabanı (schema) yoksa oluşturur.
// Sequelize tabloları oluşturabilir ama veri tabanının kendisini oluşturamaz,
// bu yüzden mysql2 ile doğrudan MySQL sunucusuna bağlanıp CREATE DATABASE çalıştırıyoruz.
require("dotenv").config();
const mysql = require("mysql2/promise");
const mysqlOptions = require("./mysqlOptions");

async function createDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        ...mysqlOptions // caching_sha2_password için (bkz. data/mysqlOptions.js)
    });
    await connection.query(
        `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci`
    );
    await connection.end();
}

module.exports = createDatabase;
