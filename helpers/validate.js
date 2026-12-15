// Form doğrulama yardımcıları (sunucu tarafı).
//
// Tarayıcıdaki "required", "maxlength", type="email" gibi kontroller kolayca atlatılabilir
// (geliştirici araçlarıyla silinir ya da istek doğrudan gönderilir). Bu yüzden asıl kontrol burada,
// sunucuda yapılır. Uzunluk sınırları veri tabanı sütunlarıyla aynıdır (models/*.js içindeki STRING(n)).
//
// Kullanım (controller içinde):
//   const v = require("../helpers/validate");
//   v.email(errors, data.email);
//   v.personName(errors, data.name, "Ad");
//   v.text(errors, data.title, "Başlık", { required: true, max: 200 });

// Görünmeyen kontrol karakterleri (NULL, BEL, ESC ...). Satır sonu (\n, \r) ve sekme (\t) serbesttir.
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
// Tek satırlık alanlarda (ad, başlık, e-posta) satır sonu da olmamalı
const LINE_BREAKS = /[\r\n]/;

// E-posta kuralları (RFC 5321/5322'nin pratikte kullanılan kısmı):
//   yerel kısım (@ öncesi): harf, rakam ve . _ % + - ; nokta ile başlayamaz/bitemez, iki nokta yan yana olamaz
//   alan adı: harf, rakam ve - ; etiketler - ile başlayıp bitemez; uzantı (com, tr) en az 2 harf
const EMAIL_LOCAL = /^[A-Za-z0-9_%+-]+(\.[A-Za-z0-9_%+-]+)*$/;
const EMAIL_DOMAIN = /^([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

// Ad / soyad: Türkçe dahil harfler; kelimeler arasında tek boşluk, kesme işareti veya tire olabilir
// "Ali", "Ayşe Nur", "O'Brien", "Yılmaz-Kaya" geçerli; "Ali3", "<b>", "Ali  Veli" geçersiz
const PERSON_NAME = /^[A-Za-zÇĞİÖŞÜçğıöşüÂÊÎÔÛâêîôû]+([ '\-][A-Za-zÇĞİÖŞÜçğıöşüÂÊÎÔÛâêîôû]+)*$/;

// Bootstrap Icons sınıf adı: "bi-music-note-beamed"
const ICON_CLASS = /^bi-[a-z0-9]+(-[a-z0-9]+)*$/;

function isEmail(value) {
    const s = String(value || "");
    if (s.length > 150 || s.length < 6) return false;      // users.email = STRING(150)
    const parts = s.split("@");
    if (parts.length !== 2) return false;                    // tam olarak bir @
    const [local, domain] = parts;
    return local.length <= 64 && domain.length <= 253 && EMAIL_LOCAL.test(local) && EMAIL_DOMAIN.test(domain);
}

// ------------------------------------------------------------------ hata listesine ekleyen kontroller

// Genel metin alanı: zorunluluk, uzunluk, görünmeyen karakter, (tek satırsa) satır sonu
function text(errors, value, label, { required = false, min = 0, max = 255, multiline = false } = {}) {
    const s = String(value || "");
    if (!s) {
        if (required) errors.push(`${label} zorunludur.`);
        return;
    }
    if (CONTROL_CHARS.test(s)) errors.push(`${label} geçersiz (görünmeyen) karakter içeriyor.`);
    else if (!multiline && LINE_BREAKS.test(s)) errors.push(`${label} tek satır olmalıdır.`);
    if (s.length < min) errors.push(`${label} en az ${min} karakter olmalıdır.`);
    if (s.length > max) errors.push(`${label} en fazla ${max} karakter olabilir.`);
}

function email(errors, value, label = "E-posta") {
    if (!value) return errors.push(`${label} zorunludur.`);
    if (!isEmail(value)) errors.push(`Geçerli bir ${label.toLocaleLowerCase("tr")} adresi girin (örn. ad.soyad@ornek.com).`);
}

function personName(errors, value, label) {
    const s = String(value || "");
    if (!s) return errors.push(`${label} zorunludur.`);
    if (s.length < 2 || s.length > 100) return errors.push(`${label} 2-100 karakter arasında olmalıdır.`);   // STRING(100)
    if (!PERSON_NAME.test(s)) errors.push(`${label} sadece harf içerebilir (kelimeler arasında boşluk, ' veya - kullanılabilir).`);
}

// Şifre: en az 6 karakter. bcrypt 72 bayttan sonrasını yok saydığı için üst sınır 72 bayt.
function password(errors, value, { required = true, label = "Şifre" } = {}) {
    const s = String(value || "");
    if (!s) {
        if (required) errors.push(`${label} zorunludur.`);
        return;
    }
    if (s.length < 6) errors.push(`${label} en az 6 karakter olmalıdır.`);
    if (Buffer.byteLength(s, "utf8") > 72) errors.push(`${label} en fazla 72 bayt olabilir.`);
    if (CONTROL_CHARS.test(s) || LINE_BREAKS.test(s)) errors.push(`${label} geçersiz karakter içeriyor.`);
}

// http:// veya https:// ile başlayan geçerli bir adres
function url(errors, value, label, { max = 255 } = {}) {
    const s = String(value || "");
    if (!s) return;
    let ok = false;
    try {
        const u = new URL(s);
        ok = (u.protocol === "http:" || u.protocol === "https:") && !!u.hostname && u.hostname.includes(".");
    } catch (e) { ok = false; }
    if (!ok) errors.push(`${label} http:// veya https:// ile başlayan geçerli bir adres olmalıdır.`);
    else if (s.length > max) errors.push(`${label} en fazla ${max} karakter olabilir.`);
}

function icon(errors, value) {
    if (value && !ICON_CLASS.test(value)) errors.push("İkon \"bi-\" ile başlayan bir Bootstrap Icons sınıf adı olmalıdır (örn. bi-music-note).");
}

module.exports = { isEmail, text, email, personName, password, url, icon, PERSON_NAME, CONTROL_CHARS };
