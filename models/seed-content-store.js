// Mağaza verileri (doremusic / do-re.com.tr) - Aralık 2026
//
// models/data/store-products.json dosyasındaki ürünler, mağazanın ürün sayfalarındaki yapılandırılmış
// veriden (ad, marka, satış ve liste fiyatı, teknik özellikler, görsel) alınmıştır.
// Mağazanın tanıtım metinleri KOPYALANMAZ: ürün özeti ve açıklaması aşağıda teknik özelliklerden üretilir.
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "data", "store-products.json");
const FETCHED_AT = "Aralık 2026";

// Var olan ana gruplara eklenecek yeni alt kategoriler
const extraCategories = {
    "Telli Çalgılar": [
        { name: "Ud", icon: "bi-music-note", description: "Ud, armut biçimli derin gövdesi ve perdesiz sapıyla Türk ve Arap müziğinin temel telli çalgısıdır. Genellikle 11 tellidir (5 çift + 1 tek bas tel) ve mızrapla çalınır.\nPerdesiz sap sayesinde makam müziğindeki koma seslerini rahatça çalmaya imkân verir. Elektro-akustik modeller sahnede amfiye bağlanabilir." }
    ],
    "Yaylı Çalgılar": [
        { name: "Kontrbas", icon: "bi-music-note", description: "Kontrbas, yaylı çalgılar ailesinin en büyük ve en pes sesli üyesidir. Ayakta veya yüksek bir taburede oturarak çalınır.\nOrkestrada bas partisini taşır; cazda ise genellikle parmakla (pizzicato) çalınarak ritim ve armoninin temelini oluşturur. 3/4 boyut yetişkinler için en yaygın boyuttur." }
    ],
    "Tuşlu Çalgılar": [
        { name: "Akustik Piyano", icon: "bi-music-note-list", description: "Akustik piyanolarda tuşa basılınca keçe kaplı bir çekiç gerçek bir teli vurur ve ses tahta gövdeden yayılır. Duvar (dik) ve kuyruklu olmak üzere iki ana türü vardır.\nDuvar piyanoları evler ve okullar için daha az yer kaplar; kuyruklu piyanolar daha güçlü ve zengin bir ses verir. Silent sistemli modeller kulaklıkla sessiz çalışmaya da imkân tanır." }
    ],
    "Vurmalı Çalgılar": [
        { name: "Darbuka", icon: "bi-record-circle", description: "Darbuka, kadeh biçimli gövdesiyle Türk, Arap ve Balkan müziğinin vazgeçilmez el davuludur. Kucakta yatay tutularak parmaklarla çalınır.\nOrtasına vurulunca pes \"düm\", kenarına vurulunca tiz \"tek\" sesi çıkar. Gövdesi bakır, alüminyum veya seramik; derisi sentetik ya da doğal olabilir." }
    ],
    "Üflemeli Çalgılar": [
        { name: "Trombon", icon: "bi-megaphone", description: "Trombon, ses perdesi pistonla değil kayan bir sürgü (sürgülü boru) ile değiştirilen bakır üflemeli çalgıdır. Trompetten daha pes ve dolgun bir sesi vardır.\nCaz, bando ve senfoni orkestralarında kullanılır. En yaygın türü Si bemol (Bb) akortlu tenor trombondur." }
    ]
};

