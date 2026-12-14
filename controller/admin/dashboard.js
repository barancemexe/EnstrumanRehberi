// Yönetim paneli ana sayfası: genel sayılar ve ziyaretçi istatistikleri
const { Op } = require("sequelize");
const db = require("../../data/db");
const {
    Product, Category, Brand, News, User, Comment, GalleryImage, Visitor
} = require("../../models/associations");

// GET /admin
exports.index = async (req, res, next) => {
    try {
        const sevenDaysAgo = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
            .toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

        const [counts, last7Days, pendingComments, latestUsers, popularProducts] = await Promise.all([
            Promise.all([
                Product.count(), Category.count(), Brand.count(), News.count(),
                User.count(), Comment.count({ where: { isApproved: false } }), GalleryImage.count()
            ]),
            // Son 7 günün ziyaretçi ve sayfa görüntüleme sayıları (GROUP BY visitDate)
            Visitor.findAll({
                attributes: [
                    "visitDate",
                    [db.fn("COUNT", db.col("id")), "visitors"],
                    [db.fn("SUM", db.col("pageViews")), "pageViews"]
                ],
                where: { visitDate: { [Op.gte]: sevenDaysAgo } },
                group: ["visitDate"],
                order: [["visitDate", "ASC"]],
                raw: true
            }),
            Comment.findAll({
                where: { isApproved: false },
                include: [{ model: User, attributes: ["name", "surname"] }, { model: Product, attributes: ["name", "slug"] }],
                order: [["createdAt", "DESC"]],
                limit: 5
            }),
            User.findAll({ order: [["createdAt", "DESC"]], limit: 5, attributes: ["name", "surname", "email", "createdAt"] }),
            Product.findAll({ order: [["viewCount", "DESC"]], limit: 5, attributes: ["name", "slug", "viewCount"] })
        ]);

        const [productCount, categoryCount, brandCount, newsCount, userCount, pendingCount, imageCount] = counts;

        res.render("admin/dashboard", {
            title: "Panel",
            counts: { productCount, categoryCount, brandCount, newsCount, userCount, pendingCount, imageCount },
            last7Days,
            pendingComments,
            latestUsers,
            popularProducts
        });
    } catch (err) {
        next(err);
    }
};
