// Ziyaretçilerin gördüğü site sayfalarının adresleri (URL -> controller fonksiyonu)
const express = require("express");
const router = express.Router();

const isAuth = require("../middleware/isAuth");
const homeController = require("../controller/site/home");
const productController = require("../controller/site/product");
const categoryController = require("../controller/site/category");
const brandController = require("../controller/site/brand");
const compareController = require("../controller/site/compare");
const newsController = require("../controller/site/news");
const galleryController = require("../controller/site/gallery");
const sitemapController = require("../controller/site/sitemap");
const mailboxController = require("../controller/site/mailbox");

// Ana sayfa
router.get("/", homeController.index);

// Ürünler
router.get("/urunler", productController.list);
router.get("/api/arama-onerileri", productController.suggest);   // canlı arama önerileri (JSON)
router.get("/urun/:slug", productController.detail);
router.post("/urun/:slug/yorum", isAuth, productController.post_comment);

// Kategoriler
router.get("/kategori/:slug", categoryController.detail);

// Markalar
router.get("/markalar", brandController.list);
router.get("/marka/:slug", brandController.detail);

// Favoriler (giriş gerekli)
router.get("/favorilerim", isAuth, productController.favorites);
router.post("/favori/:id", isAuth, productController.post_toggleFavorite);

// Karşılaştırma
router.get("/karsilastir", compareController.index);
router.post("/karsilastir/temizle", compareController.post_clear);
router.post("/karsilastir/:id/ekle", compareController.post_add);
router.post("/karsilastir/:id/cikar", compareController.post_remove);

// Duyuru - Haber
router.get("/haberler", newsController.list);
router.get("/haber/:slug", newsController.detail);

// Galeri
router.get("/galeri", galleryController.albums);
router.get("/galeri/:slug", galleryController.album);

// Site haritası
router.get("/sitemap.xml", sitemapController.xml);
router.get("/site-haritasi", sitemapController.html);
router.get("/robots.txt", sitemapController.robots);

// Yerel posta kutusu (sadece geliştirme ortamında): hoş geldin ve şifre sıfırlama e-postaları
router.get("/posta-kutusu", mailboxController.list);
router.get("/posta-kutusu/:id", mailboxController.detail);

module.exports = router;
