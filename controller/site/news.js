// Duyuru - Haber modülü (site tarafı)
const { Op } = require("sequelize");
const { News, User } = require("../../models/associations");
const paginate = require("../../helpers/pagination");

const PER_PAGE = 9;

// GET /haberler
exports.list = async (req, res, next) => {
    try {
        const where = { isActive: true };
        const total = await News.count({ where });
        const pagination = paginate(req, total, PER_PAGE);

        const newsList = await News.findAll({
            where,
            order: [["createdAt", "DESC"]],
            limit: PER_PAGE,
            offset: pagination.offset
        });

        res.render("site/news-list", { title: "Haberler ve Rehberler", newsList, pagination });
    } catch (err) {
        next(err);
    }
};

// GET /haber/:slug
exports.detail = async (req, res, next) => {
    try {
        const news = await News.findOne({
            where: { slug: req.params.slug, isActive: true },
            include: { model: User, attributes: ["name", "surname"] }
        });
        if (!news) return next();

        await news.increment("viewCount");

        const otherNews = await News.findAll({
            where: { isActive: true, id: { [Op.ne]: news.id } },
            order: [["createdAt", "DESC"]],
            limit: 3
        });

        res.render("site/news-detail", {
            title: news.title,
            metaDescription: news.summary,
            news,
            otherNews
        });
    } catch (err) {
        next(err);
    }
};
