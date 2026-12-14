// Site haritası
//  - /sitemap.xml   : arama motorları (Google) için XML formatında
//  - /site-haritasi : ziyaretçiler için HTML sayfası
// Her iki sayfa da veri tabanındaki güncel kayıtlardan otomatik oluşturulur.
const { Category, Product, Brand, News, GalleryAlbum } = require("../../models/associations");

const STATIC_PAGES = [
    { url: "/", title: "Ana Sayfa", priority: "1.0" },
    { url: "/urunler", title: "Tüm Enstrümanlar", priority: "0.9" },
    { url: "/markalar", title: "Markalar", priority: "0.8" },
    { url: "/haberler", title: "Haberler ve Rehberler", priority: "0.8" },
    { url: "/galeri", title: "Galeri", priority: "0.6" },
    { url: "/karsilastir", title: "Karşılaştır", priority: "0.4" },
    { url: "/site-haritasi", title: "Site Haritası", priority: "0.3" }
];

async function loadData() {
    const [categories, products, news, albums, brands] = await Promise.all([
        Category.findAll({ attributes: ["name", "slug", "updatedAt"], order: [["sortOrder", "ASC"]] }),
        Product.findAll({
            where: { isActive: true },
            attributes: ["name", "slug", "updatedAt", "categoryId"],
            include: { model: Brand, attributes: ["name"] },
            order: [["name", "ASC"]]
        }),
        News.findAll({ where: { isActive: true }, attributes: ["title", "slug", "updatedAt"], order: [["createdAt", "DESC"]] }),
        GalleryAlbum.findAll({ where: { isActive: true }, attributes: ["title", "slug", "updatedAt"] }),
        Brand.findAll({ attributes: ["name", "slug", "updatedAt"], order: [["name", "ASC"]] })
    ]);
    return { categories, products, news, albums, brands };
}

const escapeXml = (s) => String(s).replace(/[<>&'"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;" }[c]));

// GET /sitemap.xml
exports.xml = async (req, res, next) => {
    try {
        const base = `${req.protocol}://${req.get("host")}`;
        const { categories, products, news, albums, brands } = await loadData();

        const urls = [
            ...STATIC_PAGES.map(p => ({ loc: p.url, priority: p.priority })),
            ...categories.map(c => ({ loc: `/kategori/${c.slug}`, lastmod: c.updatedAt, priority: "0.8" })),
            ...products.map(p => ({ loc: `/urun/${p.slug}`, lastmod: p.updatedAt, priority: "0.7" })),
            ...news.map(n => ({ loc: `/haber/${n.slug}`, lastmod: n.updatedAt, priority: "0.6" })),
            ...albums.map(a => ({ loc: `/galeri/${a.slug}`, lastmod: a.updatedAt, priority: "0.5" })),
            ...brands.map(b => ({ loc: `/marka/${b.slug}`, lastmod: b.updatedAt, priority: "0.5" }))
        ];

        const body = urls.map(u =>
            "  <url>\n" +
            `    <loc>${escapeXml(base + u.loc)}</loc>\n` +
            (u.lastmod ? `    <lastmod>${new Date(u.lastmod).toISOString().slice(0, 10)}</lastmod>\n` : "") +
            `    <priority>${u.priority}</priority>\n` +
            "  </url>"
        ).join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
            `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`;

        res.type("application/xml").send(xml);
    } catch (err) {
        next(err);
    }
};

// GET /site-haritasi
exports.html = async (req, res, next) => {
    try {
        const data = await loadData();
        res.render("site/sitemap", { title: "Site Haritası", staticPages: STATIC_PAGES, ...data });
    } catch (err) {
        next(err);
    }
};

// GET /robots.txt  - arama motorlarına site haritasının yerini söyler
exports.robots = (req, res) => {
    const base = `${req.protocol}://${req.get("host")}`;
    res.type("text/plain").send(`User-agent: *\nDisallow: /admin\nDisallow: /auth\nSitemap: ${base}/sitemap.xml\n`);
};
