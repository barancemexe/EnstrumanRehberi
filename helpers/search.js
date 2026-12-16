// Ürün araması için yardımcılar (controller/site/product.js kullanır).
//
// Çözülen sorunlar:
//  1) Türkçe karakter: "kayit" -> "Kayıt Cihazı", "mizika" -> "Mızıka" bulunur.
//     Kullanıcının yazdığı kelime fold() ile sadeleştirilir; veri tabanındaki alan da SQL tarafında
//     LOWER + 'ı'->'i' + aksan duyarsız collation (utf8mb4_0900_ai_ci) ile aynı şekilde karşılaştırılır.
//  2) Çoğul ekleri: "gitarlar" -> "gitar", "pedalları" -> "pedal" (stem()).
//  3) Eşanlamlılar: "davul" yazınca hem "Davul Derisi" hem "Bateri" kategorisi gelir (kelimenin yerine
//     geçmez, ona EK seçenek olur).
//  4) Model kodu: "sm-58", "lespaul" gibi boşluk/tire farkı olan yazımlar son aşamada bulunur.
const { Op } = require("sequelize");
const db = require("../data/db");

// Anahtar ve değerler fold() edilmiş (sade) yazılır
const SYNONYMS = {
    kajon: ["cajon"], kahon: ["cajon"],
    davul: ["bateri"], bateri: ["davul"], drum: ["bateri", "davul"],
    synth: ["synthesizer"], sentezleyici: ["synthesizer"],
    amplifikator: ["amfi"], amp: ["amfi"], amfi: ["amp"],
    pedal: ["efekt"], efekt: ["pedal"],
    kapodastro: ["kapo"], tuner: ["akort"], akort: ["tuner"],
    akordiyon: ["akordeon"], armonika: ["mizika"], harmonika: ["mizika"],
    celo: ["cello"], viyolonsel: ["cello"], violin: ["keman"],
    guitar: ["gitar"], bass: ["bas"], snare: ["trampet"], cymbal: ["zil"],
    headphone: ["kulaklik"], mic: ["mikrofon"], mikrafon: ["mikrofon"],
    saksofon: ["saksafon"], sax: ["saksafon"], klarinet: ["klarnet"], ukelele: ["ukulele"],
    piyano: ["piano"], piano: ["piyano"], org: ["klavye"],
    manyetik: ["manyetig"], pickup: ["manyetig"],
    hoparlor: ["monitor"], sehpa: ["stand"], kilif: ["canta"], canta: ["kilif"]
};

// "Mızıka ÇELLO" -> "mizika cello"
function fold(text) {
    return String(text).toLocaleLowerCase("tr")
        .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
        .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
        .replace(/[âà]/g, "a").replace(/[îì]/g, "i").replace(/[ûù]/g, "u");
}

// Çoğul eklerini atar: "gitarlar" -> "gitar", "zilleri" -> "zil". Kısa kelimelere dokunmaz.
function stem(word) {
    if (word.length < 5) return word;
    const m = word.match(/^(.{3,}?)(larin|lerin|lari|leri|lar|ler)$/);
    return m ? m[1] : word;
}

// LIKE içinde % ve _ joker karakterdir; kullanıcı yazarsa düz karakter olarak aransın
const escapeLike = (w) => w.replace(/[\\%_]/g, "\\$&");

// Veri tabanı alanının sadeleştirilmiş hali (SQL tarafındaki fold)
//   LOWER: Türkçe collation'da 'I' -> 'ı' olur, ardından 'ı' -> 'i'
//   utf8mb4_0900_ai_ci: aksan duyarsız karşılaştırma (ş=s, ç=c, ü=u, ö=o, ğ=g)
const FIELDS = {
    name: "`product`.`name`",
    brand: "`brand`.`name`",
    category: "`category`.`name`",
    group: "`category->parent`.`name`",   // üst grup: "Yaylı Çalgılar", "Aksesuar ve Parçalar"
    summary: "`product`.`summary`"
};

// Aramada kullanılan JOIN'ler: ürünün kategorisi, kategorinin üst grubu ve markası.
// (Kategori grup adı ayrı bir JOIN ile gelir: products -> categories -> categories(parent))
function searchIncludes({ categoryAttributes = [], brandAttributes = [], brandWhere } = {}) {
    const { Category, Brand } = require("../models/associations");
    return [
        { model: Category, attributes: categoryAttributes, include: [{ model: Category, as: "parent", attributes: [] }] },
        { model: Brand, where: brandWhere, attributes: brandAttributes }
    ];
}
const folded = (column) => `REPLACE(LOWER(${column}), 'ı', 'i') COLLATE utf8mb4_0900_ai_ci`;