// Bilinen markaların ülke, web sitesi ve kısa tanıtımı (bilinmeyen markalar genel açıklamayla eklenir)
const KNOWN_BRANDS = {
    "Donner": ["Çin", "https://www.donnermusic.com", "Uygun fiyatlı dijital piyano, gitar, pedal ve elektronik davullarıyla tanınan müzik ekipmanı markası."],
    "Kurzweil": ["ABD", "https://kurzweil.com", "Ray Kurzweil'in kurduğu, gerçekçi piyano sesleri ve dijital piyanolarıyla tanınan marka."],
    "Godin": ["Kanada", "https://www.godinguitars.com", "Kanada'da gitar, bas ve MultiOud gibi elektro-akustik ud üreten, el işçiliğiyle tanınan marka."],
    "Blackstar": ["Birleşik Krallık", "https://www.blackstaramps.com", "Eski Marshall mühendislerinin kurduğu, lambalı ve modelleme amfileriyle tanınan İngiliz marka."],
    "Carlsbro": ["Birleşik Krallık", "https://www.carlsbro.com", "1959'dan beri amfi ve elektronik davul üreten İngiliz marka."],
    "Aguilar": ["ABD", "https://aguilaramp.com", "New York'ta bas gitar amfileri, kabinleri ve bas efekt pedalları üreten marka."],
    "Mackie": ["ABD", "https://mackie.com", "Analog/dijital mikserleri, aktif hoparlörleri ve stüdyo monitörleriyle tanınan Amerikan ses markası."],
    "Austrian Audio": ["Avusturya", "https://austrian.audio", "Eski AKG mühendislerinin Viyana'da kurduğu, profesyonel kulaklık ve mikrofon markası."],
    "Adam Audio": ["Almanya", "https://www.adam-audio.com", "Berlin'de şerit (ribbon) tweeter'lı stüdyo monitörleri üreten marka."],
    "sE Electronics": ["ABD / Çin", "https://seelectronics.com", "Uygun fiyatlı stüdyo kondenser ve dinamik mikrofonlarıyla tanınan marka."],
    "Nektar": ["ABD", "https://nektartech.com", "DAW yazılımlarıyla derin entegrasyonlu MIDI klavyeler üreten marka."],
    "Xvive": ["Çin", "https://www.xviveaudio.com", "Kablosuz gitar ve mikrofon sistemleri üreten ses ekipmanı markası."],
    "Fenix": ["Türkiye", null, "Stant, kulaklık, kablo ve mikrofon gibi uygun fiyatlı müzik aksesuarları sunan marka."],
    "Hora": ["Romanya", "https://www.hora.ro", "1951'den beri Romanya'da keman, viyola, çello ve gitar üreten yaylı çalgı atölyesi."],
    "Amati": ["Çekya", "https://www.amati.cz", "Çekya'da nefesli çalgılar (klarnet, saksafon, bakır üflemeliler) üreten köklü marka."],
    "Suzuki": ["Japonya", "https://www.suzuki-music.co.jp", "Mızıka, melodika ve flütleriyle tanınan Japon çalgı üreticisi."],
    "Thomastik-Infeld": ["Avusturya", "https://www.thomastik-infeld.com", "1919'dan beri Viyana'da yaylı ve gitar telleri üreten marka."],
    "Sequential": ["ABD", "https://www.sequential.com", "Dave Smith'in kurduğu, Prophet serisi analog synth'leriyle efsaneleşmiş marka."],
    "Stylophone": ["Birleşik Krallık", "https://www.stylophone.com", "Kalemle çalınan cep synthesizer'ı Stylophone'un üreticisi."],
    "Hammond": ["ABD / Japonya", "https://hammondorganco.com", "Çekmeceli (drawbar) elektrik orglarıyla caz ve rock tarihine geçmiş marka."],
    "Argon Audio": ["Danimarka", "https://argonaudio.com", "Danimarka tasarımı hi-fi hoparlör ve pikap markası."],
    "Bosphorus": ["Türkiye", "https://www.bosphoruscymbals.com", "İstanbul'da geleneksel el yapımı yöntemlerle zil üreten Türk marka."],
    "Istanbul Agop": ["Türkiye", "https://www.istanbulcymbals.com", "Agop Tomurcuk'un mirasını sürdüren, el yapımı İstanbul zilleri üreten Türk marka."],
    "Vater": ["ABD", "https://vater.com", "Massachusetts'te baget ve perküsyon aksesuarı üreten aile şirketi."],
    "Promark": ["ABD", "https://www.daddario.com/promark", "Baget ve davul aksesuarları üreten, D'Addario çatısı altındaki marka."],
    "Rico": ["ABD", "https://www.daddario.com/rico", "Klarnet ve saksafon kamışı üreten, D'Addario çatısı altındaki marka."],
    "Nux": ["Çin", "https://www.nuxaudio.com", "Multi-efekt, kulaklık amfisi ve kablosuz sistemler üreten marka."],
    "Alhambra": ["İspanya", "https://www.alhambraguitarras.com", "1965'ten beri İspanya'da klasik ve flamenko gitar üreten marka."],
    "Admira": ["İspanya", "https://www.admiraguitars.com", "İspanyol klasik gitar markası; öğrenci ve konser modelleri üretir."],
    "Valencia": ["Avustralya", "https://www.valenciaguitars.com", "Uygun fiyatlı klasik gitar ve ukuleleleriyle öğrencilere yönelik marka."],
    "Cort": ["Güney Kore", "https://www.cortguitars.com", "Dünyanın en büyük gitar üreticilerinden; akustik, elektro ve bas gitarlar."],
    "Sire": ["Güney Kore", "https://www.sireguitars.com", "Marcus Miller imzalı bas gitarlarıyla tanınan uygun fiyatlı marka."],
    "Laney": ["Birleşik Krallık", "https://www.laney.co.uk", "Black Sabbath'ın sesini veren İngiliz amfi markası."],
    "Roland": ["Japonya", "https://www.roland.com", "Elektronik müzik aletlerinin öncülerinden Japon marka."],
    "Yamaha": ["Japonya", "https://www.yamaha.com", "1887'den beri piyanodan nefesliye kadar her türde çalgı üreten Japon marka."],
    // Aralık 2026: ülke/açıklama bilgisi boş kalan markalar (doğrulanabilen bilgilerle)
    "Art & Lutherie": ["Kanada", "https://www.artandlutherieguitars.com", "Godin ailesine ait, Kanada'da yerel ağaçlardan uygun fiyatlı akustik gitar üreten marka."],
    "Bromo": ["Endonezya", null, "Adını Doğu Cava'daki Bromo Yanardağı'ndan alan, masif kapaklı akustik gitarlar üreten Endonezya markası."],
    "Spector": ["ABD", "https://www.spectorbass.com", "1976'da Stuart Spector'un kurduğu, ergonomik kavisli gövdeli bas gitarlarıyla tanınan Amerikan marka."],
    "Steinberger": ["ABD", null, "Ned Steinberger'in tasarladığı başsız (headless) gitar ve bas gitarlarıyla tanınan marka; bugün Gibson çatısı altındadır."],
    "SX": ["Çin", null, "ABD'li Rondo Music'in sattığı, uygun fiyatlı elektro gitar, bas ve telli çalgı markası."],
    "Aileen": ["Çin", null, "Nanjing merkezli Aileen Music firması; WINZZ akustik gitar ve ukulele markasının da sahibidir."],
    "Pearl River": ["Çin", "https://www.pearlriverpiano.com", "1956'da Guangzhou'da kurulan, dünyanın en çok piyano üreten firmalarından biri."],
    "Ritmüller": ["Çin", null, "Kökeni Almanya'ya dayanan, bugün Pearl River bünyesinde üretilen akustik piyano markası."],
    "UDO Audio": ["Birleşik Krallık", "https://www.udo-audio.com", "Super 6 ve Super Gemini hibrit analog synthesizer'larıyla tanınan İngiliz marka."],
    "ASM": [null, "https://www.ashunsoundmachines.com", "Ashun Sound Machines; Hydrasynth serisi dalga tablolu (wavetable) synthesizer'larıyla tanınan marka."],
    "Expressive E": ["Fransa", "https://www.expressivee.com", "Osmose ve Touché gibi ifadeli (MPE) klavye ve kontrolcüleriyle tanınan Fransız marka."],
    "PDP Drums": ["ABD", "https://www.pdpdrums.com", "Drum Workshop (DW) tarafından kurulan, uygun fiyatlı davul seti ve donanım markası."],
    "Rohema": ["Almanya", "https://www.rohema.de", "Almanya'da baget ve perküsyon çalgıları üreten marka."],
    "Vatan": ["Türkiye", null, "Türkiye'de darbuka ve el perküsyonu üreten marka."],
    "Altus": ["Japonya", "https://www.altusflutes.com", "El yapımı gümüş gövdeli flütleriyle tanınan Japon flüt üreticisi."],
    "Antigua": ["ABD", null, "Antigua Winds; öğrenci ve orta seviye saksafon, flüt ve bakır üflemeli çalgılarıyla bilinen Amerikan marka."],
    "Jinbao": ["Çin", null, "Çin'de trompet, trombon, flüt ve diğer üflemeli çalgıları üreten marka."],
    "Neural": ["Finlandiya", "https://neuraldsp.com", "Neural DSP; Quad Cortex amfi modelleyicisi ve amfi simülasyon eklentileriyle tanınan Helsinki merkezli marka."],
    "Kali Audio": ["ABD", "https://www.kaliaudio.com", "Eski JBL mühendislerinin kurduğu, uygun fiyatlı stüdyo monitörleriyle tanınan Amerikan marka."],
    "Alto Professional": ["ABD", "https://www.altoprofessional.com", "inMusic çatısı altında aktif hoparlör, mikser ve PA sistemi üreten marka."],
    "Eastar": ["Çin", null, "Donner'ın yeni başlayanlara yönelik alt markası; nefesli çalgı, keman ve çocuk çalgıları sunar."],
    "Swiff Audio": ["Çin", null, "Guangdong merkezli; gitar efekt pedalı, akort cihazı, kablosuz sistem ve aksesuar üreticisi."],
    "KNA Pickups": ["Bulgaristan", null, "Plovdiv merkezli, akustik çalgılar (gitar, keman, ud, bağlama) için manyetik üreten Bulgar marka."],
    "Mono": [null, null, "M80 serisi hibrit gitar çantaları ve gig bag'leriyle tanınan çanta markası."],
    "Cherub": ["Çin", null, "NUX markasının da sahibi Cherub Technology'nin akort cihazı ve aksesuar markası."],
    "Fenix Digital Pianos": ["Türkiye", null, "Fenix markasının uygun fiyatlı dijital piyano serisi."]
};

