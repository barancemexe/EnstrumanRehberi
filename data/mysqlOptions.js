// mysql2 sürücüsüne verilen ortak bağlantı seçenekleri (db.js ve createDatabase.js kullanır).
//
// MySQL 8.4 kullanıcıları varsayılan olarak "caching_sha2_password" ile doğrular. Bilgisayar yeniden
// başlayınca MySQL'in şifre önbelleği boşalır; ilk girişte şifrenin güvenli gönderilmesi için sunucunun
// RSA ortak anahtarı (public key) istenir. mysql2 3.x bu isteği varsayılan olarak kapatır ve
// "Server requested authentication using caching_sha2_password ..." hatasıyla uygulama açılmaz.
//
// Veri tabanı kendi bilgisayarımızdaysa (localhost) anahtarı istemek güvenlidir: bağlantı ağa çıkmaz,
// araya kimse giremez. Uzak bir sunucuda bu izin verilmez; orada TLS (ssl) kullanılmalıdır.
require("dotenv").config();

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "::1"];
const isLocal = LOCAL_HOSTS.includes(String(process.env.DB_HOST || "localhost").toLowerCase());

module.exports = {
    allowPublicKeyRetrieval: isLocal
};
