// Resim galerisi (site tarafı)
const db = require("../../data/db");
const { GalleryAlbum, GalleryImage } = require("../../models/associations");

// GET /galeri
exports.albums = async (req, res, next) => {
    try {
        const albums = await GalleryAlbum.findAll({
            where: { isActive: true },
            attributes: {
                include: [[
                    db.literal("(SELECT COUNT(*) FROM galleryImages AS gi WHERE gi.albumId = galleryAlbum.id)"),
                    "imageCount"
                ]]
            },
            order: [["createdAt", "DESC"]]
        });
        res.render("site/gallery", { title: "Galeri", albums });
    } catch (err) {
        next(err);
    }
};

// GET /galeri/:slug
exports.album = async (req, res, next) => {
    try {
        const album = await GalleryAlbum.findOne({
            where: { slug: req.params.slug, isActive: true },
            include: { model: GalleryImage, as: "images" },
            order: [[{ model: GalleryImage, as: "images" }, "sortOrder", "ASC"], [{ model: GalleryImage, as: "images" }, "id", "ASC"]]
        });
        if (!album) return next();

        res.render("site/album", { title: album.title, album });
    } catch (err) {
        next(err);
    }
};
