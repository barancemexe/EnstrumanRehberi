// Ürün listeleme (filtreleme), ürün detayı, yorum ve favori işlemleri
const { Op } = require("sequelize");
const db = require("../../data/db");
const {
    Product, Category, Brand, ProductSpec, ProductImage, Comment, User, Favorite
} = require("../../models/associations");
const paginate = require("../../helpers/pagination");
const { getTree, idsForSlug } = require("../../helpers/categoryTree");
const slugField = require("../../helpers/slugfield");
const ROLES = require("../../helpers/roles");
const { backUrl } = require("../../helpers/redirect");

const PER_PAGE = 12;

const SORT_OPTIONS = {
    "akilli": { label: "Önerilen", order: [["isFeatured", "DESC"], ["viewCount", "DESC"]] },
    "fiyat-artan": { label: "Fiyat (Artan)", order: [["minPrice", "ASC"]] },
    "fiyat-azalan": { label: "Fiyat (Azalan)", order: [["maxPrice", "DESC"]] },
    "populer": { label: "En Çok İncelenen", order: [["viewCount", "DESC"]] },
    "yeni": { label: "En Yeni", order: [["createdAt", "DESC"]] },
    "isim": { label: "İsim (A-Z)", order: [["name", "ASC"]] }
};

// Aramada Türkçe okunuşla ya da farklı adla yazılan kelimeler (kullanıcı -> veri tabanındaki ad)
const SYNONYMS = {
    "kajon": "cajon",
    "kahon": "cajon",
    "davul": "bateri",
    "synth": "synthesizer",
    "sentezleyici": "synthesizer",
    "amplifikatör": "amfi",
    "amp": "amfi",
    "pedal": "efekt",
    "kapodastro": "kapo",
    "tuner": "akort"
};

const toInt = (v) => {
    const n = parseInt(v, 10);
    return Number.isFinite(n) && n >= 0 ? n : null;
};

