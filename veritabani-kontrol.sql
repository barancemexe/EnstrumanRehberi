-- =====================================================================
-- Veri tabanı kontrol sorguları (MySQL Workbench'te açıp çalıştırın)
-- Workbench: File > Open SQL Script... > bu dosya
-- Bir sorguyu çalıştırmak için imleci üzerine getirip Ctrl+Enter'a basın.
-- =====================================================================
USE enstruman_rehberi;

-- 1) Tüm tablolar
SHOW TABLES;

-- 2) Kullanıcılar ve rolleri (siteye kayıt olunca burada yeni satır görünür)
--    Şifre sütununda düz şifre değil, bcrypt hash'i ($2b$10$...) görünür.
SELECT u.id, u.name, u.surname, u.email, r.name AS rol, u.isActive, u.lastLogin, u.createdAt, LEFT(u.password, 20) AS sifre_hash
FROM users u JOIN roles r ON r.id = u.roleId
ORDER BY u.id DESC;

-- 3) Ürünler: marka ve kategorisiyle (JOIN örneği)
SELECT p.id, b.name AS marka, p.name AS model, c.name AS kategori, p.level, p.minPrice, p.maxPrice, p.slug, p.viewCount
FROM products p
JOIN brands b ON b.id = p.brandId
JOIN categories c ON c.id = p.categoryId
ORDER BY c.sortOrder, b.name;

-- 4) Bir ürünün teknik özellikleri
SELECT p.name, s.name AS ozellik, s.value AS deger
FROM productSpecs s JOIN products p ON p.id = s.productId
WHERE p.slug = 'gibson-les-paul-standard-50s'
ORDER BY s.sortOrder;

-- 5) Kategori başına ürün sayısı (GROUP BY örneği)
SELECT c.name AS kategori, COUNT(p.id) AS urun_sayisi
FROM categories c LEFT JOIN products p ON p.categoryId = c.id
GROUP BY c.id, c.name;

-- 6) Ziyaretçi sayacı: günlük ziyaretçi ve sayfa görüntüleme
SELECT visitDate, COUNT(*) AS ziyaretci, SUM(pageViews) AS goruntulenme
FROM visitors GROUP BY visitDate ORDER BY visitDate DESC;

-- 7) Şu an online olanlar (son 5 dakika)
SELECT sessionId, ipAddress, pageViews, lastActivity
FROM visitors WHERE lastActivity >= NOW() - INTERVAL 5 MINUTE;

-- 8) Oturumlar (session) tablosu: giriş yapan kullanıcıların oturumu burada saklanır
SELECT sid, expires, LEFT(data, 120) AS veri FROM Sessions ORDER BY expires DESC;

-- 9) Favoriler (çoka-çok ilişki ara tablosu)
SELECT u.email, p.name AS urun, f.createdAt
FROM favorites f JOIN users u ON u.id = f.userId JOIN products p ON p.id = f.productId;

-- 10) Yorumlar ve onay durumu
SELECT u.email, p.name AS urun, c.rating, c.isApproved, c.content
FROM comments c JOIN users u ON u.id = c.userId JOIN products p ON p.id = c.productId
ORDER BY c.createdAt DESC;

-- 11) Haberler ve yazarları
SELECT n.title, n.slug, CONCAT(u.name, ' ', u.surname) AS yazar, n.viewCount, n.createdAt
FROM news n LEFT JOIN users u ON u.id = n.userId ORDER BY n.createdAt DESC;
