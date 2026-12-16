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

// Arama mantığı (Türkçe karakter, çoğul eki, eşanlamlı, model kodu) helpers/search.js içindedir
const search = require("../../helpers/search");
const v = require("../../helpers/validate");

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

        // Arama metni bir kategori adıyla birebir aynıysa ("elektro gitar", "Yaylı Çalgılar") o kategoriye geç.
        // Başka bir kategori seçiliyken yazılsa bile kullanıcının niyeti o kategoriyi görmektir.
        if (filters.q) {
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

        // Kategori, üst grubu ve marka JOIN'leri (aramada grup adı da aranır: helpers/search.js)
        const countProducts = () => Product.count({
            where,
            include: search.searchIncludes({ brandWhere })
        });

        // ---------------------------------------------------------------- Arama
        // Her kelime ad / marka / kategori alanlarından birinde KELİME BAŞI olarak geçmeli
        // ("tel" -> "Gitar Teli" evet, "Castelli" hayır). Aşamalar helpers/search.js içinde:
        //   1. ad, marka, kategori  2. + kısa açıklama  3. boşluk/tire yok sayılarak model kodu
        // Sonuç bulunan ilk aşama kullanılır.
        let total;
        let order = SORT_OPTIONS[filters.sirala].order;
        if (filters.q) {
            for (const stage of search.buildStages(filters.q)) {
                where[Op.and] = stage;
                total = await countProducts();
                if (total > 0) break;
            }
            // Varsayılan sıralamada aramayla en alakalı ürünler (adı aranan kelimeyle başlayan) önce gelir
            if (filters.sirala === "akilli") order = [...search.relevanceOrder(filters.q), ...order];
        } else {
            total = await countProducts();
        }
        const pagination = paginate(req, total, PER_PAGE);

        const products = await Product.findAll({
            where,
            include: search.searchIncludes({ categoryAttributes: ["name", "slug"], brandAttributes: ["name", "slug"], brandWhere }),
            order,
            limit: PER_PAGE,
            offset: pagination.offset,
            subQuery: false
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
            title: activeCategory ? activeCategory.name : (filters.q ? `"${filters.q}" için sonuçlar` : "Tüm Enstrümanlar"),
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
        const ratingText = String(req.body.rating || "");
        const backTo = `/urun/${product.slug}#yorumlar`;

        // Puan tam olarak "1"-"5" olmalı ("5abc" veya "4.5" kabul edilmez); yorum 3-1000 karakter, görünmeyen karakter yok
        const errors = [];
        v.text(errors, content, "Yorum", { required: true, min: 3, max: 1000, multiline: true });
        if (!/^[1-5]$/.test(ratingText)) errors.push("1-5 arası bir puan seçilmelidir.");
        if (errors.length) {
            req.session.message = { text: errors.join(" "), class: "warning" };
            return res.redirect(backTo);
        }
        const rating = Number(ratingText);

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

// GET /api/arama-onerileri?q=gi   (arama kutusu her harfte bunu çağırır, JSON döner)
// public/js/search-suggest.js bu cevabı arama kutusunun altında açılan listede gösterir.
exports.suggest = async (req, res, next) => {
    try {
        const q = String(req.query.q || "").trim().slice(0, 60);
        if (!q) return res.json({ q, products: [], categories: [], brands: [] });

        const { products, categories, brands } = await search.suggest(q);
        res.json({
            q,
            categories: categories.map(c => ({ name: c.name, slug: c.slug, group: c.parent ? c.parent.name : null })),
            brands: brands.map(b => ({ name: b.name, slug: b.slug })),
            products: products.map(p => ({
                name: p.name,
                slug: p.slug,
                brand: p.brand.name,
                category: p.category.name,
                image: p.mainImage,
                price: res.locals.priceRange(p.minPrice, p.maxPrice)
            }))
        });
    } catch (err) {
        next(err);
    }
};
