// Ziyaretçi sayacı ve online kullanıcı sayısı
//
// Her sayfa isteğinde:
//   1) Bu oturumun bugünkü kaydı yoksa "visitors" tablosuna yeni satır eklenir (yeni ziyaretçi)
//      varsa pageViews 1 artırılır ve lastActivity güncellenir.
//   2) İstatistikler hesaplanıp res.locals.stats ile sayfalara gönderilir (footer'da gösterilir).
//
// Online kullanıcı = son 5 dakika içinde herhangi bir sayfayı açmış oturum sayısı.
const { Op } = require("sequelize");
const db = require("../data/db");
const Visitor = require("../models/visitor");

const ONLINE_MINUTES = 5;

// Arama motoru botları ve otomatik tarayıcılar ziyaretçi/online sayısını şişirmesin diye sayılmaz
const BOT_AGENT = /bot|crawl|spider|slurp|curl|wget|python-requests|headless|lighthouse/i;

function today() {
    // "sv-SE" biçimi YYYY-MM-DD verir; Türkiye saatine göre bugünün tarihi
    return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
}

module.exports = async (req, res, next) => {
    // Sadece sayfa görüntülemeleri sayılır (POST istekleri, dosya istekleri ve /api JSON istekleri sayılmaz)
    if (req.method !== "GET" || req.path.includes(".") || req.path.startsWith("/api/")) return next();

    try {
        const visitDate = today();
        const now = new Date();

        const isBot = BOT_AGENT.test(req.get("user-agent") || "");

        // Session'a bir değer yazarak oturumun kaydedilmesini ve sessionID'nin sabit kalmasını sağlıyoruz
        if (!isBot) {
            if (!req.session.visitorStarted) req.session.visitorStarted = now.toISOString();

            const [visitor, created] = await Visitor.findOrCreate({
                where: { sessionId: req.sessionID, visitDate },
                defaults: {
                    ipAddress: req.ip,
                    userAgent: (req.get("user-agent") || "").slice(0, 255),
                    lastActivity: now
                }
            });

            if (!created) {
                await Visitor.update(
                    { pageViews: db.literal("pageViews + 1"), lastActivity: now },
                    { where: { id: visitor.id } }
                );
            }
        }

        const onlineSince = new Date(Date.now() - ONLINE_MINUTES * 60 * 1000);
        const [total, todayCount, online, pageViews] = await Promise.all([
            Visitor.count(),
            Visitor.count({ where: { visitDate } }),
            Visitor.count({ where: { lastActivity: { [Op.gte]: onlineSince } } }),
            Visitor.sum("pageViews")
        ]);

        res.locals.stats = { total, today: todayCount, online, pageViews: pageViews || 0 };
    } catch (err) {
        // Sayaç hatası siteyi durdurmasın; sadece konsola yazılır
        console.error("Ziyaretçi sayacı hatası:", err.message);
        res.locals.stats = null;
    }
    next();
};