// Alanda kelime BAŞI eşleşmesi: "tel" -> "Gitar Teli" evet, "Castelli" hayır
function wordStart(field, word) {
    const expr = db.literal(folded(FIELDS[field]));
    const w = escapeLike(word);
    return {
        [Op.or]: [`${w}%`, `% ${w}%`, `%-${w}%`].map(pattern => db.where(expr, Op.like, pattern))
    };
}

// Arama metnini kelimelere ayırır: her kelime = [kendisi, eşanlamlıları...]
function parseWords(q) {
    return fold(q).split(/\s+/).filter(Boolean).slice(0, 5).map(word => {
        const base = stem(word);
        return [...new Set([base, ...(SYNONYMS[word] || []), ...(SYNONYMS[base] || [])])];
    });
}

// Arama aşamaları: controller sırayla dener, sonuç bulunan ilk aşamayı kullanır.
//   1. ad, marka, kategori (isabetli sonuçlar)
//   2. + kısa açıklama ("88 tuş" gibi aramalar için)
//   3. boşluk/tire/nokta yok sayılarak marka + model ("sm-58", "lespaul", "td07kv")
function buildStages(q) {
    const words = parseWords(q);
    const inFields = (fields) => words.map(alternatives => ({
        [Op.or]: alternatives.flatMap(w => fields.map(f => wordStart(f, w)))
    }));

    const stages = [
        inFields(["name", "brand", "category", "group"]),
        inFields(["name", "brand", "category", "group", "summary"])
    ];

    const compact = fold(q).replace(/[^a-z0-9]/g, "");
    if (compact.length >= 3 && words.length <= 2) { // model kodu araması kısa sorgular içindir
        const joined = `REPLACE(REPLACE(REPLACE(REPLACE(LOWER(CONCAT(${FIELDS.brand}, ${FIELDS.name})), 'ı', 'i'), ' ', ''), '-', ''), '.', '') COLLATE utf8mb4_0900_ai_ci`;
        stages.push([db.where(db.literal(joined), Op.like, `%${escapeLike(compact)}%`)]);
    }
    return stages;
}

// Alaka sıralaması: ürün adı aranan ilk kelimeyle başlayanlar önce, sonra marka eşleşenler
function relevanceOrder(q) {
    const first = parseWords(q)[0];
    if (!first) return [];
    const p = db.escape(`${escapeLike(first[0])}%`);
    return [[db.literal(`CASE WHEN ${folded(FIELDS.name)} LIKE ${p} THEN 0 WHEN ${folded(FIELDS.brand)} LIKE ${p} THEN 1 ELSE 2 END`), "ASC"]];
}

// Canlı arama önerileri (arama kutusuna her harf yazıldığında çağrılır: GET /api/arama-onerileri?q=)
// Kullanıcı ürünün tam adını bilmek zorunda kalmasın diye ilk harften itibaren eşleşen
// kategorileri, markaları ve ürünleri döndürür. Büyük/küçük harf ve Türkçe karakter fark etmez.
async function suggest(q, { productLimit = 6, categoryLimit = 4, brandLimit = 3 } = {}) {
    const { Product, Category, Brand } = require("../models/associations");
    const words = parseWords(q);
    if (!words.length) return { products: [], categories: [], brands: [] };

    // Kategori ve markada: her kelime adın bir kelimesinin başıyla eşleşmeli ("yay" -> "Yaylı Çalgılar")
    const allWordsIn = (field) => words.map(alts => ({ [Op.or]: alts.map(w => wordStart(field, w)) }));

    const [categories, brands] = await Promise.all([
        Category.findAll({
            where: { [Op.and]: allWordsIn("category") },
            include: [{ model: Category, as: "parent", attributes: ["name"] }],
            attributes: ["name", "slug", "parentId"],
            order: [["parentId", "ASC"], ["name", "ASC"]],   // önce ana gruplar
            limit: categoryLimit
        }),
        Brand.findAll({ where: { [Op.and]: allWordsIn("brand") }, attributes: ["name", "slug"], order: [["name", "ASC"]], limit: brandLimit })
    ]);

    // Ürünler: liste sayfasındaki aşamaların aynısı, sonuç bulunan ilk aşama
    let products = [];
    for (const stage of buildStages(q)) {
        products = await Product.findAll({
            where: { isActive: true, [Op.and]: stage },
            include: searchIncludes({ categoryAttributes: ["name"], brandAttributes: ["name"] }),
            attributes: ["name", "slug", "mainImage", "minPrice", "maxPrice"],
            order: [...relevanceOrder(q), ["isFeatured", "DESC"], ["viewCount", "DESC"]],
            limit: productLimit,
            subQuery: false
        });
        if (products.length) break;
    }
    return { products, categories, brands };
}

module.exports = { fold, stem, buildStages, relevanceOrder, searchIncludes, suggest };
