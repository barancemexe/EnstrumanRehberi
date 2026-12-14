// Yüklenen dosyalarla ilgili yardımcı fonksiyonlar
const fs = require("fs");
const path = require("path");

const PUBLIC_DIR = path.join(__dirname, "..", "public");
const UPLOAD_DIR = path.join(PUBLIC_DIR, "uploads");

// multer'ın kaydettiği dosyanın tarayıcıdan erişilecek adresi
// örn: /static/uploads/products/fender-strat-1734000000.jpg
function publicPath(folder, file) {
    return `/static/uploads/${folder}/${file.filename}`;
}

// Veri tabanındaki yol bilgisinden diskteki dosyayı siler.
// Sadece public/uploads klasörü içindeki dosyalar silinebilir (güvenlik).
function deleteFile(url) {
    if (!url || !url.startsWith("/static/uploads/")) return;
    const absolute = path.join(PUBLIC_DIR, url.replace("/static/", ""));
    if (!absolute.startsWith(UPLOAD_DIR)) return;
    fs.unlink(absolute, () => { }); // dosya yoksa hata verme
}

// Form hatası olduğunda yeni yüklenmiş dosyaları geri silmek için
function deleteUploaded(req) {
    const files = [];
    if (req.file) files.push(req.file);
    if (Array.isArray(req.files)) files.push(...req.files);
    else if (req.files) Object.values(req.files).forEach(list => files.push(...list));
    files.forEach(f => fs.unlink(f.path, () => { }));
}

module.exports = { publicPath, deleteFile, deleteUploaded, UPLOAD_DIR };