// Marka adı farklı yazılmışsa sitedeki mevcut adla eşleştirilir ("Jim Dunlop" -> "Dunlop")
const BRAND_ALIASES = { "jim dunlop": "Dunlop", "akai": "Akai Professional", "rode": "Rode", "røde": "Rode", "dunlop": "Dunlop" };

function loadRows() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// Ürün seviyesi: fiyat sırasına göre alt 1/3 Başlangıç, orta 1/3 Orta, üst 1/3 Profesyonel.
// Karşılaştırma aynı kategoride yapılır; kategoride 6'dan az ürün varsa (ud, kontrbas ...) ana grubun
// tamamıyla karşılaştırılır. Böylece 2 ürünlük bir kategoride 138.000 TL'lik ud "Başlangıç" görünmez.
function levels(rows, categoryNames) {
    const count = {};
    rows.forEach(r => count[r.category] = (count[r.category] || 0) + 1);
    const poolOf = (r) => count[r.category] >= 6 ? "kategori:" + r.category : "grup:" + ((categoryNames[r.category] || {}).group || r.category);
    const pools = {};
    rows.forEach(r => (pools[poolOf(r)] = pools[poolOf(r)] || []).push(r.price));
    Object.values(pools).forEach(list => list.sort((a, b) => a - b));
    return (r) => {
        const list = pools[poolOf(r)];
        const rank = list.indexOf(r.price) / Math.max(1, list.length - 1);
        return rank < 1 / 3 ? "Başlangıç" : rank < 2 / 3 ? "Orta" : "Profesyonel";
    };
}

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Özet cümlesinde ürün adını tekrar eden özellikler kullanılmaz
const SUMMARY_SKIP = /^(model|model no|seri|ürün kodu|ürün tipi|enstrüman türü|renk)$/i;

