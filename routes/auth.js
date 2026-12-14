// Giriş / kayıt / çıkış adresleri
const express = require("express");
const router = express.Router();
const authController = require("../controller/auth");

router.get("/login", authController.get_login);
router.post("/login", authController.post_login);

router.get("/register", authController.get_register);
router.post("/register", authController.post_register);

router.post("/logout", authController.post_logout);

module.exports = router;
