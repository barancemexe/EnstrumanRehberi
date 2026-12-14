// Başlangıç verileri (seed). Tablolar boşsa ilk kayıtları ekler.
// Hocanın örneğindeki dummy-data.js ile aynı mantık: önce count(), 0 ise ekle.
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const db = require("../data/db");
const {
    Role, User, Category, Brand, Product, ProductSpec, ProductImage, News, GalleryAlbum, GalleryImage
} = require("./associations");
const slugField = require("../helpers/slugfield");
const ROLES = require("../helpers/roles");
const content = require("./seed-content");

// Ürün fotoğrafları: public/img/products/<urun-slug>-1.jpg, -2.png ... (1 numaralı ana görseldir)
const PRODUCT_IMAGE_DIR = path.join(__dirname, "..", "public", "img", "products");

function productImages(slug) {
    if (!fs.existsSync(PRODUCT_IMAGE_DIR)) return [];
    return fs.readdirSync(PRODUCT_IMAGE_DIR)
        .map(file => ({ file, match: file.match(new RegExp(`^${slug}-(\\d+)\\.(jpg|png|webp)$`)) }))
        .filter(x => x.match)
        .sort((a, b) => Number(a.match[1]) - Number(b.match[1]))
        .map(x => `/static/img/products/${x.file}`);
}

async function seedUsersAndCategories() {
    // 1) Roller
    if (await Role.count() === 0) {
        await Role.bulkCreate([{ name: ROLES.ADMIN }, { name: ROLES.EDITOR }, { name: ROLES.MEMBER }]);
        console.log("Roller eklendi.");
    }

    // 2) İlk admin kullanıcısı (bilgiler .env dosyasından okunur)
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

    // 3) Kategoriler
    if (await Category.count() === 0) {
        const categories = [
            { name: "Elektro Gitar", icon: "bi-lightning-charge" },
            { name: "Akustik Gitar", icon: "bi-music-note-beamed" },
            { name: "Dijital Piyano", icon: "bi-music-note-list" },
            { name: "Bateri", icon: "bi-record-circle" }
        ];
        await Category.bulkCreate(categories.map((c, i) => ({ ...c, slug: slugField(c.name), sortOrder: i + 1 })));
        console.log("Kategoriler eklendi.");
    }

    // Kategori tanıtım yazısı boşsa doldur
    for (const [slug, description] of Object.entries(content.categoryDescriptions)) {
        await Category.update({ description }, { where: { slug, description: null } });
    }
}

async function seedCatalog() {
    // Ürün ve marka tabloları tamamen boşsa örnek katalog eklenir
    if (await Brand.count() > 0 || await Product.count() > 0) return;

    await db.transaction(async (t) => {
        const brands = await Brand.bulkCreate(
            content.brands.map(b => ({ ...b, slug: slugField(b.name) })),
            { transaction: t }
        );
        const brandId = Object.fromEntries(brands.map(b => [b.name, b.id]));
        const categoryId = Object.fromEntries((await Category.findAll({ transaction: t })).map(c => [c.slug, c.id]));

        for (const p of content.products) {
            const slug = slugField(`${p.brand} ${p.name}`);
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
                manufacturerUrl: content.brands.find(b => b.name === p.brand).website,
                mainImage: images[0] || null,
                categoryId: categoryId[p.category],
                brandId: brandId[p.brand]
            }, { transaction: t });

            const specs = [...p.specs, ["Renk", p.finish]];
            await ProductSpec.bulkCreate(
                specs.map(([name, value], i) => ({ name, value, sortOrder: i, productId: product.id })),
                { transaction: t }
            );

            // 2., 3. ... fotoğraflar ürün galerisine eklenir
            if (images.length > 1) {
                await ProductImage.bulkCreate(
                    images.slice(1).map((imgPath, i) => ({ path: imgPath, sortOrder: i, productId: product.id })),
                    { transaction: t }
                );
            }
        }
    });
    console.log(`Örnek katalog eklendi: ${content.brands.length} marka, ${content.products.length} ürün.`);
}

async function seedNews() {
    if (await News.count() > 0) return;
    const admin = await User.findOne({ include: { model: Role, where: { name: ROLES.ADMIN } } });
    const now = Date.now();
    // Haberler farklı tarihlerde eklenmiş gibi görünsün diye birer gün arayla tarihlenir
    await News.bulkCreate(content.news.map((n, i) => ({
        ...n,
        slug: slugField(n.title),
        isActive: true,
        userId: admin ? admin.id : null,
        createdAt: new Date(now - (content.news.length - i) * 24 * 60 * 60 * 1000),
        updatedAt: new Date(now - (content.news.length - i) * 24 * 60 * 60 * 1000)
    })));
    console.log(`${content.news.length} haber eklendi.`);
}

async function seedGallery() {
    if (await GalleryAlbum.count() > 0) return;
    // Her kategori için o kategorideki ürün fotoğraflarından bir albüm oluşturulur
    const categories = await Category.findAll({
        include: { model: Product, include: [{ model: Brand }, { model: ProductImage, as: "images" }] },
        order: [["sortOrder", "ASC"]]
    });
    for (const c of categories) {
        const photos = [];
        c.products.forEach(p => {
            if (p.mainImage) photos.push({ path: p.mainImage, caption: `${p.brand.name} ${p.name}` });
            p.images.forEach(img => photos.push({ path: img.path, caption: `${p.brand.name} ${p.name}` }));
        });
        if (photos.length === 0) continue;
        const album = await GalleryAlbum.create({
            title: `${c.name} Fotoğrafları`,
            slug: slugField(`${c.name} fotograflari`),
            description: `${c.name} kategorisindeki enstrümanların üretici fotoğrafları.`,
            coverImage: photos[0].path,
            isActive: true
        });
        await GalleryImage.bulkCreate(photos.map((ph, i) => ({ ...ph, sortOrder: i, albumId: album.id })));
    }
    console.log("Galeri albümleri eklendi.");
}

async function populate() {
    await seedUsersAndCategories();
    // .env içinde SEED_DEMO_CONTENT=false yapılırsa örnek içerik eklenmez
    if (process.env.SEED_DEMO_CONTENT === "false") return;
    await seedCatalog();
    await seedNews();
    await seedGallery();
}

module.exports = populate;
