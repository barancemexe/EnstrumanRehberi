// Türk çalgıları: kanun, cümbüş, lavta, kemençe, ney, zurna, bendir, Türk davulu - Aralık 2026
//
// models/data/turk-calgilari.json: Sala Müzik'in (İstanbul) Türkçe ürün sayfalarındaki "Teknik Özellikler"
// ve ölçü bilgilerinden derlenmiş 38 ürün. Tanıtım metinleri KOPYALANMAZ; özet, açıklama ve artı/eksiler
// aşağıda özelliklerden ve çalgının genel yapısından üretilir.
// Fiyatlar USD satış fiyatının 1 USD = 51,2 TL (11 Aralık 2026 kuru) ile çevrilmiş halidir.
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data", "turk-calgilari.json");
const USD_TRY = 51.2;

const extraCategories = {
    "Telli Çalgılar": [
        { name: "Kanun", icon: "bi-music-note-list", description: "Kanun, yamuk biçimli düz bir kutunun üzerine gerilmiş üçlü tel gruplarından oluşan, kucakta yatay tutularak işaret parmaklarına takılan yüksüklerle (mızrap) çalınan telli bir çalgıdır.\nTel gruplarının altındaki küçük mandallar sayesinde koma seviyesinde ses değişimi yapılabilir; bu da makam müziği için kanunu vazgeçilmez kılar. Türk kanunları La-La' dizisine, Arap kanunları Re-Re' dizisine akort edilir ve mandal sayısı da farklıdır." },
        { name: "Cümbüş", icon: "bi-record-circle", description: "Cümbüş, 1930'da Zeynel Abidin Cümbüş'ün geliştirdiği; alüminyum tekneli, deri kapaklı ve perdesiz saplı telli bir çalgıdır. Banjoyu andıran metalik ve yüksek bir sesi vardır.\nSapı tekneden sökülebildiği için aynı gövde ud, saz (sazbüş), mandolin ya da gitar gibi akort edilebilir. Ud akortlu cümbüş fasıl ve oyun havalarında çok kullanılır." },
        { name: "Lavta", icon: "bi-music-note", description: "Lavta, udun küçük ve perdeli akrabası olan, armut biçimli dilimli tekneli bir Türk telli çalgısıdır. Sapına bağlanmış perdeler sayesinde temiz ve parlak bir ses verir.\n19. yüzyılda İstanbul'da fasıl topluluklarında yaygın olarak çalınmıştır; bugün hem Türk hem Yunan müziğinde kullanılır." }
    ],
    "Yaylı Çalgılar": [
        { name: "Kemençe", icon: "bi-music-note", description: "Kemençe, dizin üzerinde dik tutularak yayla çalınan küçük telli çalgıların ortak adıdır. Karadeniz kemençesi dar ve uzun teknesiyle Karadeniz halk müziğinin simgesidir; genellikle aynı anda iki tele birden basılarak çalınır.\nKabak kemane ise su kabağından yapılan yuvarlak teknesi ve gövdesinin altındaki ayağıyla Anadolu'nun pek çok yöresinde kullanılan yaylı halk çalgısıdır." }
    ],
    "Üflemeli Çalgılar": [
        { name: "Ney", icon: "bi-wind", description: "Ney, kamıştan yapılan, ucundan üflenerek çalınan ve tasavvuf ile klasik Türk müziğinin simgesi olmuş bir nefesli çalgıdır. Önde altı, arkada bir olmak üzere yedi deliği vardır; ağızlık kısmına başpare denir.\nNeyler boylarına göre adlandırılır: Süpürde (Re), Yıldız (Do), Kız (Si), Mansur (La) gibi. Uzun neyler daha pes, kısa neyler daha tiz ses verir." },
        { name: "Zurna", icon: "bi-megaphone", description: "Zurna, çift kamışla çalınan, tiz ve çok güçlü sesli bir halk nefesli çalgısıdır. Genellikle erik, kayısı gibi sert ağaçlardan tek parça olarak yapılır ve davulla birlikte düğün ve şenliklerin vazgeçilmez ikilisini oluşturur.\nUsta zurnacılar sesi kesmeden çalmak için döngüsel nefes tekniğini kullanır. Sipsi ise Ege yöresinin tek kamışlı küçük nefesli çalgısıdır." }
    ],
    "Vurmalı Çalgılar": [
        { name: "Bendir", icon: "bi-circle", description: "Bendir, ahşap bir kasnağa gerilmiş deriden oluşan, el ile çalınan büyük çerçeve davuludur. Tasavvuf müziğinde ve halk müziğinde ritmi tutmak için kullanılır.\nAkortlu modellerde iç akort sistemiyle deri gerginliği ayarlanabilir; sentetik deriler hava ve nemden etkilenmez. Zilli bendirlerde kasnağa takılmış ziller ek bir parlaklık katar." },
        { name: "Türk Davulu", icon: "bi-record2", description: "Türk davulu, iki yüzüne deri gerilmiş, omuza asılarak çalınan büyük silindirik bir davuldur. Kalın tokmakla pes 'düm', ince çomakla tiz 'tek' sesi çıkarılır.\nZurnayla birlikte düğün ve şenliklerin temel ikilisidir. Kudüm ise bakır gövdeli, deve derisi kaplı küçük çift davuldur ve klasik Türk müziği ile Mevlevi müziğinde usulü tutar." }
    ]
};

