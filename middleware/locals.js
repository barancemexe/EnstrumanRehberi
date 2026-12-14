// Session bilgilerini ve ortak fonksiyonları tüm view'lara (EJS) gönderir.
// res.locals'a eklenen her şeye EJS sayfalarından doğrudan erişilebilir.
const ROLES = require("../helpers/roles");
const format = require("../helpers/format");

module.exports = (req, res, next) => {
    const user = req.session.user || null;

    res.locals.currentUser = user;
    res.locals.isAuth = !!user;
    res.locals.isPanelUser = !!user && ROLES.PANEL.includes(user.role);
    res.locals.ROLES = ROLES;
    res.locals.currentPath = req.path;
    res.locals.compareCount = (req.session.compare || []).length;

    // Bir önceki istekte bırakılan bilgi mesajı (örn. "Kayıt eklendi") bir kez gösterilip silinir
    if (req.method === "GET") {
        res.locals.message = req.session.message || null;
        delete req.session.message;
    }

    Object.assign(res.locals, format); // formatPrice, formatDate ...
    next();
};
