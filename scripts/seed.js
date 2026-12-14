// Örnek içeriği yükler: npm run seed
// Veri tabanında olmayan kategori, marka, ürün, haber ve albümleri ekler; var olanlara dokunmaz.
require("dotenv").config();
const db = require("../data/db");
const createDatabase = require("../data/createDatabase");
const migrate = require("../data/migrate");
require("../models/associations");
require("../middleware/config_Session"); // Sessions tablosu modeli de tanımlansın
const { seedContent } = require("../models/dummy-data");

(async () => {
    try {
        await createDatabase();
        await db.connect();
        await db.sync();
        await migrate();
        await seedContent();
        console.log("Seed tamamlandı.");
        await db.close();
        process.exit(0);
    } catch (err) {
        console.error("Seed hatası:", err);
        process.exit(1);
    }
})();
