// Giriş / kayıt / çıkış / şifremi unuttum adresleri
const express = require("express");
const router = express.Router();
const authController = require("../controller/auth");

router.get("/login", authController.get_login);
router.post("/login", authController.post_login);

router.get("/register", authController.get_register);
router.post("/register", authController.post_register);

// Şifremi unuttum: e-postaya tek kullanımlık, 1 saat geçerli bağlantı gönderilir
router.get("/sifremi-unuttum", authController.get_forgot);
router.post("/sifremi-unuttum", authController.post_forgot);
router.get("/sifre-sifirla/:token", authController.get_reset);
router.post("/sifre-sifirla/:token", authController.post_reset);

router.post("/logout", authController.post_logout);

module.exports = router;
