// Rol bazlı yetkilendirme.
// Kullanım: router.get("/kullanicilar", authorize("Admin"), ...)
// isAuth "giriş yapmış mı?" sorusunu, authorize "bu işleme yetkisi var mı?" sorusunu cevaplar.
module.exports = (...allowedRoles) => {
    return (req, res, next) => {
        const user = req.session.user;
        if (!user || !allowedRoles.includes(user.role)) {
            const err = new Error("Bu sayfaya erişim yetkiniz yok.");
            err.status = 403;
            return next(err);
        }
        next();
    };
};