// GET /urunler?q=&kategori=&marka=&seviye=&minFiyat=&maxFiyat=&sirala=&sayfa=
exports.list = async (req, res, next) => {
    try {
        const filters = {
            q: String(req.query.q || "").trim(),
            kategori: String(req.query.kategori || ""),
            marka: [].concat(req.query.marka || []).map(String),
            seviye: [].concat(req.query.seviye || []).map(String).filter(l => Product.LEVELS.includes(l)),
            minFiyat: toInt(req.query.minFiyat),
            maxFiyat: toInt(req.query.maxFiyat),
            sirala: SORT_OPTIONS[req.query.sirala] ? req.query.sirala : "akilli"
        };

        // Arama metni bir kategori adıyla birebir aynıysa ("elektro gitar", "Saksafon") o kategoriye filtrele.
        // Böylece "elektro gitar" araması tel/aksesuar yerine elektro gitar kategorisini getirir.
        if (filters.q && !filters.kategori) {
            const matched = await Category.findOne({ where: { slug: slugField(filters.q) }, attributes: ["slug"] });
            if (matched) {
                filters.kategori = matched.slug;
                filters.q = "";
            }
        }

        // WHERE koşullarını filtrelere göre adım adım oluşturuyoruz
        const where = { isActive: true };
        if (filters.seviye.length) where.level = { [Op.in]: filters.seviye };
        // Fiyat aralığı: ürünün fiyat aralığı ile kullanıcının aralığı kesişiyorsa göster
        if (filters.minFiyat !== null) where.maxPrice = { [Op.gte]: filters.minFiyat };
        if (filters.maxFiyat !== null) where.minPrice = { [Op.lte]: filters.maxFiyat };

        // Kategori filtresi: ana grup seçildiyse (örn. "Üflemeli Çalgılar") tüm alt kategorileri kapsar
        let activeCategory = null;
        if (filters.kategori) {
            const scope = await idsForSlug(filters.kategori);
            activeCategory = scope.category;
            where.categoryId = { [Op.in]: scope.ids.length ? scope.ids : [0] };
        }
        const categoryWhere = undefined;
        const brandWhere = filters.marka.length ? { slug: { [Op.in]: filters.marka } } : undefined;

        const countProducts = () => Product.count({
            where,
            include: [
                { model: Category, where: categoryWhere, attributes: [] },
                { model: Brand, where: brandWhere, attributes: [] }
            ]
        });

        // ---------------------------------------------------------------- Arama
        // Kelime kelime arama: her kelime alanlardan birinde KELİME BAŞI olarak geçmeli.
        //   "tel"  -> "Gitar Teli" eşleşir, "Castelli" veya açıklamadaki "...tellerle" gibi metin içi eşleşmeler aranmaz.
        // 1. aşama: ürün adı, marka adı, kategori adı (isabetli sonuçlar)
        // 2. aşama: 1. aşamada hiç sonuç yoksa kısa açıklamada da aranır (örn. "88 tuş")
        // % ve _ LIKE içinde joker karakterdir; kullanıcı yazarsa düz karakter olarak aranır.
        let total;
        if (filters.q) {
            const words = filters.q.split(/\s+/).filter(Boolean).slice(0, 5)
                .map(w => SYNONYMS[w.toLocaleLowerCase("tr")] || w)   // "kajon" -> "cajon"
                .map(w => w.replace(/[\\%_]/g, "\\$&"));
            const wordStart = (field, word) => ({
                [Op.or]: [
                    { [field]: { [Op.like]: `${word}%` } },      // alanın başında
                    { [field]: { [Op.like]: `% ${word}%` } },    // boşluktan sonra yeni kelime
                    { [field]: { [Op.like]: `%-${word}%` } }     // tire ile ayrılmış kelime (TD-07KV)
                ]
            });
            const searchIn = (fields) => words.map(word => ({ [Op.or]: fields.map(f => wordStart(f, word)) }));

            where[Op.and] = searchIn(["name", "$brand.name$", "$category.name$"]);
            total = await countProducts();
            if (total === 0) {
                where[Op.and] = searchIn(["name", "$brand.name$", "$category.name$", "summary"]);
                total = await countProducts();
            }
        } else {
            total = await countProducts();
        }
        const pagination = paginate(req, total, PER_PAGE);

        const products = await Product.findAll({
            where,
            include: [
                { model: Category, where: categoryWhere, attributes: ["name", "slug"] },
                { model: Brand, where: brandWhere, attributes: ["name", "slug"] }
            ],
            order: SORT_OPTIONS[filters.sirala].order,
            limit: PER_PAGE,
            offset: pagination.offset
        });

        // Filtre panelindeki seçenekler:
        //  - kategori ağacı (ana grup > alt kategori, ürün sayılarıyla)
        //  - sadece seçili kategoride ürünü olan markalar (GROUP BY ile ürün sayılarıyla)
        const brandScope = { isActive: true };
        if (where.categoryId) brandScope.categoryId = where.categoryId;
        const [tree, brandRows] = await Promise.all([
            getTree(),
            Product.findAll({
                attributes: ["brandId", [db.fn("COUNT", db.col("product.id")), "count"]],
                where: brandScope,
                include: { model: Brand, attributes: ["name", "slug"] },
                group: ["brandId", "brand.id"],
                order: [[Brand, "name", "ASC"]],
                raw: true
            })
        ]);
        const brands = brandRows.map(r => ({ id: r.brandId, name: r["brand.name"], slug: r["brand.slug"], count: Number(r.count) }));

        // Filtre ağacında hangi grubun açık geleceği
        const openGroupId = activeCategory ? (activeCategory.parentId || activeCategory.id) : null;

        res.render("site/products", {
            title: activeCategory ? activeCategory.name : "Tüm Enstrümanlar",
            products,
            tree,
            openGroupId,
            activeCategory,
            brands,
            levels: Product.LEVELS,
            sortOptions: SORT_OPTIONS,
            filters,
            pagination
        });
    } catch (err) {
        next(err);
    }
};

