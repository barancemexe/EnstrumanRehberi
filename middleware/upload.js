// Dosya (görsel) yükleme ayarları - multer
// Kullanım: upload("products").single("mainImage")
//           upload("gallery").array("images", 20)
// Görseller public/uploads/<klasör>/ içine kaydedilir, veri tabanına sadece yolu yazılır.
const multer = require("multer"); // npm install multer
const path = require("path");
const fs = require("fs");
const slugField = require("../helpers/slugfield");
const { UPLOAD_DIR } = require("../helpers/files");

// İzin verilen dosya türleri ve uzantıları
const ALLOWED_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif"
};
const MAX_SIZE_MB = 5;

function upload(folder) {
    const destination = path.join(UPLOAD_DIR, folder);
    fs.mkdirSync(destination, { recursive: true });

    const storage = multer.diskStorage({
        destination: (req, file, cb) => cb(null, destination),
        filename: (req, file, cb) => {
            // Dosya adı: orijinal adın slug hali + zaman damgası (aynı isimli dosyalar çakışmasın)
            const base = slugField(path.parse(file.originalname).name).slice(0, 60) || "gorsel";
            const unique = Date.now() + "-" + Math.round(Math.random() * 1e5);
            cb(null, `${base}-${unique}${ALLOWED_TYPES[file.mimetype]}`);
        }
    });

    return multer({
        storage,
        limits: { fileSize: MAX_SIZE_MB * 1024 * 1024 },
        fileFilter: (req, file, cb) => {
            if (ALLOWED_TYPES[file.mimetype]) return cb(null, true);
            const err = new Error("Sadece JPG, PNG, WEBP veya GIF formatında görsel yükleyebilirsiniz.");
            err.status = 400;
            cb(err);
        }
    });
}

upload.MAX_SIZE_MB = MAX_SIZE_MB;
module.exports = upload;
