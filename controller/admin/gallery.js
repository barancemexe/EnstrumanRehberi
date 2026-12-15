// Resim galerisi yönetimi: albümler (CRUD) ve albüm içindeki fotoğraflar
const db = require("../../data/db");
const { GalleryAlbum, GalleryImage } = require("../../models/associations");
const uniqueSlug = require("../../helpers/uniqueSlug");
const { publicPath, deleteFile, deleteUploaded } = require("../../helpers/files");
const v = require("../../helpers/validate");

const FOLDER = "gallery";

function readForm(body) {
    return {
        title: String(body.title || "").trim(),
        description: String(body.description || "").trim(),
        isActive: body.isActive === "on"
    };
}

// Uzunluklar models/galleryAlbum.js ile aynı: title STRING(150)
function validate(data) {
    const errors = [];
    v.text(errors, data.title, "Albüm adı", { required: true, max: 150 });
    v.text(errors, data.description, "Açıklama", { max: 5000, multiline: true });
    return errors;
}

function renderForm(res, { title, item, action, errors = [], status = 200 }) {
    res.status(status).render("admin/gallery/form", { title, item, action, errors });
}

// GET /admin/galeri
exports.list = async (req, res, next) => {
    try {
        const albums = await GalleryAlbum.findAll({
            attributes: {
                include: [[db.literal("(SELECT COUNT(*) FROM galleryImages AS gi WHERE gi.albumId = galleryAlbum.id)"), "imageCount"]]
            },
            order: [["createdAt", "DESC"]]
        });
        res.render("admin/gallery/list", { title: "Galeri", albums });
    } catch (err) {
        next(err);
    }
};

// GET /admin/galeri/ekle
exports.get_create = (req, res) => {
    renderForm(res, { title: "Albüm Ekle", item: { isActive: true }, action: "/admin/galeri/ekle" });
};

// POST /admin/galeri/ekle
exports.post_create = async (req, res, next) => {
    try {
        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, { title: "Albüm Ekle", item: data, action: "/admin/galeri/ekle", errors, status: 400 });
        }

        data.slug = await uniqueSlug(GalleryAlbum, data.title);
        if (req.file) data.coverImage = publicPath(FOLDER, req.file);

        const album = await GalleryAlbum.create(data);
        req.session.message = { text: "Albüm oluşturuldu. Şimdi fotoğraf ekleyebilirsiniz.", class: "success" };
        res.redirect(`/admin/galeri/${album.id}/fotograflar`);
    } catch (err) {
        next(err);
    }
};

// GET /admin/galeri/:id/duzenle
exports.get_edit = async (req, res, next) => {
    try {
        const album = await GalleryAlbum.findByPk(req.params.id);
        if (!album) return next();
        renderForm(res, { title: "Albüm Düzenle", item: album, action: `/admin/galeri/${album.id}/duzenle` });
    } catch (err) {
        next(err);
    }
};

// POST /admin/galeri/:id/duzenle
exports.post_edit = async (req, res, next) => {
    try {
        const album = await GalleryAlbum.findByPk(req.params.id);
        if (!album) return next();

        const data = readForm(req.body);
        const errors = validate(data);
        if (errors.length) {
            deleteUploaded(req);
            return renderForm(res, {
                title: "Albüm Düzenle", item: { ...album.get(), ...data },
                action: `/admin/galeri/${album.id}/duzenle`, errors, status: 400
            });
        }

        if (data.title !== album.title) data.slug = await uniqueSlug(GalleryAlbum, data.title, album.id);

        const oldCover = album.coverImage;
        if (req.file) data.coverImage = publicPath(FOLDER, req.file);
        if (req.body.removeImage === "on" && !req.file) data.coverImage = null;

        await album.update(data);
        if (oldCover && oldCover !== album.coverImage) deleteFile(oldCover);

        req.session.message = { text: "Albüm güncellendi.", class: "success" };
        res.redirect("/admin/galeri");
    } catch (err) {
        next(err);
    }
};

// POST /admin/galeri/:id/sil
exports.post_delete = async (req, res, next) => {
    try {
        const album = await GalleryAlbum.findByPk(req.params.id, { include: { model: GalleryImage, as: "images" } });
        if (!album) return next();

        const filesToDelete = [album.coverImage, ...album.images.map(i => i.path)];
        await album.destroy(); // CASCADE: albümdeki fotoğraf kayıtları da silinir
        filesToDelete.forEach(deleteFile);

        req.session.message = { text: `"${album.title}" albümü silindi.`, class: "success" };
        res.redirect("/admin/galeri");
    } catch (err) {
        next(err);
    }
};

// GET /admin/galeri/:id/fotograflar
exports.get_images = async (req, res, next) => {
    try {
        const album = await GalleryAlbum.findByPk(req.params.id, {
            include: { model: GalleryImage, as: "images" },
            order: [[{ model: GalleryImage, as: "images" }, "sortOrder", "ASC"], [{ model: GalleryImage, as: "images" }, "id", "ASC"]]
        });
        if (!album) return next();
        res.render("admin/gallery/images", { title: `${album.title} - Fotoğraflar`, album });
    } catch (err) {
        next(err);
    }
};

// POST /admin/galeri/:id/fotograflar   (birden fazla fotoğraf yükleme)
exports.post_images = async (req, res, next) => {
    try {
        const album = await GalleryAlbum.findByPk(req.params.id);
        if (!album) { deleteUploaded(req); return next(); }

        const files = req.files || [];
        if (files.length === 0) {
            req.session.message = { text: "Lütfen en az bir fotoğraf seçin.", class: "warning" };
            return res.redirect(`/admin/galeri/${album.id}/fotograflar`);
        }

        const caption = String(req.body.caption || "").trim() || null;
        const errors = [];
        v.text(errors, caption, "Fotoğraf açıklaması", { max: 255 });   // galleryImages.caption = STRING(255)
        if (errors.length) {
            deleteUploaded(req);
            req.session.message = { text: errors.join(" "), class: "warning" };
            return res.redirect(`/admin/galeri/${album.id}/fotograflar`);
        }

        const start = await GalleryImage.count({ where: { albumId: album.id } });

        await GalleryImage.bulkCreate(files.map((f, i) => ({
            path: publicPath(FOLDER, f), caption, sortOrder: start + i, albumId: album.id
        })));

        // Kapak görseli yoksa ilk yüklenen fotoğraf kapak olur
        if (!album.coverImage) await album.update({ coverImage: publicPath(FOLDER, files[0]) });

        req.session.message = { text: `${files.length} fotoğraf yüklendi.`, class: "success" };
        res.redirect(`/admin/galeri/${album.id}/fotograflar`);
    } catch (err) {
        next(err);
    }
};

// POST /admin/galeri/fotograf/:id/sil
exports.post_deleteImage = async (req, res, next) => {
    try {
        const image = await GalleryImage.findByPk(req.params.id, { include: { model: GalleryAlbum, as: "album" } });
        if (!image) return next();

        await image.destroy();
        // Kapak olarak kullanılan dosya ise kapağı boşalt, dosyayı sonra sil
        if (image.album && image.album.coverImage === image.path) {
            await image.album.update({ coverImage: null });
        }
        deleteFile(image.path);

        req.session.message = { text: "Fotoğraf silindi.", class: "success" };
        res.redirect(`/admin/galeri/${image.albumId}/fotograflar`);
    } catch (err) {
        next(err);
    }
};