// GET /urun/:slug
exports.detail = async (req, res, next) => {
    try {
        const product = await Product.findOne({
            where: { slug: req.params.slug, isActive: true },
            include: [
                Brand,
                { model: Category, include: { model: Category, as: "parent" } },  // breadcrumb için ana grup da gelsin
                { model: ProductSpec, as: "specs" },
                { model: ProductImage, as: "images" }
            ],
            order: [
                [{ model: ProductSpec, as: "specs" }, "sortOrder", "ASC"],
                [{ model: ProductImage, as: "images" }, "sortOrder", "ASC"]
            ]
        });

        if (!product) return next(); // ürün yoksa 404 sayfasına düşer

        await product.increment("viewCount");

        const userId = req.session.user ? req.session.user.id : null;

        const [comments, rating, favorite, related] = await Promise.all([
            Comment.findAll({
                where: { productId: product.id, isApproved: true },
                include: { model: User, attributes: ["name", "surname"] },
                order: [["createdAt", "DESC"]]
            }),
            Comment.findOne({
                attributes: [
                    [db.fn("AVG", db.col("rating")), "average"],
                    [db.fn("COUNT", db.col("id")), "count"]
                ],
                where: { productId: product.id, isApproved: true },
                raw: true
            }),
            userId ? Favorite.findOne({ where: { userId, productId: product.id } }) : null,
            Product.findAll({
                where: { categoryId: product.categoryId, isActive: true, id: { [Op.ne]: product.id } },
                include: { model: Brand, attributes: ["name"] },
                order: db.random(),
                limit: 4
            })
        ]);

        res.render("site/product-detail", {
            title: `${product.brand.name} ${product.name}`,
            metaDescription: product.summary,
            product,
            comments,
            rating: {
                average: rating && rating.average ? Number(rating.average).toFixed(1) : null,
                count: rating ? Number(rating.count) : 0
            },
            isFavorite: !!favorite,
            inCompare: (req.session.compare || []).includes(product.id),
            related
        });
    } catch (err) {
        next(err);
    }
};

// POST /urun/:slug/yorum   (isAuth)
exports.post_comment = async (req, res, next) => {
    try {
        const product = await Product.findOne({ where: { slug: req.params.slug, isActive: true } });
        if (!product) return next();

        const content = String(req.body.content || "").trim();
        const rating = parseInt(req.body.rating, 10);
        const backTo = `/urun/${product.slug}#yorumlar`;

        if (content.length < 3 || content.length > 1000 || !(rating >= 1 && rating <= 5)) {
            req.session.message = { text: "Yorum 3-1000 karakter arasında olmalı ve 1-5 arası puan seçilmelidir.", class: "warning" };
            return res.redirect(backTo);
        }

        // Admin ve editör yorumları direkt yayınlanır, üyelerinki onay bekler
        const autoApprove = ROLES.PANEL.includes(req.session.user.role);
        await Comment.create({
            content,
            rating,
            isApproved: autoApprove,
            productId: product.id,
            userId: req.session.user.id
        });

        req.session.message = autoApprove
            ? { text: "Yorumunuz yayınlandı.", class: "success" }
            : { text: "Teşekkürler! Yorumunuz onaylandıktan sonra yayınlanacak.", class: "info" };
        res.redirect(backTo);
    } catch (err) {
        next(err);
    }
};

// POST /favori/:id   (isAuth) - favoriye ekle / çıkar
exports.post_toggleFavorite = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return next();

        const where = { userId: req.session.user.id, productId: product.id };
        const existing = await Favorite.findOne({ where });

        if (existing) {
            await existing.destroy();
            req.session.message = { text: `${product.name} favorilerinizden çıkarıldı.`, class: "secondary" };
        } else {
            await Favorite.create(where);
            req.session.message = { text: `${product.name} favorilerinize eklendi.`, class: "success" };
        }
        res.redirect(backUrl(req, `/urun/${product.slug}`));
    } catch (err) {
        next(err);
    }
};

// GET /favorilerim   (isAuth)
exports.favorites = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.session.user.id, {
            include: {
                model: Product,
                as: "favoriteProducts",
                include: [{ model: Brand, attributes: ["name"] }, { model: Category, attributes: ["name", "slug"] }]
            }
        });
        res.render("site/favorites", { title: "Favorilerim", products: user ? user.favoriteProducts : [] });
    } catch (err) {
        next(err);
    }
};
