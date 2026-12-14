// CSRF (Cross-Site Request Forgery - Siteler Arası İstek Sahteciliği) koruması
//
// Saldırı senaryosu: Kullanıcı bizim sitemize giriş yapmışken kötü niyetli bir siteye girer.
// O site gizli bir form ile bizim sitemize "kullanıcıyı sil" isteği gönderir. Tarayıcı oturum
// çerezini otomatik eklediği için istek geçerli sanılır.
//
// Çözüm: Her oturuma rastgele bir "token" üretilir ve her formun içine gizli alan olarak konur.
// POST isteği geldiğinde formdaki token ile session'daki token karşılaştırılır.
// Kötü niyetli site bu token'ı bilemeyeceği için isteği reddedilir.
const crypto = require("crypto");

function tokensMatch(a, b) {
    const bufA = Buffer.from(String(a));
    const bufB = Buffer.from(String(b));
    return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

module.exports = (req, res, next) => {
    // 1) Oturumda token yoksa üret
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    }

    // 2) View'larda <%= csrfToken %> ile kullanılabilsin
    res.locals.csrfToken = req.session.csrfToken;

    // 3) Veri okuyan istekler (GET) kontrol edilmez
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        return next();
    }

    // 4) Veri değiştiren istekler (POST) kontrol edilir.
    //    Normal formlarda token req.body._csrf içinde gelir.
    //    Dosya yüklenen (multipart) formlarda body henüz okunmadığı için token adresin sonunda gelir: ?_csrf=...
    const sentToken = (req.body && req.body._csrf) || req.query._csrf || req.get("x-csrf-token");

    if (!sentToken || !tokensMatch(sentToken, req.session.csrfToken)) {
        const err = new Error("Güvenlik doğrulaması başarısız (geçersiz CSRF anahtarı). Sayfayı yenileyip tekrar deneyin.");
        err.status = 403;
        return next(err);
    }

    next();
};
