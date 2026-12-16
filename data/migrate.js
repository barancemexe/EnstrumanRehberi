// Basit migration: Var olan tablolara sonradan eklenen sütunları ekler.
// db.sync() sadece olmayan tabloları oluşturur, var olan tabloya yeni sütun eklemez.
// Bu yüzden yeni bir alan eklediğimizde burada "sütun yoksa ekle" kontrolü yaparız.
const { DataTypes } = require("sequelize");
const db = require("./db");

async function addColumnIfMissing(table, column, definition) {
    const qi = db.getQueryInterface();
    const columns = await qi.describeTable(table);
    if (!columns[column]) {
        await qi.addColumn(table, column, definition);
        console.log(`Migration: ${table}.${column} sütunu eklendi.`);
    }
}

async function migrate() {
    // v2: Kategori hiyerarşisi için üst kategori alanı
    await addColumnIfMissing("categories", "parentId", {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: { model: "categories", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT"
    });

    // v3: Haberlere video ve kaynakça
    await addColumnIfMissing("news", "videoUrl", { type: DataTypes.STRING(255), allowNull: true });
    await addColumnIfMissing("news", "sources", { type: DataTypes.TEXT, allowNull: true });

    // v4: Şifremi unuttum (sıfırlama bağlantısı)
    await addColumnIfMissing("users", "resetTokenHash", { type: DataTypes.STRING(64), allowNull: true });
    await addColumnIfMissing("users", "resetTokenExpires", { type: DataTypes.DATE, allowNull: true });

    // v5: Mağaza verileri (doremusic) - ürünün satıldığı mağaza sayfası
    await addColumnIfMissing("products", "storeUrl", { type: DataTypes.STRING(500), allowNull: true });
}

module.exports = migrate;
