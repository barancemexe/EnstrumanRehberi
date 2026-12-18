// Başlangıç verileri (seed).
// Hocanın örneğindeki dummy-data.js ile aynı mantık: kayıt yoksa ekle.
//
//  - populate()     : Uygulama her açıldığında çalışır. Roller ve admin yoksa ekler.
//                     Ürün tablosu tamamen boşsa (ilk kurulum) örnek kataloğu da yükler.
//  - seedContent()  : "npm run seed" komutuyla çalışır. Veri tabanında OLMAYAN kategori, marka,
//                     ürün, haber ve albümleri ekler. Var olan kayıtlara dokunmaz.
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const {
    Role, User, Category, Brand, Product, ProductSpec, ProductImage, News, GalleryAlbum, GalleryImage
} = require("./associations");
const slugField = require("../helpers/slugfield");
const ROLES = require("../helpers/roles");
const base = require("./seed-content");
const extra = require("./seed-content-extra");
const brandPack = require("./seed-content-brands");
const newsMore = require("./seed-news-more");
const newsBaglama = require("./seed-news-baglama");   // Aralık 2026: bağlama, cümbüş, özellik güncellemesi
const more = require("./seed-content-more");
const mega = require("./seed-content-mega");
const store = require("./seed-content-store");   // doremusic mağaza verileri (models/data/store-products.json)
const baglama = require("./seed-content-baglama"); // bağlama ailesi (models/data/baglama-products.json)
const turk = require("./seed-content-turk");       // Türk çalgıları (models/data/turk-calgilari.json)

// Ürün fotoğrafları: public/img/products/<urun-slug>-1.jpg (ana görsel), -2, -3 ... (galeri)
const PRODUCT_IMAGE_DIR = path.join(__dirname, "..", "public", "img", "products");

function productImages(slug) {
    if (!fs.existsSync(PRODUCT_IMAGE_DIR)) return [];
    return fs.readdirSync(PRODUCT_IMAGE_DIR)
        .map(file => ({ file, match: file.match(new RegExp(`^${slug}-(\\d+)\\.(jpg|png|webp)$`)) }))
        .filter(x => x.match)
        .sort((a, b) => Number(a.match[1]) - Number(b.match[1]))
        .map(x => `/static/img/products/${x.file}`);
}

// ---------------------------------------------------------------- roller ve admin
async function seedUsers() {
    if (await Role.count() === 0) {
        await Role.bulkCreate([{ name: ROLES.ADMIN }, { name: ROLES.EDITOR }, { name: ROLES.MEMBER }]);
        console.log("Roller eklendi.");
    }
    if (await User.count() === 0) {
        const adminRole = await Role.findOne({ where: { name: ROLES.ADMIN } });
        await User.create({
            name: "Site",
            surname: "Yöneticisi",
            email: process.env.ADMIN_EMAIL,
            password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
            roleId: adminRole.id
        });
        console.log("Admin kullanıcısı oluşturuldu:", process.env.ADMIN_EMAIL);
    }
}

// ---------------------------------------------------------------- kategori ağacı
async function seedCategories() {
    let added = 0;
    for (const [gi, group] of extra.categoryTree.entries()) {
        // Ana grup (parentId = NULL)
        const [parent, createdGroup] = await Category.findOrCreate({
            where: { slug: slugField(group.name) },
            defaults: { name: group.name, icon: group.icon, description: group.description, sortOrder: gi + 1 }
        });
        if (createdGroup) added++;
        await parent.update({ sortOrder: gi + 1 }); // grupların menüdeki sırası

        // Grubun alt kategorileri + sonradan eklenen yeni alt kategoriler
        const children = [...group.children, ...(mega.extraCategories[group.name] || []), ...(store.extraCategories[group.name] || []), ...(baglama.extraCategories[group.name] || []), ...(turk.extraCategories[group.name] || [])];
        for (const [ci, child] of children.entries()) {
            const slug = slugField(child.name);
            const [category, created] = await Category.findOrCreate({
                where: { slug },
                defaults: { name: child.name, icon: child.icon, sortOrder: ci + 1 }
            });
            if (created) added++;

            // Var olan kategoriyi gruba bağla, açıklaması boşsa doldur
            const description = category.description || child.description || base.categoryDescriptions[slug] || null;
            await category.update({ parentId: parent.id, description, sortOrder: ci + 1 });
        }
    }
    if (added) console.log(`${added} kategori eklendi.`);
}