const brands = [
    { name: "Mustafa Sağlam", country: "Türkiye", website: null, description: "Ankara'daki atölyesinde Türk, Arap ve Ermeni kanunları yapan kanun ustası. Kanunları ceviz, çınar ve ladin gibi ağaçlarla, abanoz burgular ve alpaka mandallarla elde üretilir; Sala Müzik aracılığıyla satılır." },
    { name: "Miras", country: "Türkiye", website: "https://salamuzik.com", description: "Sala Müzik'in İstanbul'daki Miras atölyesinde üretilen özel seri ud, lavta ve kanunları. Ceviz, dut, Kanada sediri ve abanoz gibi seçme ağaçlarla az sayıda üretilir." },
    { name: "Ali Rıza Acar", country: "Türkiye", website: null, description: "Erik ağacından profesyonel zurnalar yapan Türk zurna ustası; zurnaları lüle ve kamışıyla birlikte La akortlu olarak sunulur." },
    { name: "Emin Percussion", country: "Türkiye", website: null, description: "Darbuka, bendir, def ve Türk davulu gibi vurmalı çalgılar üreten Türk perküsyon markası." }
];

function loadRows() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const cap = (s) => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const spec = (r, key) => (r.specs.find(([k]) => k === key) || [])[1] || "";

// Seviye: fiyata göre. Ney, sipsi gibi ucuz çalgılar da başlangıç sayılır.
const levelOf = (price) => price < 10000 ? "Başlangıç" : price < 40000 ? "Orta" : "Profesyonel";

// Çalgı türüne göre genel artı/eksiler (çalgının yapısından gelen bilgiler)
const TYPE_PROS_CONS = [
    [/kanun/, ["Mandallar sayesinde koma seslerini çalabilme", "Geniş ses aralığı, hem melodi hem eşlik"], ["Akort etmesi uzun sürer", "Büyük ve ağır, taşıması zor"]],
    [/cümbüş/, ["Metal gövde ve deri kapak sayesinde yüksek ve delici ses", "Sökülebilir sap"], ["Udun yumuşak tınısına göre sert, metalik ses"]],
    [/lavta/, ["Perdeli sap sayesinde ud'a göre daha kolay temiz ses", "Hafif ve küçük gövde"], ["Perdeler nedeniyle koma sesleri sınırlı"]],
    [/karadeniz/, ["Küçük ve hafif, kolay taşınır", "Karadeniz ezgilerinin karakteristik sesi"], ["Perdesiz ve yaylı olduğu için temiz ses çıkarmak pratik ister"]],
    [/kabak kemane/, ["El yapımı su kabağı tekne, sıcak ve otantik ses"], ["Her kabak farklı olduğu için ses ve boyut çalgıdan çalgıya değişir"]],
    [/ney/, ["Hafif, sessiz ortamda çalışmaya uygun", "Uygun fiyatlı modelleri var"], ["İlk sesi çıkarmak bile haftalar sürebilir", "Her ney tek bir akortta çalar; farklı akort için başka boy gerekir"]],
    [/zurna/, ["Açık havada çok uzaklara ulaşan güçlü ses"], ["Kapalı ortamda çok yüksek", "Kamış ayarı ve döngüsel nefes pratik ister"]],
    [/sipsi/, ["Küçük ve uygun fiyatlı", "Plastik gövde dayanıklı ve bakım istemez"], ["Ses aralığı dar"]],
    [/bendir/, ["Elle çalınır, öğrenmesi kolay ritim çalgısı", "Derin ve tok bas ses"], ["Geniş çaplı modeller uzun süre tutmayı yorucu yapabilir"]],
    [/davul/, ["Açık havada güçlü ve tok ses", "Zurna ile geleneksel düğün ikilisi"], ["Büyük ve ağır", "Kapalı ortamda çok yüksek"]],
    [/kudüm/, ["Bakır gövde ve deve derisi ile klasik kudüm sesi", "Usul tutmak için ideal"], ["Deri nem ve sıcaklıktan etkilenir"]]
];

