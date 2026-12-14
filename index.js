// =====================================================================
//  Enstrüman Rehberi - Uygulamanın giriş noktası
//  Çalıştırmak için: npm start   (geliştirirken: npm run dev)
// =====================================================================
require("dotenv").config(); // .env dosyasındaki ayarları process.env'e yükler
const express = require("express");
const path = require("path");

// --- Veri tabanı ve modeller
const db = require("./data/db");
const createDatabase = require("./data/createDatabase");
const migrate = require("./data/migrate");
require("./models/associations"); // tüm modeller ve aralarındaki ilişkiler
const dummyData = require("./models/dummy-data");

// --- Middleware'ler
const configSession = require("./middleware/config_Session");
const csrf = require("./middleware/csrf");
const locals = require("./middleware/locals");
const visitorCounter = require("./middleware/visitorCounter");
const navigation = require("./middleware/navigation");

// --- Route'lar
const siteRouter = require("./routes/site");
const authRouter = require("./routes/auth");
const adminRouter = require("./routes/admin");
const errorController = require("./controller/error");

const app = express();

// View engine: EJS (views klasöründeki .ejs dosyaları)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Statik dosyalar: public klasörü /static adresinden sunulur
// örn: public/css/site.css  ->  http://localhost:3000/static/css/site.css
app.use("/static", express.static(path.join(__dirname, "public")));

// Formdan POST edilen verileri req.body içine alır (hocanın örneğindeki bodyParser.urlencoded ile aynı iş)
app.use(express.urlencoded({ extended: true }));

// Middleware sırası önemlidir: önce session, sonra session'ı kullananlar
app.use(configSession);   // 1) oturum
app.use(csrf);            // 2) CSRF token üret / kontrol et
app.use(locals);          // 3) kullanıcı bilgisini view'lara gönder
app.use(visitorCounter);  // 4) ziyaretçi sayacı ve online kullanıcı
app.use(navigation);      // 5) menüdeki kategoriler

// Route'lar
app.use("/auth", authRouter);
app.use("/admin", adminRouter);
app.use("/", siteRouter);

// Hiçbir route eşleşmezse 404, hata olursa hata sayfası
app.use(errorController.notFound);
app.use(errorController.handleError);

// Uygulamayı başlat: veri tabanını hazırla, tabloları oluştur, ilk verileri ekle, sunucuyu aç
(async () => {
    try {
        await createDatabase();                                    // veri tabanı yoksa oluştur
        await db.connect();                                        // bağlantıyı test et
        await db.sync({ alter: process.env.DB_SYNC_ALTER === "true" }); // modellere göre tabloları oluştur
        await migrate();                                           // var olan tablolara yeni sütunları ekle
        await dummyData();                                         // tablolar boşsa ilk verileri ekle

        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Sunucu çalışıyor: http://localhost:${port}`);
            console.log(`Yönetim paneli : http://localhost:${port}/admin`);
        });
    } catch (err) {
        console.error("Uygulama başlatılamadı:", err.message);
        console.error("MySQL servisinin çalıştığını ve .env dosyasındaki bilgilerin doğru olduğunu kontrol edin.");
        process.exit(1);
    }
})();