// ---------------------------------------------------------------- markalar ve ürünler
async function seedCatalog() {
    const handBrands = [...base.brands, ...extra.brands, ...brandPack.brands, ...more.brands, ...mega.brands, ...baglama.brands, ...turk.brands];
    const allBrands = [...handBrands, ...store.buildBrands(handBrands.map(b => b.name))];
    for (const b of allBrands) {
        const [brand] = await Brand.findOrCreate({ where: { slug: slugField(b.name) }, defaults: { ...b, slug: slugField(b.name) } });
        // Sonradan bilgisi bulunan markalar: boş alanlar doldurulur, genel açıklama gerçek tanıtımla değiştirilir
        const generic = /katalo(g|ğ)umuzda (yer alan müzik aletleri|.* ürünleri bulunan marka)/.test(brand.description || "");
        const update = {};
        if (!brand.country && b.country) update.country = b.country;
        if (!brand.website && b.website) update.website = b.website;
        if (generic && b.description && !/katalogumuzda yer alan müzik aletleri/.test(b.description)) update.description = b.description;
        if (Object.keys(update).length) await brand.update(update);
    }

    const brandId = Object.fromEntries((await Brand.findAll()).map(b => [b.name, b.id]));
    const categories = await Category.findAll({ include: { model: Category, as: "parent", attributes: ["name"] } });
    const categoryId = Object.fromEntries(categories.map(c => [c.slug, c.id]));
    const brandWebsite = Object.fromEntries(allBrands.map(b => [b.name, b.website]));

    // Mağaza ürünlerinin açıklamasında kategori ve grup adı kullanılır
    const categoryNames = Object.fromEntries(categories.map(c => [c.slug, { name: c.name, group: c.parent ? c.parent.name : "" }]));
    const storeProducts = store.buildProducts(categoryNames, name => name);
    const baglamaProducts = baglama.buildProducts(categoryNames);
    const turkProducts = turk.buildProducts(categoryNames);

    let added = 0;
    for (const p of [...base.products, ...extra.products, ...brandPack.products, ...more.products, ...mega.products, ...storeProducts, ...baglamaProducts, ...turkProducts]) {
        const slug = slugField(`${p.brand} ${p.name}`);
        if (await Product.findOne({ where: { slug }, attributes: ["id"] })) continue; // zaten var
        if (!categoryId[p.category] || !brandId[p.brand]) {                         // eşleşmeyen veri atlanır
            console.warn(`Atlandı (kategori/marka yok): ${p.brand} ${p.name} -> ${p.category}`);
            continue;
        }

        const images = productImages(slug);
        const product = await Product.create({
            name: p.name,
            slug,
            summary: p.summary,
            description: p.description,
            level: p.level,
            minPrice: p.minPrice,
            maxPrice: p.maxPrice,
            pros: p.pros,
            cons: p.cons,
            isActive: true,
            isFeatured: !!p.isFeatured,
            manufacturerUrl: brandWebsite[p.brand] || null,
            storeUrl: p.storeUrl || null,
            mainImage: images[0] || null,
            categoryId: categoryId[p.category],
            brandId: brandId[p.brand]
        });

        const specs = p.finish ? [...p.specs, ["Renk", p.finish]] : p.specs;   // renk bilinmiyorsa eklenmez
        await ProductSpec.bulkCreate(specs.map(([name, value], i) => ({ name, value, sortOrder: i, productId: product.id })));

        if (images.length > 1) {
            await ProductImage.bulkCreate(images.slice(1).map((imgPath, i) => ({ path: imgPath, sortOrder: i, productId: product.id })));
        }
        added++;
    }
    if (added) console.log(`${added} ürün eklendi.`);

    // Hakkında bilgi bulunamayan markaların genel açıklaması, kataloğumuzdaki ürün kategorileriyle somutlaştırılır
    const genericBrands = await Brand.findAll({ where: { description: { [require("sequelize").Op.like]: "%katalogumuzda yer alan müzik aletleri%" } } });
    for (const brand of genericBrands) {
        const rows = await Product.findAll({ where: { brandId: brand.id }, attributes: ["categoryId"] });
        const names = [...new Set(rows.map(r => (categories.find(c => c.id === r.categoryId) || {}).name).filter(Boolean))];
        if (names.length) await brand.update({ description: `${brand.name}, kataloğumuzda ${names.join(", ").toLocaleLowerCase("tr").replace(/mıdı/g, "MIDI")} kategorisinde ürünleri bulunan marka.` });
    }
}