function prosCons(r) {
    const type = spec(r, "Çalgı Türü").toLocaleLowerCase("tr");
    const match = TYPE_PROS_CONS.find(([re]) => re.test(type));
    const pros = match ? [...match[1]] : [];
    const cons = match ? [...match[2]] : [];
    if (/elektro|manyetik/i.test(spec(r, "Elektronik") + type)) {
        pros.push("Amfiye veya ses sistemine doğrudan bağlanabilir");
        cons.push("Sahnede çalmak için amfi ve kablo gerekir");
    }
    if (/akortlu|akort sistemi|akort anahtarı/i.test(spec(r, "Akort"))) pros.push("Akort edilebilir deri, sesi ayarlama imkânı");
    if (/sentetik/i.test(spec(r, "Deri") + spec(r, "Deriler"))) pros.push("Sentetik deri hava ve nemden etkilenmez");
    return { pros: pros.join("\n"), cons: cons.join("\n") };
}

// categoryNames: { slug: { name, group } } - dummy-data.js veri tabanından verir
function buildProducts(categoryNames) {
    return loadRows().map(r => {
        const cat = categoryNames[r.category] || { name: r.category, group: "" };
        const level = levelOf(r.price);
        const type = spec(r, "Çalgı Türü");
        const key = r.specs.filter(([k, v]) => k !== "Çalgı Türü" && v.length <= 40).slice(0, 3)
            .map(([k, v]) => `${k.toLocaleLowerCase("tr")}: ${v.toLocaleLowerCase("tr")}`);
        const summary = `${r.brand} ${r.name}: ${type.toLocaleLowerCase("tr")}.` + (key.length ? ` ${cap(key.join(", "))}.` : "");
        const description =
            `<p>${esc(r.brand)} ${esc(r.name)}, ${esc(cat.group)} grubundaki <strong>${esc(cat.name)}</strong> kategorisinde yer alan bir <strong>${esc(type.toLocaleLowerCase("tr"))}</strong> modelidir. ` +
            `Fiyatına göre ${level.toLocaleLowerCase("tr")} seviyedeki müzisyenler için uygundur.</p>` +
            `<p class="text-muted small">Teknik özellikler ve fotoğraflar Aralık 2026'da Sala Müzik'in ürün sayfasından alınmıştır. ` +
            `Fiyat, mağazanın ${r.usd} USD satış fiyatının 1 USD = ${String(USD_TRY).replace(".", ",")} TL kuruyla çevrilmiş yaklaşık karşılığıdır; güncel fiyat için mağaza sayfasına bakınız.</p>`;
        return {
            category: r.category,
            brand: r.brand,
            name: r.name,
            level,
            minPrice: r.price,
            maxPrice: r.listPrice || r.price,
            finish: null,
            summary: summary.slice(0, 500),
            description,
            ...prosCons(r),
            specs: r.specs,
            storeUrl: r.url,
            isFeatured: /MK-404|HNP-404/.test(r.name)
        };
    });
}

module.exports = { extraCategories, brands, buildProducts, loadRows };
