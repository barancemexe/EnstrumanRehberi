// Yorum yönetimi: onaylama ve silme
const { Comment, User, Product } = require("../../models/associations");
const paginate = require("../../helpers/pagination");
const { backUrl } = require("../../helpers/redirect");

const PER_PAGE = 25;

// GET /admin/yorumlar?durum=bekleyen|onayli
exports.list = async (req, res, next) => {
    try {
        const status = req.query.durum;
        const where = {};
        if (status === "bekleyen") where.isApproved = false;
        if (status === "onayli") where.isApproved = true;

        const total = await Comment.count({ where });
        const pagination = paginate(req, total, PER_PAGE);
        const comments = await Comment.findAll({
            where,
            include: [
                { model: User, attributes: ["name", "surname", "email"] },
                { model: Product, attributes: ["name", "slug"] }
            ],
            order: [["isApproved", "ASC"], ["createdAt", "DESC"]],
            limit: PER_PAGE,
            offset: pagination.offset
        });
        res.render("admin/comments/list", { title: "Yorumlar", comments, status, pagination });
    } catch (err) {
        next(err);
    }
};

// POST /admin/yorumlar/:id/onayla   (onaylı <-> onaysız arasında geçiş)
exports.post_toggleApprove = async (req, res, next) => {
    try {
        const comment = await Comment.findByPk(req.params.id);
        if (!comment) return next();

        comment.isApproved = !comment.isApproved;
        await comment.save();

        req.session.message = {
            text: comment.isApproved ? "Yorum onaylandı ve yayınlandı." : "Yorum yayından kaldırıldı.",
            class: "success"
        };
        res.redirect(backUrl(req, "/admin/yorumlar"));
    } catch (err) {
        next(err);
    }
};

// POST /admin/yorumlar/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const comment = await Comment.findByPk(req.params.id);
        if (!comment) return next();

        await comment.destroy();
        req.session.message = { text: "Yorum silindi.", class: "success" };
        res.redirect(backUrl(req, "/admin/yorumlar"));
    } catch (err) {
        next(err);
    }
};
