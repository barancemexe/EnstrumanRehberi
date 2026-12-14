// Yönetim paneli adresleri. Hepsi /admin ile başlar (index.js: app.use("/admin", adminRouter)).
const express = require("express");
const router = express.Router();

const isAuth = require("../middleware/isAuth");
const authorize = require("../middleware/authorize");
const upload = require("../middleware/upload");
const ROLES = require("../helpers/roles");

const dashboardController = require("../controller/admin/dashboard");
const categoryController = require("../controller/admin/category");
const brandController = require("../controller/admin/brand");
const productController = require("../controller/admin/product");
const newsController = require("../controller/admin/news");
const galleryController = require("../controller/admin/gallery");
const userController = require("../controller/admin/user");
const commentController = require("../controller/admin/comment");

// Bu satır aşağıdaki TÜM admin adreslerine uygulanır:
// önce giriş yapılmış mı (isAuth), sonra rolü Admin veya Editör mü (authorize) kontrol edilir.
router.use(isAuth, authorize(...ROLES.PANEL));

// Panel ana sayfası
router.get("/", dashboardController.index);

// Kategoriler
router.get("/kategoriler", categoryController.list);
router.get("/kategoriler/ekle", categoryController.get_create);
router.post("/kategoriler/ekle", upload("categories").single("image"), categoryController.post_create);
router.get("/kategoriler/:id/duzenle", categoryController.get_edit);
router.post("/kategoriler/:id/duzenle", upload("categories").single("image"), categoryController.post_edit);
router.post("/kategoriler/:id/sil", categoryController.post_delete);

// Markalar
router.get("/markalar", brandController.list);
router.get("/markalar/ekle", brandController.get_create);
router.post("/markalar/ekle", upload("brands").single("logo"), brandController.post_create);
router.get("/markalar/:id/duzenle", brandController.get_edit);
router.post("/markalar/:id/duzenle", upload("brands").single("logo"), brandController.post_edit);
router.post("/markalar/:id/sil", brandController.post_delete);

// Ürünler (ana görsel + en fazla 10 galeri görseli)
const productUpload = upload("products").fields([
    { name: "mainImage", maxCount: 1 },
    { name: "images", maxCount: 10 }
]);
router.get("/urunler", productController.list);
router.get("/urunler/ekle", productController.get_create);
router.post("/urunler/ekle", productUpload, productController.post_create);
router.get("/urunler/:id/duzenle", productController.get_edit);
router.post("/urunler/:id/duzenle", productUpload, productController.post_edit);
router.post("/urunler/:id/sil", productController.post_delete);
router.post("/urunler/gorsel/:id/sil", productController.post_deleteImage);

// Haberler
router.get("/haberler", newsController.list);
router.get("/haberler/ekle", newsController.get_create);
router.post("/haberler/ekle", upload("news").single("image"), newsController.post_create);
router.get("/haberler/:id/duzenle", newsController.get_edit);
router.post("/haberler/:id/duzenle", upload("news").single("image"), newsController.post_edit);
router.post("/haberler/:id/sil", newsController.post_delete);

// Galeri
router.get("/galeri", galleryController.list);
router.get("/galeri/ekle", galleryController.get_create);
router.post("/galeri/ekle", upload("gallery").single("coverImage"), galleryController.post_create);
router.get("/galeri/:id/duzenle", galleryController.get_edit);
router.post("/galeri/:id/duzenle", upload("gallery").single("coverImage"), galleryController.post_edit);
router.post("/galeri/:id/sil", galleryController.post_delete);
router.get("/galeri/:id/fotograflar", galleryController.get_images);
router.post("/galeri/:id/fotograflar", upload("gallery").array("images", 20), galleryController.post_images);
router.post("/galeri/fotograf/:id/sil", galleryController.post_deleteImage);

// Yorumlar
router.get("/yorumlar", commentController.list);
router.post("/yorumlar/:id/onayla", commentController.post_toggleApprove);
router.post("/yorumlar/:id/sil", commentController.post_delete);

// Kullanıcılar - sadece Admin (Editör giremez)
const onlyAdmin = authorize(ROLES.ADMIN);
router.get("/kullanicilar", onlyAdmin, userController.list);
router.get("/kullanicilar/ekle", onlyAdmin, userController.get_create);
router.post("/kullanicilar/ekle", onlyAdmin, userController.post_create);
router.get("/kullanicilar/:id/duzenle", onlyAdmin, userController.get_edit);
router.post("/kullanicilar/:id/duzenle", onlyAdmin, userController.post_edit);
router.post("/kullanicilar/:id/sil", onlyAdmin, userController.post_delete);

module.exports = router;
