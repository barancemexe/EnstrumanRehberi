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
}

module.exports = migrate;
