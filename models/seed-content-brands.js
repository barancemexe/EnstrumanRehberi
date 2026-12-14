// Marka çeşitliliği için eklenen ürünler (her kategoride farklı markalar).
// Fiyatlar Türkiye için YAKLAŞIK aralıklardır. Görseller public/img/products/<urun-slug>-N.* dosyalarıdır.

const brands = [
    { name: "PRS", country: "ABD", website: "https://prsguitars.com", description: "Paul Reed Smith'in 1985'te kurduğu, işçiliği ve kuş (bird) klavye işaretleriyle tanınan gitar markası. SE serisi Asya'da üretilen uygun fiyatlı modellerdir." },
    { name: "Squier", country: "ABD", website: "https://www.fender.com/collections/squier", description: "Fender'ın uygun fiyatlı alt markası; Fender tasarımlarını başlangıç ve orta seviye fiyatlarla sunar." },
    { name: "ESP", country: "Japonya", website: "https://www.espguitars.com", description: "Rock ve metal gitaristlerinin tercih ettiği Japon marka; LTD serisi ESP tasarımlarının uygun fiyatlı versiyonlarıdır." },
    { name: "Takamine", country: "Japonya", website: "https://www.takamine.com", description: "Sahne için tasarlanmış elektro-akustik gitarları ve dahili preamfileriyle tanınan Japon gitar üreticisi." },
    { name: "Zildjian", country: "ABD (köken: İstanbul)", website: "https://zildjian.com", description: "1623'te İstanbul'da kurulan, dünyanın en eski aile şirketlerinden biri olan efsanevi zil markası." },
    { name: "Marshall", country: "Birleşik Krallık", website: "https://www.marshall.com", description: "1962'den beri rock müziğin sesini belirleyen lambalı gitar amfileriyle tanınan İngiliz marka." },
    { name: "MXR", country: "ABD", website: "https://www.jimdunlop.com", description: "Dunlop çatısı altındaki, Phase 90 ve Distortion+ gibi klasik efekt pedallarıyla bilinen marka." },
    { name: "Focusrite", country: "Birleşik Krallık", website: "https://focusrite.com", description: "Scarlett serisiyle dünyanın en çok satan ses kartlarını üreten İngiliz stüdyo ekipmanı markası." },
    { name: "Shure", country: "ABD", website: "https://www.shure.com", description: "SM58 ve SM57 gibi sahne standardı haline gelmiş mikrofonlarıyla tanınan Amerikan ses ekipmanı üreticisi." },
    { name: "Akai Professional", country: "ABD / Japonya", website: "https://www.akaipro.com", description: "MPC örnekleyicileri ve MPK serisi MIDI klavyeleriyle müzik prodüksiyonunun öncü markalarından." }
];

