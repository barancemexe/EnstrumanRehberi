// Duyuru - Haber yönetimi (CRUD)
const { News, User } = require("../../models/associations");
const uniqueSlug = require("../../helpers/uniqueSlug");
const paginate = require("../../helpers/pagination");
const { youtubeId } = require("../../helpers/format");
const { publicPath, deleteFile, deleteUploaded } = require("../../helpers/files");
const v = require("../../helpers/validate");

const FOLDER = "news";
const PER_PAGE = 20;

function readForm(body) {
    return {
        title: String(body.title || "").trim(),
        summary: String(body.summary || "").trim(),
        content: String(body.content || "").trim(),
        videoUrl: String(body.videoUrl || "").trim() || null,
        sources: String(body.sources || "").trim() || null,
        isActive: body.isActive === "on"
    };
}

function validate(data) {
    const errors = [];
    if (data.videoUrl && !youtubeId(data.videoUrl)) errors.push("Video linki geçerli bir YouTube adresi olmalıdır.");
    // Uzunluklar models/news.js ile aynı: title STRING(200), summary STRING(500), videoUrl STRING(255)
    v.text(errors, data.title, "Başlık", { required: true, max: 200 });
    v.text(errors, data.summary, "Özet", { max: 500, multiline: true });
    v.text(errors, data.content, "İçerik", { required: true, max: 100000, multiline: true });
    v.text(errors, data.videoUrl, "Video linki", { max: 255 });
    v.text(errors, data.sources, "Kaynakça", { max: 10000, multiline: true });
    return errors;
}

function renderForm(res, { title, item, action, errors = [], status = 200 }) {
    res.status(status).render("admin/news/form", { title, item, action, errors });
}

// GET /admin/haberler
exports.list = async (req, res, next) => {
    try {
        const total = await News.count();
        const pagination = paginate(req, total, PER_PAGE);
        const newsList = await News.findAll({
            include: { model: User, attributes: ["name", "surname"] },
            order: [["createdAt", "DESC"]],
            limit: PER_PAGE,
            offset: pagination.offset
        });
        res.render("admin/news/list", { title: "Haberler", newsList, pagination });
    } catch (err) {
        next(err);
    }
};

// GET /admin/haberler/ekle
exports.get_create = (req, res) => {
    renderForm(res, { title: "Haber Ekle", item: { isActive: true }, action: "/admin/haberler/ekle" });
};

// POST /admin/haberler/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, { title: "Haber Ekle", item: data, action: "/admin/haberler/ekle", errors, status: 400 });
        }

        data.slug = await uniqueSlug(News, data.title);
        data.userId = req.session.user.id; // haberi ekleyen kullanıcı
        if (req.file) data.image = publicPath(FOLDER, req.file);

        await News.create(data);
        req.session.message = { text: "Haber eklendi.", class: "success" };
        res.redirect("/admin/haberler");
    } catch (err) {
        next(err);
    }
};

// GET /admin/haberler/:id/duzenle
exports.get_edit = async (req, res, next) => {
    try {
        const news = await News.findByPk(req.params.id);
        if (!news) return next();
        renderForm(res, { title: "Haber Düzenle", item: news, action: `/admin/haberler/${news.id}/duzenle` });
    } catch (err) {
        next(err);
    }
};

// POST /admin/haberler/:id/duzenle
exports.post_edit = async (req, res, next) => {
    try {
        const news = await News.findByPk(req.params.id);
        if (!news) return next();

        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, {
                title: "Haber Düzenle", item: { ...news.get(), ...data },
                action: `/admin/haberler/${news.id}/duzenle`, errors, status: 400
            });
        }

        if (data.title !== news.title) data.slug = await uniqueSlug(News, data.title, news.id);

        const oldImage = news.image;
        if (req.file) data.image = publicPath(FOLDER, req.file);
        if (req.body.removeImage === "on" && !req.file) data.image = null;

        await news.update(data);
        if (oldImage && oldImage !== news.image) deleteFile(oldImage);

        req.session.message = { text: "Haber güncellendi.", class: "success" };
        res.redirect("/admin/haberler");
    } catch (err) {
        next(err);
    }
};

// POST /admin/haberler/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const news = await News.findByPk(req.params.id);
        if (!news) return next();

        await news.destroy();
        deleteFile(news.image);

        req.session.message = { text: `"${news.title}" silindi.`, class: "success" };
        res.redirect("/admin/haberler");
    } catch (err) {
        next(err);
    }
};
