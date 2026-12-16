// Yerel posta kutusu: sitenin gönderdiği e-postalar (hoş geldin, şifre sıfırlama ...)
// Proje gerçek bir posta sunucusuna bağlı olmadığı için e-postalar burada okunur (helpers/mailer.js).
// Sadece geliştirme ortamında açıktır; NODE_ENV=production iken 404 döner.
const mailer = require("../../helpers/mailer");

const enabled = () => process.env.NODE_ENV !== "production";

// GET /posta-kutusu?to=ali@ornek.com
exports.list = (req, res, next) => {
    if (!enabled()) return next();
    const to = String(req.query.to || "").trim().toLowerCase();
    const mails = mailer.list().filter(m => !to || m.to === to);
    res.render("site/mailbox", { title: "Posta Kutusu", mails, to });
};

// GET /posta-kutusu/:id
exports.detail = (req, res, next) => {
    if (!enabled()) return next();
    const mail = mailer.get(req.params.id);
    if (!mail) return next();
    res.render("site/mail", { title: mail.subject, mail });
};