// categoryNames: { slug: { name, group } } - dummy-data.js tarafından veri tabanından verilir
function buildProducts(categoryNames, brandNameFor) {
    const rows = loadRows();
    const levelOf = levels(rows, categoryNames);
    return rows.map(r => {
        const brand = brandNameFor(r.brand);
        const finish = (r.title.match(/\(([^)]+)\)\s*$/) || [])[1] || "";
        const name = r.name;
        const cat = categoryNames[r.category] || { name: r.category, group: "" };
        const level = levelOf(r);
        const keySpecs = r.specs.filter(([k, val]) => val.length <= 60 && !SUMMARY_SKIP.test(k)).slice(0, 3).map(([k, val]) => `${k.toLocaleLowerCase("tr")}: ${val}`).join(", ");
        const summary = `${brand} ${name}, ${cat.name.toLocaleLowerCase("tr")} kategorisinde ${level.toLocaleLowerCase("tr")} seviyeye uygun bir model.` +
            (keySpecs ? ` Öne çıkanlar: ${keySpecs}.` : "");
        const description =
            `<p>${esc(brand)} ${esc(name)}, ${esc(cat.group)} grubundaki <strong>${esc(cat.name)}</strong> kategorisinde yer alır` +
            `${finish ? ` ve <strong>${esc(finish)}</strong> renk/kaplama seçeneğiyle sunulur` : ""}. Türkiye'deki satış fiyatına göre ${level.toLocaleLowerCase("tr")} seviyedeki müzisyenler için uygundur.</p>` +
            `<p class="text-muted small">Fiyat ve teknik özellikler ${FETCHED_AT} tarihinde doremusic mağazasının ürün sayfasından alınmış, eksik özellikler üretici ve diğer satıcı sayfalarından tamamlanmıştır; güncel fiyat için mağaza sayfasına bakınız.</p>`;
        return {
            category: r.category,
            brand,
            name,
            level,
            minPrice: Math.round(r.price),
            maxPrice: Math.round(r.listPrice || r.price),
            // "Renk" zaten özelliklerde varsa ikinci kez eklenmez; renk bilgisi hiç yoksa da eklenmez
            finish: r.specs.some(([k]) => k.toLocaleLowerCase("tr") === "renk") ? null : (finish || null),
            summary: summary.slice(0, 500),
            description,
            pros: "",
            cons: "",
            specs: r.specs.filter(([k, val]) => k.length <= 100 && val.length <= 255),
            storeUrl: r.url,
            isFeatured: false
        };
    });
}

// Sitede henüz olmayan markalar (existingNames: diğer seed dosyalarındaki marka adları)
function buildBrands(existingNames) {
    const have = new Set(existingNames.map(n => n.toLocaleLowerCase("tr")));
    const seen = new Set();
    const out = [];
    for (const r of loadRows()) {
        const name = r.brand;
        const key = name.toLocaleLowerCase("tr");
        if (have.has(key) || BRAND_ALIASES[key] || seen.has(key)) continue;
        seen.add(key);
        const knownKey = Object.keys(KNOWN_BRANDS).find(b => b.toLocaleLowerCase("tr") === key);   // "ADAM Audio" = "Adam Audio"
        const k = knownKey ? KNOWN_BRANDS[knownKey] : null;
        out.push({
            name,
            country: k ? k[0] : null,
            website: k ? k[1] : null,
            description: k ? k[2] : `${name}, katalogumuzda yer alan müzik aletleri ve ekipmanları markasıdır.`
        });
    }
    return out;
}

module.exports = { extraCategories, buildProducts, buildBrands, BRAND_ALIASES, loadRows };
