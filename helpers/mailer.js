// E-posta gönderimi (yerel posta kutusu)
//
// Bu proje yerelde çalıştığı için gerçek bir posta sunucusuna (SMTP) bağlanmaz. Gönderilen her e-posta
// storage/mailbox/ klasörüne JSON dosyası olarak kaydedilir ve sitede /posta-kutusu sayfasından
// okunabilir (hoş geldin e-postası, şifre sıfırlama bağlantısı ...).
// Gerçek gönderim istenirse sadece send() fonksiyonunun içi bir SMTP kütüphanesiyle (nodemailer) değiştirilir;
// e-postayı gönderen kodlar (controller/auth.js) hiç değişmez.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const MAILBOX_DIR = path.join(__dirname, "..", "storage", "mailbox");
const FROM = "Enstrüman Rehberi <no-reply@enstrumanrehberi.local>";
const ID_PATTERN = /^\d{13}-[a-f0-9]{8}$/;

async function send({ to, subject, html, text }) {
    fs.mkdirSync(MAILBOX_DIR, { recursive: true });
    const id = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
    const mail = { id, from: FROM, to, subject, html, text, date: new Date().toISOString() };
    fs.writeFileSync(path.join(MAILBOX_DIR, `${id}.json`), JSON.stringify(mail, null, 2));
    console.log(`E-posta gönderildi (yerel posta kutusu): ${to} - ${subject}`);
    return mail;
}

// Posta kutusundaki e-postalar, en yenisi önce
function list() {
    if (!fs.existsSync(MAILBOX_DIR)) return [];
    return fs.readdirSync(MAILBOX_DIR)
        .filter(f => f.endsWith(".json"))
        .sort().reverse()
        .map(f => JSON.parse(fs.readFileSync(path.join(MAILBOX_DIR, f), "utf8")));
}

// Tek bir e-posta. id kalıba uymazsa (örn. "../../.env") dosya sistemine hiç dokunulmaz.
function get(id) {
    if (!ID_PATTERN.test(String(id))) return null;
    const file = path.join(MAILBOX_DIR, `${id}.json`);
    return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
}

module.exports = { send, list, get };