const products = [
    {
        category: "elektro-gitar", brand: "PRS", name: "SE Custom 24", level: "Orta", minPrice: 38000, maxPrice: 46000, isFeatured: true,
        summary: "PRS'in imza modelinin uygun fiyatlı versiyonu: akçaağaç kaplamalı maun gövde, 24 perde ve bobin bölmeli 85/15 S manyetikler.",
        description: "<p>SE Custom 24, PRS'in en bilinen modelinin özelliklerini daha erişilebilir bir fiyata sunar. Maun gövde ve alev desenli akçaağaç kaplama hem sıcak bir ses hem de göz alıcı bir görünüm verir.</p><p>85/15 \"S\" humbucker manyetikler, ton düğmesindeki bobin bölme (coil-split) özelliği sayesinde single coil seslerine de geçebilir. 25\" skala uzunluğu, Fender ve Gibson arasında bir his sunar.</p>",
        pros: "Çok yönlü HH + bobin bölme\n24 perde ile geniş aralık\nGöz alıcı akçaağaç kaplama", cons: "Ağır sayılır\nTremolo yoğun kullanımda akort kaçırabilir",
        finish: "Black Gold Burst",
        specs: [["Gövde Ağacı", "Maun + akçaağaç kaplama"], ["Sap Ağacı", "Akçaağaç"], ["Klavye", "Gül ağacı"], ["Perde Sayısı", "24"], ["Manyetik Dizilimi", "HH (85/15 S, bobin bölmeli)"], ["Köprü", "PRS Patented Tremolo"], ["Skala Uzunluğu", "635 mm (25\")"]]
    },
    {
        category: "elektro-gitar", brand: "Squier", name: "Classic Vibe '50s Stratocaster", level: "Başlangıç", minPrice: 20000, maxPrice: 25000,
        summary: "1950'lerin Stratocaster'ını Alnico III manyetikler ve parlak vernikli akçaağaç sapla uygun fiyata yeniden yaratan Squier.",
        description: "<p>Classic Vibe '50s Stratocaster, Squier'ın en beğenilen serisinin vintage tarzı modelidir. Alnico III single coil manyetikler 50'lerin parlak ve net Strat sesini verir.</p><p>Renklendirilmiş parlak vernikli akçaağaç sap ve klavye, ince ve uzun perdeler vintage bir his yaratır. Başlangıç fiyatına göre üst seviye bir işçilik sunar.</p>",
        pros: "Fiyatına göre çok iyi işçilik\nOtantik 50'ler sesi\nŞık vintage görünüm", cons: "21 perde\nVintage tremolo modern köprülere göre daha az kararlı",
        finish: "Fiesta Red",
        specs: [["Gövde Ağacı", "Çam / Nyatoh (renge göre)"], ["Sap Ağacı", "Akçaağaç"], ["Klavye", "Akçaağaç"], ["Perde Sayısı", "21"], ["Manyetik Dizilimi", "SSS (Alnico III)"], ["Köprü", "6 eğerli vintage tremolo"], ["Skala Uzunluğu", "648 mm (25,5\")"]]
    },
    {
        category: "elektro-gitar", brand: "ESP", name: "LTD EC-256", level: "Orta", minPrice: 24000, maxPrice: 30000,
        summary: "Tek kesik gövdesi ve bobin bölmeli humbucker'larıyla rock ve metal için güçlü, uygun fiyatlı bir set-neck gitar.",
        description: "<p>LTD EC-256, ESP'nin Eclipse tasarımının uygun fiyatlı versiyonudur. Maun gövde ve tutkallı (set-neck) maun sap uzun sustain ve dolgun bir ton sağlar.</p><p>ESP LH-150 humbucker'lar güçlü distorsiyon sesleri verirken, ton düğmesindeki push-pull anahtarıyla bobin bölünerek daha temiz ve parlak seslere ulaşılabilir.</p>",
        pros: "Set-neck yapı ve uzun sustain\nBobin bölme ile çok yönlülük\nFiyat/performans", cons: "Ağır gövde\nStok teller ve ayar iyileştirme isteyebilir",
        finish: "Siyah",
        specs: [["Gövde Ağacı", "Maun"], ["Sap Ağacı", "3 parça maun (set-neck)"], ["Klavye", "Gül ağacı"], ["Perde Sayısı", "22 (extra jumbo)"], ["Manyetik Dizilimi", "HH (ESP LH-150)"], ["Köprü", "Tune-o-matic + kuyruk"], ["Skala Uzunluğu", "628 mm (24,75\")"]]
    },
    {
        category: "akustik-gitar", brand: "Takamine", name: "GD30CE", level: "Orta", minPrice: 17000, maxPrice: 21000,
        summary: "Masif ladin kapaklı, kesik gövdeli ve dahili tuneri olan, sahneye hazır elektro-akustik dreadnought.",
        description: "<p>GD30CE, masif ladin kapağı ve maun gövdesiyle dengeli ve güçlü bir ses verir. Venedik tipi kesik üst perdelere erişimi kolaylaştırır.</p><p>Dahili TP-4TD preamfisi 3 bant ekolayzır ve tuner içerir; gitar doğrudan amfiye veya ses masasına bağlanabilir. İnce sapı sayesinde elektro gitardan gelenler için de rahattır.</p>",
        pros: "Masif ladin kapak\nDahili preamfi ve tuner\nRahat ince sap", cons: "Arka ve yanlar laminat\nPil ile çalışan preamfi",
        finish: "Doğal (parlak)",
        specs: [["Gövde Tipi", "Dreadnought (kesik)"], ["Ön Kapak", "Masif ladin"], ["Arka ve Yanlar", "Maun"], ["Klavye", "Ovangkol"], ["Perde Sayısı", "20"], ["Elektronik", "Takamine TP-4TD + tuner"], ["Skala Uzunluğu", "644 mm"]]
    },
    {
        category: "bas-gitar", brand: "Ibanez", name: "SR300E", level: "Orta", minPrice: 17000, maxPrice: 21000,
        summary: "İnce ve hızlı SR sapı, PowerSpan manyetikler ve 3 bantlı aktif ekolayzırla modern ve çok yönlü bas gitar.",
        description: "<p>SR300E, Ibanez'in en popüler bas serisi SR'nin orta seviye modelidir. Çok ince 5 parçalı akçaağaç/ceviz sapı hızlı çalımı kolaylaştırır.</p><p>PowerSpan manyetikler ve Power Tap anahtarı sayesinde hem dolgun hem parlak sesler elde edilir; 3 bantlı ekolayzır sesi geniş bir aralıkta şekillendirir.</p>",
        pros: "Çok ince ve hızlı sap\nAktif 3 bant ekolayzır\nHafif gövde", cons: "Aktif devre pil gerektirir\nModern ses vintage arayanlara uymayabilir",
        finish: "Deep Ocean Metallic",
        specs: [["Gövde Ağacı", "Okoume"], ["Sap Ağacı", "5 parça akçaağaç/ceviz"], ["Klavye", "Jatoba"], ["Tel Sayısı", "4"], ["Perde Sayısı", "24"], ["Manyetik Dizilimi", "2 x PowerSpan Dual Coil"], ["Skala Uzunluğu", "864 mm (34\")"]]
    },
    {
        category: "zil", brand: "Zildjian", name: "A Custom Zil Seti", level: "Profesyonel", minPrice: 48000, maxPrice: 58000,
        summary: "Parlak (brilliant) yüzeyli, ince ve hızlı tepki veren A Custom zillerinden oluşan 4 parçalı profesyonel set.",
        description: "<p>A Custom serisi, döner çekiçleme (rotary hammering) tekniği ve ince ağırlıklarıyla parlak, tatlı ve modern bir ses verir. Pop, rock ve füzyon gibi birçok tarzda kullanılır.</p><p>Set; 14\" hi-hat, 16\" ve 18\" crash ile 20\" medium ride içerir. Zildjian'ın 1623'te İstanbul'da başlayan zil yapım geleneğinin modern bir yorumudur.</p>",
        pros: "Parlak ve modern ses\nEksiksiz 4 parçalı set\nProfesyonel kalite", cons: "Yüksek fiyat\nParlak yüzey parmak izi tutar",
        finish: "Brilliant (parlak)",
        specs: [["Alaşım", "B20 bronz (%80 bakır, %20 kalay)"], ["Yüzey", "Brilliant (parlak)"], ["Set İçeriği", "14\" hi-hat, 16\" crash, 18\" crash, 20\" medium ride"], ["Üretim", "Döner çekiçleme"], ["Seviye", "Profesyonel"]]
    },
    {
        category: "amfi", brand: "Marshall", name: "DSL20CR", level: "Orta", minPrice: 26000, maxPrice: 32000, isFeatured: true,
        summary: "İki kanallı, 20/10 W seçilebilir tam lambalı Marshall combo: klasik İngiliz rock sesi evde ve sahnede.",
        description: "<p>DSL20CR, Marshall'ın efsanevi lambalı sesini kompakt bir combo amfide sunar. Classic Gain ve Ultra Gain kanalları temiz seslerden ağır distorsiyona kadar geniş bir yelpaze sağlar.</p><p>Güç azaltma anahtarıyla 20 W'tan 10 W'a geçilerek daha düşük seste lamba doygunluğu elde edilir. 12\" Celestion hoparlör, efekt döngüsü ve dijital reverb dahildir.</p>",
        pros: "Gerçek lambalı Marshall sesi\nGüç azaltma (20/10 W)\nEfekt döngüsü", cons: "Lambalar zamanla değiştirilmeli\nModelleme amfilere göre ağır",
        finish: "Siyah / altın",
        specs: [["Güç", "20 W (10 W seçilebilir), tam lambalı"], ["Hoparlör", "1 x 12\" Celestion Seventy-80"], ["Amfi Modelleri", "2 kanal (Classic Gain / Ultra Gain)"], ["Efektler", "Dijital reverb + efekt döngüsü"], ["Bağlantılar", "Kulaklık/emülasyonlu çıkış, FX loop"], ["Ağırlık", "~16 kg"]]
    },
    {
        category: "efekt-pedali", brand: "Ibanez", name: "TS9 Tube Screamer", level: "Orta", minPrice: 4000, maxPrice: 5200,
        summary: "Dünyanın en bilinen overdrive pedallarından: orta frekansları öne çıkaran sıcak ve 'lambalı amfi gibi' kirli ses.",
        description: "<p>Tube Screamer, 1970'lerin sonundan beri blues ve rock gitaristlerinin vazgeçilmezidir. TS9, orijinal devreyi ve yeşil kasasını koruyan yeniden üretimdir.</p><p>Hafif kirli bir amfiyi 'boost'lamak veya temiz amfide sıcak bir overdrive elde etmek için kullanılır. Drive, Tone ve Level olmak üzere üç basit kontrolü vardır.</p>",
        pros: "Efsanevi overdrive sesi\nKullanımı çok basit\nSağlam metal kasa", cons: "Bas frekansları azaltır\nYüksek kazanç (high-gain) için yetersiz",
        finish: "Yeşil",
        specs: [["Efekt Tipi", "Overdrive"], ["Kontroller", "Drive, Tone, Level"], ["Bypass", "Elektronik anahtar"], ["Güç", "9V pil veya adaptör"], ["Akım Tüketimi", "8 mA"]]
    },
    {
        category: "efekt-pedali", brand: "MXR", name: "Phase 90", level: "Başlangıç", minPrice: 3800, maxPrice: 4800,
        summary: "Tek düğmeli efsanevi phaser: Eddie Van Halen'dan Jimmy Page'e kadar sayısız kayıtta duyulan dönen, akışkan ses.",
        description: "<p>Phase 90, 1974'ten beri üretilen ve en çok kopyalanan phaser pedalıdır. Tek bir 'Speed' düğmesiyle yavaş ve derin dalgalanmalardan hızlı vibrato benzeri seslere kadar ayarlanır.</p><p>Temiz seslerde funk ritimlerine hareket katar, distorsiyonlu seslerde soloları öne çıkarır.</p>",
        pros: "Kullanımı çok kolay\nKlasik phaser sesi\nKüçük ve sağlam", cons: "Tek düğme, ince ayar imkânı sınırlı",
        finish: "Turuncu",
        specs: [["Efekt Tipi", "Phaser"], ["Kontroller", "Speed"], ["Bypass", "True bypass"], ["Güç", "9V pil veya adaptör"], ["Akım Tüketimi", "~2 mA"]]
    },
    {
        category: "ses-karti", brand: "Focusrite", name: "Scarlett 2i2 4. Nesil", level: "Başlangıç", minPrice: 8500, maxPrice: 10500,
        summary: "Dünyanın en çok satan ses kartının 4. nesli: iki mikrofon/enstrüman girişi, Auto Gain ve Clip Safe ile kolay ev kaydı.",
        description: "<p>Scarlett 2i2, vokal ve gitarı aynı anda bilgisayara kaydetmek için iki giriş sunar. 4. nesil modelde Auto Gain mikrofon seviyesini otomatik ayarlar, Clip Safe ise kayıtta sesin bozulmasını önler.</p><p>Air modu, Focusrite'ın klasik ISA preamfilerinin parlaklığını taklit eder. USB-C ile bağlanır ve bilgisayardan güç alır.</p>",
        pros: "Çok temiz preamfiler\nAuto Gain ve Clip Safe\nYazılım paketi dahil", cons: "Sadece 2 giriş\nMIDI bağlantısı yok",
        finish: "Kırmızı",
        specs: [["Bağlantı", "USB-C"], ["Çözünürlük", "24-bit / 192 kHz"], ["Girişler", "2 x XLR/6,35 mm combo (mikrofon/enstrüman/line)"], ["Çıkışlar", "2 x monitör + kulaklık"], ["Dinamik Aralık", "120 dB"], ["Özel Modlar", "Air, Auto Gain, Clip Safe"]]
    },
    {
        category: "mikrofon", brand: "Shure", name: "SM58", level: "Başlangıç", minPrice: 4500, maxPrice: 5800, isFeatured: true,
        summary: "Dünyanın en çok kullanılan sahne vokal mikrofonu: neredeyse kırılmaz yapısı ve vokale özel ses karakteriyle bir endüstri standardı.",
        description: "<p>SM58, 1966'dan beri sahnelerin standart vokal mikrofonudur. Kardioid (tek yönlü) yapısı sadece önündeki sesi alarak ortam gürültüsünü ve geri beslemeyi azaltır.</p><p>Dinamik kapsülü güç gerektirmez ve çok yüksek seslere dayanır. Vokalin anlaşılırlığını artıran frekans eğrisi ve küresel pop filtresi dahildir.</p>",
        pros: "Son derece dayanıklı\nGüç gerektirmez\nSahnede geri beslemeye dirençli", cons: "Stüdyo vokalinde condenser kadar detaylı değil\nKablo dahil değil (LC modeli)",
        finish: "Gri / gümüş",
        specs: [["Kapsül Tipi", "Dinamik"], ["Kutup Deseni", "Kardioid (tek yönlü)"], ["Frekans Tepkisi", "50 Hz - 15 kHz"], ["Empedans", "150 Ω (gerçek 300 Ω)"], ["Bağlantı", "3 pinli XLR"], ["Ağırlık", "298 g"]]
    },
    {
        category: "midi-klavye", brand: "Akai Professional", name: "MPK Mini MK3", level: "Başlangıç", minPrice: 4000, maxPrice: 5200,
        summary: "25 tuş, 8 MPC padi ve 8 düğmeyle masa üstünde beat yapımı ve müzik prodüksiyonu için en popüler mini MIDI klavye.",
        description: "<p>MPK Mini MK3, küçük boyutuna çok sayıda kontrol sığdırır: hıza duyarlı 25 tuş, davul çalmak için 8 MPC tarzı pad ve yazılımları kontrol etmek için 8 döner düğme.</p><p>USB ile bilgisayara bağlanır ve güç alır; birçok müzik yazılımı ve sanal enstrüman paketiyle birlikte gelir.</p>",
        pros: "Çok kompakt ve hafif\nPad ve düğmelerle zengin kontrol\nYazılım paketi dahil", cons: "Mini tuşlar piyano çalmaya uygun değil\nSadece 25 tuş",
        finish: "Siyah / kırmızı",
        specs: [["Tuş Sayısı", "25 mini (hıza duyarlı)"], ["Pad", "8 MPC tarzı (hıza duyarlı)"], ["Kontroller", "8 döner düğme + 4 yönlü joystick"], ["Bağlantı", "USB (bus power)"], ["Pedal Girişi", "Sustain"]]
    }
];

module.exports = { brands, products };
