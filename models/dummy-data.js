// Başlangıç verileri (seed). Tablolar boşsa ilk kayıtları ekler.
// Hocanın örneğindeki dummy-data.js ile aynı mantık: önce count(), 0 ise ekle.
const bcrypt = require("bcrypt");
const { Role, User, Category } = require("./associations");
const slugField = require("../helpers/slugfield");
const ROLES = require("../helpers/roles");

async function populate() {
    // 1) Roller
    if (await Role.count() === 0) {
        await Role.bulkCreate([
            { name: ROLES.ADMIN },
            { name: ROLES.EDITOR },
            { name: ROLES.MEMBER }
        ]);
        console.log("Roller eklendi.");
    }

    // 2) İlk admin kullanıcısı (bilgiler .env dosyasından okunur)
    if (await User.count() === 0) {
        const adminRole = await Role.findOne({ where: { name: ROLES.ADMIN } });
        await User.create({
            name: "Site",
            surname: "Yöneticisi",
            email: process.env.ADMIN_EMAIL,
            password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
            roleId: adminRole.id
        });
        console.log("Admin kullanıcısı oluşturuldu:", process.env.ADMIN_EMAIL);
    }

    // 3) Kategoriler (açıklamalar admin panelinden doldurulacak)
    if (await Category.count() === 0) {
        const categories = [
            { name: "Elektro Gitar", icon: "bi-lightning-charge" },
            { name: "Akustik Gitar", icon: "bi-music-note-beamed" },
            { name: "Dijital Piyano", icon: "bi-music-note-list" },
            { name: "Bateri", icon: "bi-record-circle" }
        ];
        await Category.bulkCreate(categories.map((c, i) => ({
            ...c,
            slug: slugField(c.name),
            sortOrder: i + 1
        })));
        console.log("Kategoriler eklendi.");
    }
}

module.exports = populate;
