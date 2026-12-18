// Bağlama (saz) ailesi - Aralık 2026
//
// models/data/baglama-products.json: Sala Müzik'in (İstanbul) Türkçe mağaza sayfalarındaki yapılandırılmış
// veriden alınan ürünler: ad, marka, fiyat (USD), "Teknik Özellikler" listesi, fotoğraflar.
// Mağazanın tanıtım metinleri KOPYALANMAZ: özet, açıklama, artı ve eksiler aşağıda özelliklerden üretilir.
// Fiyatlar USD satış fiyatının 1 USD = 51,2 TL (11 Aralık 2026 serbest piyasa kuru) ile çevrilmiş halidir.
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data", "baglama-products.json");
const USD_TRY = 51.2;

// "Telli Çalgılar" grubuna eklenen alt kategoriler
const extraCategories = {
    "Telli Çalgılar": [
        {
            name: "Bağlama",
            icon: "bi-music-note",
            description: "Bağlama (saz), armut biçimli oyma ya da dilimli teknesi, uzun sapı ve sapa bağlanmış perdeleriyle Türk halk müziğinin temel çalgısıdır. Tezene (mızrap) ile ya da parmakla (şelpe) çalınır; teller genellikle üç gruba ayrılır.\nSap boyuna göre kısa sap, uzun sap ve divan sazı; küçükten büyüğe cura, bağlama, divan olarak ailelere ayrılır. Kısa sap bağlama en çok bağlama düzeninde (alt teller Re, orta Sol, üst La), uzun sap ise bozuk (kara) düzende de (alt La, orta Re, üst Sol) çalınır. Sazbüş ve kopuz da bu ailenin akrabalarıdır."
        },
        {
            name: "Elektro Bağlama",
            icon: "bi-lightning-charge",
            description: "Elektro bağlama, manyetik (pickup) ile sesi amfiye ya da ses sistemine aktaran bağlamadır. Masif ya da yassı gövdeli modeller sahnede geri besleme (feedback) yapmadan yüksek sesle çalınabilir.\nBazı modellerde ekolayzer, dahili efekt (Leslie, octaver) ve hazır ritimler bulunur. Elektro-akustik bağlamalar ise normal akustik teknenin içine manyetik eklenmiş modellerdir; onlar Bağlama kategorisinde listelenir."
        }
    ]
};

const brands = [
    {
        name: "Sala Müzik",
        country: "Türkiye",
        website: "https://salamuzik.com",
        description: "2009'da müzisyen Veysel Sala'nın İstanbul Üsküdar'da kurduğu çalgı firması. Türk, Arap ve Fars çalgılarını İstanbul'daki usta yapımcı atölyeleriyle doğrudan çalışarak seçer, kontrol eder ve 100'den fazla ülkeye gönderir. Kısa sap, uzun sap, divan, cura ve elektro bağlama modelleri sunar; İstanbul ve Hollywood (Los Angeles) mağazaları vardır."
    },
    {
        name: "Dest",
        country: "Türkiye",
        website: "https://salamuzik.com",
        description: "Uygun fiyatlı akustik, elektro ve yassı gövdeli bağlama modelleri sunan Türk saz markası. Ürünleri Sala Müzik üzerinden satılır; ritimli, ekolayzerli ve solak modelleri vardır."
    },
    {
        name: "Cümbüş",
        country: "Türkiye",
        website: null,
        description: "1900'lerin başında Zeynel Abidin Cümbüş'ün kurduğu İstanbul firması (Zeynel Abidin Cümbüş Müzik Aletleri). Kurucunun 1930'da geliştirdiği, alüminyum gövdeli ve deri kapaklı cümbüş çalgısıyla tanınır. Bugün sazbüş (cümbüş gövdeli bağlama), darbuka, ud ve perküsyon çalgıları üretir."
    }
];

function loadRows() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const cap = (s) => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const spec = (r, key) => (r.specs.find(([k]) => k === key) || [])[1] || "";

// Seviye: fiyata göre (20.000 TL altı başlangıç, 50.000 TL altı orta, üstü profesyonel)
const levelOf = (price) => price < 20000 ? "Başlangıç" : price < 50000 ? "Orta" : "Profesyonel";

