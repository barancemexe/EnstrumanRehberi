// Giriş yapılmış mı kontrolü.
// Giriş yapılmamışsa login sayfasına gönderir; giriş yapıldıktan sonra kullanıcı
// gitmek istediği sayfaya (?url=...) geri döner.
const { backUrl } = require("../helpers/redirect");

module.exports = (req, res, next) => {
    if (!req.session.user) {
        // GET ise istenen sayfa, POST ise (örn. favori butonu) formun bulunduğu sayfa hatırlanır
        const returnUrl = req.method === "GET" ? req.originalUrl : backUrl(req);
        req.session.message = { text: "Bu işlem için giriş yapmalısınız.", class: "warning" };
        return res.redirect("/auth/login?url=" + encodeURIComponent(returnUrl));
    }
    return next(); // giriş yapılmışsa sıradaki middleware/controller çalışır
};