// ---------------------------------------------------------------- haberler
async function seedNews() {
    const admin = await User.findOne({ include: { model: Role, where: { name: ROLES.ADMIN } } });
    const all = [
        ...base.news,
        ...extra.news,
        ...newsMore.news.map(n => ({ ...n, sources: (n.sources || []).join("\n") || null })),
        ...newsBaglama.news.map(n => ({ ...n, sources: (n.sources || []).join("\n") || null }))
    ];
    const now = Date.now();
    let added = 0;
    for (const [i, n] of all.entries()) {
        const slug = slugField(n.title);
        if (await News.findOne({ where: { slug }, attributes: ["id"] })) continue;
        const date = new Date(now - (all.length - i) * 24 * 60 * 60 * 1000); // birer gün arayla
        await News.create({ ...n, slug, isActive: true, userId: admin ? admin.id : null, createdAt: date, updatedAt: date });
        added++;
    }
    if (added) console.log(`${added} haber eklendi.`);

    // Kaynakçası boş olan rehber yazılarına kaynakları ekle
    const sources = require("./seed-news-sources");
    for (const [slug, list] of Object.entries(sources)) {
        await News.update({ sources: list.join("\n") }, { where: { slug, sources: null } });
    }

    // Kapak görseli olmayan yazılara görsel ekle
    for (const [slug, image] of Object.entries(newsMore.images)) {
        await News.update({ image }, { where: { slug, image: null } });
    }

    // Videosu olmayan rehber yazılarına doğrulanmış YouTube videolarını ekle
    const videos = require("./seed-news-videos");
    for (const [slug, videoUrl] of Object.entries(videos)) {
        await News.update({ videoUrl }, { where: { slug, videoUrl: null } });
    }
}

// ---------------------------------------------------------------- galeri
// Ürünü olan her kategori için, o kategorideki ürün fotoğraflarından bir albüm oluşturulur.
async function seedGallery() {
    const categories = await Category.findAll({
        where: { parentId: { [require("sequelize").Op.ne]: null } },
        include: { model: Product, include: [{ model: Brand }, { model: ProductImage, as: "images" }] },
        order: [["parentId", "ASC"], ["sortOrder", "ASC"]]
    });
    let added = 0;
    for (const c of categories) {
        const slug = slugField(`${c.name} fotograflari`);

        const photos = [];
        c.products.forEach(p => {
            const caption = `${p.brand.name} ${p.name}`;
            if (p.mainImage) photos.push({ path: p.mainImage, caption });
            p.images.forEach(img => photos.push({ path: img.path, caption }));
        });
        if (photos.length === 0) continue;

        // Albüm zaten varsa sadece içinde olmayan (yeni ürünlere ait) fotoğrafları ekle
        const existing = await GalleryAlbum.findOne({ where: { slug }, include: { model: GalleryImage, as: "images" } });
        if (existing) {
            const have = new Set(existing.images.map(img => img.path));
            const missing = photos.filter(ph => !have.has(ph.path));
            if (missing.length) {
                await GalleryImage.bulkCreate(missing.map((ph, i) => ({ ...ph, sortOrder: have.size + i, albumId: existing.id })));
            }
            continue;
        }

        const album = await GalleryAlbum.create({
            title: `${c.name} Fotoğrafları`,
            slug,
            description: `${c.name} kategorisindeki ürünlerin üretici fotoğrafları.`,
            coverImage: photos[0].path,
            isActive: true
        });
        await GalleryImage.bulkCreate(photos.map((ph, i) => ({ ...ph, sortOrder: i, albumId: album.id })));
        added++;
    }
    if (added) console.log(`${added} galeri albümü eklendi.`);
}

// npm run seed: eksik olan tüm örnek içeriği ekler
async function seedContent() {
    await seedUsers();
    await seedCategories();
    await seedCatalog();
    await seedNews();
    await seedGallery();
}

// Uygulama açılışında çalışır
async function populate() {
    await seedUsers();
    if (process.env.SEED_DEMO_CONTENT === "false") return;
    // İlk kurulumda (hiç ürün yokken) örnek içeriğin tamamı yüklenir
    if (await Product.count() === 0) await seedContent();
}

module.exports = populate;
module.exports.seedContent = seedContent;