// Çalgı türüne göre genel artı/eksiler (çalgının yapısından gelen, her modelde geçerli bilgiler)
function prosCons(r) {
    const type = spec(r, "Çalgı Türü").toLocaleLowerCase("tr");
    const pros = [], cons = [];
    if (type.includes("kısa sap")) {
        pros.push("Kısa tel boyu sayesinde perdeler arası mesafe az, öğrenmesi kolay");
        cons.push("Uzun sapa göre pes bölgede daha az perde var");
    } else if (type.includes("uzun sap")) {
        pros.push("Uzun tel boyu ile dolgun ve tınılı ses");
        pros.push("Kara düzen ve geleneksel repertuvar için uygun");
        cons.push("Perdeler arası mesafe geniş, yeni başlayan için zorlayıcı olabilir");
    } else if (type.includes("divan")) {
        pros.push("Ailenin en büyük üyesi, derin ve pes ses");
        cons.push("Çok uzun sap, büyük el açıklığı gerektirir");
    } else if (type.includes("cura")) {
        pros.push("Küçük ve hafif, tiz ve parlak ses");
        cons.push("Kısa tel boyu nedeniyle ses aralığı sınırlı");
    } else if (type.includes("kopuz")) {
        pros.push("Türk müziğinin en eski telli çalgılarından birinin modern yorumu");
        cons.push("Repertuvarı ve eğitim kaynağı bağlamaya göre az");
    } else if (type.includes("sazbüş")) {
        pros.push("Metal gövde ve deri kapak sayesinde yüksek ve delici ses");
        cons.push("Klasik ahşap bağlamadan farklı, daha sert bir tını");
    }
    const elec = spec(r, "Elektronik");
    if (elec) {
        pros.push("Amfiye veya ses sistemine doğrudan bağlanabilir");
        cons.push("Sahnede çalmak için amfi ve kablo gerekir");
    }
    if (spec(r, "Ekolayzer")) pros.push("Dahili ekolayzer ile sesi ayarlama imkânı");
    if (spec(r, "Dahili Efekt")) pros.push(`Dahili efekt: ${spec(r, "Dahili Efekt")}`);
    if (spec(r, "Burgular") === "Mekanik") pros.push("Mekanik burgular akortu daha uzun süre tutar");
    else if (spec(r, "Burgular")) cons.push("Ahşap burgular zamanla akort kaçırabilir, bakım ister");
    return { pros: pros.join("\n"), cons: cons.join("\n") };
}

// categoryNames: { slug: { name, group } } - dummy-data.js veri tabanından verir
function buildProducts(categoryNames) {
    return loadRows().map(r => {
        const cat = categoryNames[r.category] || { name: r.category, group: "Telli Çalgılar" };
        const level = levelOf(r.price);
        const type = spec(r, "Çalgı Türü");
        const materials = ["Tekne", "Göğüs (Kapak)", "Sap"].map(k => spec(r, k) ? `${k.replace(" (Kapak)", "").toLocaleLowerCase("tr")}: ${spec(r, k).toLocaleLowerCase("tr")}` : null).filter(Boolean);
        const sizes = [["Tekne Boyu", "tekne"], ["Tel Boyu (eşikten üst eşiğe)", "tel boyu"], ["Perde Sayısı", "perde"]]
            .filter(([k]) => spec(r, k)).map(([k, label]) => `${label} ${spec(r, k)}`);
        const summary = `${r.brand} ${r.code}: ${type.toLocaleLowerCase("tr")}.` +
            (materials.length ? ` ${cap(materials.join(", "))}.` : "") +
            (sizes.length ? ` Ölçüler: ${sizes.join(", ")}.` : "");
        const description =
            `<p>${esc(r.brand)} ${esc(r.name)}, ${esc(cat.group)} grubundaki <strong>${esc(cat.name)}</strong> kategorisinde yer alan bir <strong>${esc(type.toLocaleLowerCase("tr"))}</strong> modelidir. ` +
            `Fiyatına göre ${level.toLocaleLowerCase("tr")} seviyedeki müzisyenler için uygundur.</p>` +
            (materials.length ? `<p>Malzeme: ${esc(materials.join(", "))}. ` + (sizes.length ? `Ölçüler: ${esc(sizes.join(", "))}.` : "") + `</p>` : "") +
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
            isFeatured: r.code === "ASB-302" || r.code === "OSL-201"
        };
    });
}

module.exports = { extraCategories, brands, buildProducts, loadRows };
