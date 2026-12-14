// Hata yönetimi. Tüm controller'larda catch bloğundaki next(err) çağrısı buraya düşer.
// Böylece hatalar tek bir noktadan ele alınır (hocanın örneğindeki error middleware'i).
const multer = require("multer");
const { deleteUploaded } = require("../helpers/files");

// Hiçbir route eşleşmezse: 404
exports.notFound = (req, res) => {
    res.status(404).render("error", {
        title: "Sayfa Bulunamadı",
        status: 404,
        errorMessage: "Aradığınız sayfa bulunamadı ya da kaldırılmış olabilir."
    });
};

// 4 parametreli middleware = Express hata middleware'i
exports.handleError = (err, req, res, next) => {
    console.error("HATA:", req.method, req.originalUrl, "\n", err);

    // Hata oluştuysa bu istekte yüklenen dosyalar diskte boşuna kalmasın
    deleteUploaded(req);

    let status = err.status || 500;
    let errorMessage = err.message;

    if (err instanceof multer.MulterError) {
        status = 400;
        errorMessage = err.code === "LIMIT_FILE_SIZE"
            ? "Dosya boyutu en fazla 5 MB olabilir."
            : "Dosya yükleme hatası: " + err.message;
    } else if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
        status = 400;
        errorMessage = err.errors.map(e => e.message).join(", ");
    } else if (err.name === "SequelizeForeignKeyConstraintError") {
        status = 400;
        errorMessage = "Bu kayıt başka kayıtlarla ilişkili olduğu için işlem yapılamadı.";
    } else if (err.name && err.name.startsWith("SequelizeConnection")) {
        errorMessage = "Veri tabanına bağlanılamadı. MySQL servisinin çalıştığından emin olun.";
    } else if (status === 500 && process.env.NODE_ENV === "production") {
        errorMessage = "Beklenmeyen bir hata oluştu.";
    }

    if (res.headersSent) return next(err);
    res.status(status).render("error", { title: "Hata", status, errorMessage });
};
