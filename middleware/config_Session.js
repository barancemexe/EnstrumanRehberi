// Oturum (session) ayarları. Oturumlar MySQL'deki "Sessions" tablosunda saklanır,
// böylece sunucu yeniden başlasa bile kullanıcılar çıkış yapmış olmaz.
const session = require("express-session");
const db = require("../data/db");
const SequelizeStore = require("connect-session-sequelize")(session.Store); // npm install connect-session-sequelize

const configSession = session({
    secret: process.env.SESSION_SECRET, // oturum çerezinin imzalanmasında kullanılır (.env)
    resave: false,                      // sadece session değiştiğinde kaydet
    saveUninitialized: false,           // boş session'ları kaydetme
    cookie: {
        httpOnly: true,                 // çerez JavaScript ile okunamaz (XSS'e karşı)
        sameSite: "lax",                // başka sitelerden gelen POST isteklerinde çerez gönderilmez (CSRF'e ek koruma)
        maxAge: 1000 * 60 * 60 * 24     // 24 saat
    },
    store: new SequelizeStore({
        db: db,
        checkExpirationInterval: 15 * 60 * 1000, // süresi dolanları 15 dakikada bir temizle
        expiration: 24 * 60 * 60 * 1000
    })
});

module.exports = configSession;
