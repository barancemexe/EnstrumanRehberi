// Başlangıç içerikleri: markalar, ürünler (özellikleriyle), kategori yazıları ve haberler.
// models/dummy-data.js bu dosyayı okuyup tablolar boşsa veri tabanına yazar.
//
// NOT: Fiyatlar Türkiye piyasası için YAKLAŞIK aralıklardır, güncel fiyatlar admin panelinden düzenlenmelidir.
// Görseller public/img/products/<slug>.svg dosyalarıdır (ürüne özel çizimler).

const categoryDescriptions = {
    "elektro-gitar":
        "Elektro gitar, tellerin titreşimini manyetikler (pickup) aracılığıyla elektrik sinyaline çeviren ve sesini bir amfi üzerinden veren gitar türüdür. Gövdesi genellikle dolu (solid body) olduğu için akustik sesi zayıftır; karakterini büyük ölçüde manyetik tipi, gövde ağacı ve amfi belirler.\n" +
        "Tek bobinli (single coil) manyetikler parlak ve net bir ses verirken, çift bobinli (humbucker) manyetikler daha kalın, güçlü ve parazitsiz bir ton üretir. Blues ve funk için single coil, rock ve metal için humbucker daha sık tercih edilir.\n" +
        "Satın alırken sapın elinize uyumu, tel yüksekliği (aksiyon), köprü tipi (sabit ya da tremolo) ve perde sayısı en önemli kriterlerdir. Yeni başlayanlar için akort tutması kolay, sabit köprülü modeller daha zahmetsizdir.",
    "akustik-gitar":
        "Akustik gitar, sesini tamamen gövdesinin içindeki hava boşluğu ve ön kapağın titreşimiyle üreten, amfi gerektirmeyen gitardır. Çelik telleri sayesinde parlak ve güçlü bir sese sahiptir; pop, folk, country ve şarkı eşliği için en yaygın enstrümandır.\n" +
        "Sesin karakterini en çok ön kapak belirler: masif (solid) kapaklı gitarlar zamanla açılır ve daha zengin bir ses kazanır, laminat kapaklar ise daha dayanıklı ve uygun fiyatlıdır. Ladin (spruce) parlak ve dengeli, maun ise sıcak ve orta frekansları öne çıkan bir ton verir.\n" +
        "Gövde tipi de önemlidir: Dreadnought güçlü bas ve yüksek ses sunarken, Grand Auditorium daha dengeli ve rahat çalınan bir gövdedir. Sahnede çalacaksanız dahili ekolayzır ve manyetikli (elektro-akustik) modelleri tercih edin.",
    "dijital-piyano":
        "Dijital piyano, akustik piyanonun sesini ve tuş hissini kayıtlı örnekler (sampling) veya modelleme teknolojisiyle taklit eden elektronik enstrümandır. Akort gerektirmez, kulaklıkla sessiz çalışılabilir ve akustik piyanoya göre çok daha az yer kaplar.\n" +
        "En önemli kriter tuş mekanizmasıdır: 88 tuşlu, ağırlıklı ve kademeli çekiç (graded hammer) mekanizmalı modeller, pes tuşlarda ağır, tiz tuşlarda hafif bir dokunuş vererek gerçek piyanoya en yakın hissi sağlar. Polifoni değeri (aynı anda çalabilen nota sayısı) en az 128 olmalıdır.\n" +
        "Taşınabilir (slab) modeller hafif ve uygun fiyatlıdır; konsol tipi (kabinli) modeller ise daha güçlü hoparlörler, üç pedal ve mobilya görünümü sunar. Bluetooth, uygulama desteği ve USB bağlantısı ders ve kayıt için büyük kolaylık sağlar.",
    "bateri":
        "Bateri (davul seti), bas davul, trampet, tomlar ve zillerden oluşan, ritmi oluşturan vurmalı çalgı grubudur. Akustik ve elektronik olmak üzere iki ana türü vardır.\n" +
        "Akustik bateriler doğal ve dinamik bir ses verir ancak yüksek sesli oldukları için apartmanda çalışmak zordur. Gövde (kasnak) ağacı sesi etkiler: kavak ve huş uygun fiyatlı ve parlak, akçaağaç ise sıcak ve dengeli bir ton sunar.\n" +
        "Elektronik bateriler kulaklıkla sessiz çalışmaya, ses ayarını değiştirmeye ve dahili metronom ile pratik yapmaya imkân verir. File (mesh) derili pedlar, kauçuk pedlara göre hem daha sessizdir hem de akustik davula daha yakın bir his verir."
};

const brands = [
    { name: "Fender", country: "ABD", website: "https://www.fender.com", description: "1946'da Leo Fender tarafından kurulan, Stratocaster ve Telecaster ile elektro gitarın tarihini şekillendiren marka." },
    { name: "Gibson", country: "ABD", website: "https://www.gibson.com", description: "Les Paul ve SG modelleriyle tanınan, 1902'den beri gitar üreten köklü Amerikan markası." },
    { name: "Epiphone", country: "ABD", website: "https://www.epiphone.com", description: "Gibson'ın alt markası; Gibson tasarımlarını daha erişilebilir fiyatlarla sunar." },
    { name: "Ibanez", country: "Japonya", website: "https://www.ibanez.com", description: "İnce ve hızlı saplarıyla rock ve metal gitaristlerinin favorisi olan Japon marka." },
    { name: "Yamaha", country: "Japonya", website: "https://www.yamaha.com", description: "Piyanodan gitara, davuldan elektronik enstrümanlara kadar geniş ürün yelpazesine sahip dünyanın en büyük enstrüman üreticilerinden biri." },
    { name: "Taylor", country: "ABD", website: "https://www.taylorguitars.com", description: "Rahat çalınan sapları ve yenilikçi kapak destek sistemleriyle bilinen akustik gitar üreticisi." },
    { name: "Martin", country: "ABD", website: "https://www.martinguitar.com", description: "1833'ten beri akustik gitar üreten, Dreadnought gövdeyi yaratan efsanevi marka." },
    { name: "Cort", country: "Güney Kore", website: "https://www.cortguitars.com", description: "Uygun fiyatlı ve kaliteli gitarlarıyla özellikle başlangıç seviyesinde öne çıkan marka." },
    { name: "Roland", country: "Japonya", website: "https://www.roland.com", description: "Elektronik davul (V-Drums) ve dijital piyano alanında öncü Japon elektronik müzik aletleri üreticisi." },
    { name: "Kawai", country: "Japonya", website: "https://www.kawai-global.com", description: "Akustik piyano geleneğini dijital piyanolarına taşıyan, tuş mekanizmalarıyla bilinen Japon üretici." },
    { name: "Casio", country: "Japonya", website: "https://www.casio.com", description: "Privia serisiyle ince, hafif ve uygun fiyatlı dijital piyanolar üreten marka." },
    { name: "Alesis", country: "ABD", website: "https://www.alesis.com", description: "Uygun fiyatlı elektronik davul setleriyle yeni başlayanların sıkça tercih ettiği marka." },
    { name: "Pearl", country: "Japonya", website: "https://www.pearldrum.com", description: "Dünyanın en büyük davul üreticilerinden; başlangıçtan profesyonel seviyeye akustik davul setleri sunar." },
    { name: "Tama", country: "Japonya", website: "https://www.tama.com", description: "Dayanıklı donanımı ve güçlü sesiyle rock davulcularının tercih ettiği Japon davul markası." }
];

// Karşılaştırma tablosunun düzgün çalışması için aynı kategorideki ürünlerde özellik adları aynı tutulmuştur.
const products = [
    // ------------------------------------------------------------------ ELEKTRO GİTAR
    {
        category: "elektro-gitar", brand: "Yamaha", name: "Pacifica 112V", level: "Başlangıç",
        minPrice: 14000, maxPrice: 18000, isFeatured: true,
        summary: "Yıllardır en çok önerilen ilk elektro gitarlardan biri: HSS manyetik dizilimiyle hem temiz hem distorsiyonlu seslerde çok yönlü.",
        description: "<p>Pacifica 112V, kızılağaç gövdesi ve akçaağaç sapıyla fiyatının çok üzerinde bir işçilik sunar. Köprü tarafındaki humbucker rock ve distorsiyonlu tonlar için güç verirken, iki single coil manyetik temiz ve parlak seslerde netlik sağlar.</p><p>Hafif gövdesi ve ince sapı sayesinde uzun pratik saatlerinde yormaz. Yeni başlayan biri için akort tutması ve fabrika ayarlarının iyi olması büyük avantajdır.</p>",
        pros: "Fiyatına göre çok iyi işçilik\nHSS dizilimi ile geniş ses yelpazesi\nHafif ve rahat gövde",
        cons: "Tremolo yoğun kullanımda akordu bozabilir\nStok teller vasat",
        finish: "Sonic Blue",
        specs: [["Gövde Ağacı", "Kızılağaç"], ["Sap Ağacı", "Akçaağaç"], ["Klavye", "Gül ağacı"], ["Perde Sayısı", "22"], ["Manyetik Dizilimi", "HSS (Alnico V)"], ["Köprü", "Vintage tremolo"], ["Skala Uzunluğu", "648 mm (25,5\")"]]
    },
    {
        category: "elektro-gitar", brand: "Fender", name: "Player II Stratocaster", level: "Orta",
        minPrice: 45000, maxPrice: 55000, isFeatured: true,
        summary: "Klasik Stratocaster sesini modern bir sap profili ve rahat çalınabilirlikle birleştiren, Meksika üretimi efsane.",
        description: "<p>Stratocaster, 1954'ten bu yana elektro gitarın simgesi. Player II serisi, üç adet Alnico V single coil manyetiğiyle o tanıdık cam gibi parlak, 'çanlı' tonu verir. 5 yönlü anahtar sayesinde ara pozisyonlarda funk ve blues için ideal 'quack' sesleri elde edilir.</p><p>Modern C sap profili çoğu ele uyar; iki noktalı tremolo köprüsü ise eski tip köprülere göre akordu daha iyi tutar. Blues, pop, funk ve rock için çok yönlü bir enstrümandır.</p>",
        pros: "Tanınmış ve çok yönlü Strat sesi\nRahat Modern C sap\nİkinci el değeri yüksek",
        cons: "Single coil manyetikler parazit (uğultu) yapabilir\nAğır distorsiyon için ideal değil",
        finish: "Coral Red",
        specs: [["Gövde Ağacı", "Kızılağaç"], ["Sap Ağacı", "Akçaağaç"], ["Klavye", "Akçaağaç"], ["Perde Sayısı", "22"], ["Manyetik Dizilimi", "SSS (Alnico V)"], ["Köprü", "2 noktalı tremolo"], ["Skala Uzunluğu", "648 mm (25,5\")"]]
    },
    {
        category: "elektro-gitar", brand: "Epiphone", name: "Les Paul Standard '50s", level: "Orta",
        minPrice: 30000, maxPrice: 38000,
        summary: "1950'lerin Les Paul tasarımına sadık, maun gövde ve ProBucker manyetiklerle kalın ve sıcak rock tonu.",
        description: "<p>Epiphone'un 'Inspired by Gibson' serisinden olan bu model, orijinal Les Paul Standard'ın görünüşünü ve hissini uygun bir fiyata sunar. Akçaağaç kapaklı maun gövde, uzun sustain ve dolgun orta frekanslar sağlar.</p><p>ProBucker humbucker manyetikler, temiz kanalda caz ve blues için sıcak, distorsiyonda ise klasik rock için güçlü bir ses verir. Kalın 'Rounded Medium C' sap, vintage hissi sevenlere hitap eder.</p>",
        pros: "Klasik Les Paul görünüşü ve sesi\nUzun sustain\nGibson'a göre çok daha uygun fiyat",
        cons: "Ağır (yaklaşık 4,3 kg)\nKalın sap küçük ellere zor gelebilir",
        finish: "Vintage Sunburst",
        specs: [["Gövde Ağacı", "Maun + akçaağaç kapak"], ["Sap Ağacı", "Maun"], ["Klavye", "Hint defne ağacı"], ["Perde Sayısı", "22"], ["Manyetik Dizilimi", "HH (ProBucker 2 ve 3)"], ["Köprü", "Tune-o-matic + stopbar"], ["Skala Uzunluğu", "628 mm (24,72\")"]]
    },
    {
        category: "elektro-gitar", brand: "Ibanez", name: "RG550 Genesis", level: "Profesyonel",
        minPrice: 55000, maxPrice: 68000,
        summary: "Japonya üretimi, ince 'Super Wizard' sap ve Edge tremolo ile hız odaklı rock ve metal çalımı için tasarlanmış klasik.",
        description: "<p>İlk olarak 1987'de çıkan RG550, 'süper strat' kavramının en bilinen örneklerinden biridir. Genesis serisi bu modeli orijinal özellikleriyle yeniden üretir. Son derece ince sap profili ve 24 jumbo perde, hızlı solo ve teknik çalım için idealdir.</p><p>HSH manyetik dizilimi hem ağır distorsiyonlu ritimlerde hem de temiz arpejlerde güçlü bir ses verir. Çift kilitli Edge tremolo, sert 'dive bomb' tekniklerinde bile akordu korur.</p>",
        pros: "Çok hızlı ve ince sap\n24 perde ile geniş ses aralığı\nJaponya üretimi kalite",
        cons: "Kilitli tremolonun tel değişimi zahmetli\nVintage ses arayanlara uygun değil",
        finish: "Road Flare Red",
        specs: [["Gövde Ağacı", "Ihlamur (basswood)"], ["Sap Ağacı", "5 parça akçaağaç/ceviz"], ["Klavye", "Akçaağaç"], ["Perde Sayısı", "24"], ["Manyetik Dizilimi", "HSH"], ["Köprü", "Edge çift kilitli tremolo"], ["Skala Uzunluğu", "648 mm (25,5\")"]]
    },
    {
        category: "elektro-gitar", brand: "Gibson", name: "Les Paul Standard '50s", level: "Profesyonel",
        minPrice: 120000, maxPrice: 150000, isFeatured: true,
        summary: "ABD'de el işçiliğiyle üretilen orijinal Les Paul: figürlü akçaağaç kapak, Burstbucker manyetikler ve efsanevi sustain.",
        description: "<p>Les Paul Standard '50s, Gibson'ın 1950'lerdeki altın çağını yansıtır. AA sınıfı figürlü akçaağaç kapak ve maun gövde, hem görsel hem işitsel olarak eşsiz bir enstrüman ortaya çıkarır.</p><p>Burstbucker 1 ve 2 manyetikler, orijinal 'PAF' manyetiklerinin hafif dengesiz sarımını taklit ederek daha açık ve dinamik bir humbucker sesi verir. Jimmy Page'den Slash'e kadar birçok efsanenin sesinin temelinde bu gitar vardır.</p>",
        pros: "Efsanevi ses ve görünüm\nABD el işçiliği\nDeğerini koruyan yatırım",
        cons: "Yüksek fiyat\nAğır gövde\nÜst perdelere erişim sınırlı",
        finish: "Heritage Cherry Sunburst",
        specs: [["Gövde Ağacı", "Maun + AA figürlü akçaağaç kapak"], ["Sap Ağacı", "Maun"], ["Klavye", "Gül ağacı"], ["Perde Sayısı", "22"], ["Manyetik Dizilimi", "HH (Burstbucker 1 ve 2)"], ["Köprü", "ABR-1 Tune-o-matic + stopbar"], ["Skala Uzunluğu", "628 mm (24,75\")"]]
    },

    // ------------------------------------------------------------------ AKUSTİK GİTAR
    {
        category: "akustik-gitar", brand: "Cort", name: "AD810", level: "Başlangıç",
        minPrice: 4500, maxPrice: 6500,
        summary: "Bütçe dostu, sağlam yapılı dreadnought: ilk akustik gitarını arayanlar için en uygun fiyatlı seçeneklerden biri.",
        description: "<p>Cort AD810, dreadnought gövdesiyle güçlü ve dolgun bir ses verir. Ladin ön kapak ve maun yanlar, dengeli bir ton ortaya çıkarır. Mat cila, eldeki hissi doğal ve rahat yapar.</p><p>Çok uygun fiyatına rağmen akort tutması ve sap işçiliği başarılıdır. Şarkı eşliği ve temel akor çalışması için ideal bir başlangıç gitarıdır.</p>",
        pros: "Çok uygun fiyat\nGüçlü dreadnought sesi\nDayanıklı yapı",
        cons: "Laminat kapak (ses zamanla gelişmez)\nTel yüksekliği ayar gerektirebilir",
        finish: "Open Pore (mat doğal)",
        specs: [["Gövde Tipi", "Dreadnought"], ["Ön Kapak", "Ladin (laminat)"], ["Arka ve Yanlar", "Maun (laminat)"], ["Klavye", "Merbau"], ["Perde Sayısı", "20"], ["Elektronik", "Yok"], ["Skala Uzunluğu", "643 mm"]]
    },
    {
        category: "akustik-gitar", brand: "Yamaha", name: "F310", level: "Başlangıç",
        minPrice: 6500, maxPrice: 8500, isFeatured: true,
        summary: "Türkiye'de ve dünyada en çok satan başlangıç akustik gitarlarından; dengeli sesi ve güvenilir yapısıyla klasikleşmiş.",
        description: "<p>Yamaha F310, onlarca yıldır gitar öğretmenlerinin ilk önerisidir. Ladin ön kapak ve meranti arka/yanlar, parlak ama dengeli bir ses verir. Biraz daha kısa skala uzunluğu sayesinde basması kolaydır.</p><p>Yamaha'nın kalite kontrolü sayesinde fabrikadan çıktığı haliyle rahat çalınır. Okul, kurs ve ev kullanımı için güvenilir bir seçimdir.</p>",
        pros: "Güvenilir Yamaha kalitesi\nBasması kolay kısa skala\nYaygın ve kolay bulunur",
        cons: "Laminat kapak\nBas frekanslar sınırlı",
        finish: "Natural",
        specs: [["Gövde Tipi", "Dreadnought"], ["Ön Kapak", "Ladin (laminat)"], ["Arka ve Yanlar", "Meranti (laminat)"], ["Klavye", "Ceviz"], ["Perde Sayısı", "20"], ["Elektronik", "Yok"], ["Skala Uzunluğu", "634 mm"]]
    },
    {
        category: "akustik-gitar", brand: "Yamaha", name: "FG800", level: "Başlangıç",
        minPrice: 9000, maxPrice: 12000,
        summary: "Masif ladin kapaklı, bu fiyat aralığında sesi en çok övülen akustik gitarlardan biri.",
        description: "<p>FG800'ün en büyük farkı masif (solid) ladin ön kapağıdır. Masif kapak, laminat kapağa göre daha canlı titreşir ve gitar çalındıkça sesi açılır, zenginleşir.</p><p>Yamaha'nın 'scalloped' kapak destek çubukları bas ve orta frekansları güçlendirir. Başlangıç fiyatında, bir üst seviyenin sesini sunar.</p>",
        pros: "Masif ladin kapak\nGüçlü bas ve projeksiyon\nFiyat/performans şampiyonu",
        cons: "Elektroniği yok (FGX800C versiyonu var)\nParlak cila parmak izi tutar",
        finish: "Natural",
        specs: [["Gövde Tipi", "Dreadnought"], ["Ön Kapak", "Masif ladin"], ["Arka ve Yanlar", "Nato / okoume"], ["Klavye", "Ceviz"], ["Perde Sayısı", "20"], ["Elektronik", "Yok"], ["Skala Uzunluğu", "650 mm"]]
    },
    {
        category: "akustik-gitar", brand: "Taylor", name: "114ce", level: "Orta",
        minPrice: 55000, maxPrice: 66000, isFeatured: true,
        summary: "Grand Auditorium gövde, kesik (cutaway) tasarım ve dahili ES-B elektronikle sahneye hazır elektro-akustik.",
        description: "<p>Taylor 114ce, markanın çok satan 100 serisinin elektro-akustik modelidir. Grand Auditorium gövde, dreadnought'a göre daha dengeli bir ses ve kucakta daha rahat bir oturuş sağlar.</p><p>Venedik tipi kesik, üst perdelere kolay erişim sunar. Dahili ES-B elektronik ve tuner sayesinde doğrudan amfiye veya ses masasına bağlanabilir.</p>",
        pros: "Çok rahat çalınan Taylor sapı\nSahne için dahili elektronik\nDengeli, net ses",
        cons: "Arka ve yanlar laminat\nFiyatı başlangıç için yüksek",
        finish: "Natural",
        specs: [["Gövde Tipi", "Grand Auditorium (kesik)"], ["Ön Kapak", "Masif Sitka ladini"], ["Arka ve Yanlar", "Sapele (laminat)"], ["Klavye", "Abanoz alternatifi (West African Crelicam)"], ["Perde Sayısı", "20"], ["Elektronik", "Taylor ES-B + tuner"], ["Skala Uzunluğu", "648 mm"]]
    },
    {
        category: "akustik-gitar", brand: "Martin", name: "D-28 Standard", level: "Profesyonel",
        minPrice: 170000, maxPrice: 210000,
        summary: "Akustik gitarın referans noktası: masif gül ağacı ve ladinle, 1931'den beri efsanevi Dreadnought sesi.",
        description: "<p>Martin D-28, sayısız kayıtta ve sahnede kullanılmış, akustik gitar dünyasının ölçü birimidir. Masif Doğu Hindistan gül ağacı arka/yanlar derin baslar ve parıltılı tizler üretir; masif Sitka ladini kapak ise güçlü bir projeksiyon sağlar.</p><p>Öne kaydırılmış X tipi kapak destekleri sesi daha da açar. Tamamen masif ağaçtan yapıldığı için yıllar geçtikçe sesi olgunlaşır.</p>",
        pros: "Tamamen masif ağaç\nEfsanevi derin ve güçlü ses\nÖmür boyu kullanılacak kalite",
        cons: "Çok yüksek fiyat\nElektroniği yok\nNem değişimlerine karşı bakım ister",
        finish: "Natural (parlak cila)",
        specs: [["Gövde Tipi", "Dreadnought"], ["Ön Kapak", "Masif Sitka ladini"], ["Arka ve Yanlar", "Masif Doğu Hindistan gül ağacı"], ["Klavye", "Abanoz"], ["Perde Sayısı", "20"], ["Elektronik", "Yok"], ["Skala Uzunluğu", "645 mm (25,4\")"]]
    },

    // ------------------------------------------------------------------ DİJİTAL PİYANO
    {
        category: "dijital-piyano", brand: "Yamaha", name: "P-145", level: "Başlangıç",
        minPrice: 22000, maxPrice: 27000, isFeatured: true,
        summary: "Yamaha'nın en uygun fiyatlı 88 tuş ağırlıklı dijital piyanosu; hafif, kompakt ve ilk piyano için ideal.",
        description: "<p>P-145, popüler P-45'in yerini alan yeni nesil giriş modelidir. GHC (Graded Hammer Compact) tuş mekanizması, pes tuşlarda daha ağır, tiz tuşlarda daha hafif bir dokunuş vererek akustik piyano hissini taklit eder.</p><p>Yaklaşık 11 kg ağırlığıyla kolayca taşınır. Yamaha'nın 'Smart Pianist' uygulamasıyla telefondan kontrol edilebilir.</p>",
        pros: "Uygun fiyatlı gerçek 88 ağırlıklı tuş\nHafif ve kompakt\nYamaha piyano sesi",
        cons: "Polifoni 64 nota ile sınırlı\nDahili hoparlörler zayıf",
        finish: "Siyah",
        specs: [["Tuş Sayısı", "88"], ["Tuş Mekanizması", "GHC (Graded Hammer Compact)"], ["Polifoni", "64"], ["Ses Sayısı", "10"], ["Hoparlör Gücü", "2 x 7 W"], ["Bluetooth", "Yok (uygulama USB ile)"], ["Ağırlık", "11,1 kg"]]
    },
    {
        category: "dijital-piyano", brand: "Casio", name: "Privia PX-S1100", level: "Başlangıç",
        minPrice: 27000, maxPrice: 33000,
        summary: "Dünyanın en ince dijital piyanolarından; şık tasarımı ve Bluetooth desteğiyle modern evler için.",
        description: "<p>PX-S1100, yalnızca birkaç santimetre derinliğiyle çok az yer kaplar. 'Smart Scaled Hammer Action' tuş mekanizması, bu incelikte bir cihaz için şaşırtıcı derecede gerçekçi bir his sunar.</p><p>Bluetooth ses bağlantısı sayesinde telefonunuzdaki şarkıları piyanonun hoparlörlerinden çalıp eşlik edebilirsiniz. Pille çalışabilmesi taşınabilirliği artırır.</p>",
        pros: "Çok ince ve şık\n192 nota polifoni\nBluetooth ses ve pil ile çalışma",
        cons: "Dokunmatik paneldeki tuşlar parmak izi tutar\nTuş hissi rakiplerine göre hafif",
        finish: "Beyaz",
        specs: [["Tuş Sayısı", "88"], ["Tuş Mekanizması", "Smart Scaled Hammer Action"], ["Polifoni", "192"], ["Ses Sayısı", "18"], ["Hoparlör Gücü", "2 x 8 W"], ["Bluetooth", "Ses + MIDI"], ["Ağırlık", "11,2 kg"]]
    },
    {
        category: "dijital-piyano", brand: "Roland", name: "FP-30X", level: "Orta",
        minPrice: 34000, maxPrice: 41000,
        summary: "SuperNATURAL piyano sesi ve PHA-4 tuşlarıyla kendi sınıfının en güçlü taşınabilir dijital piyanolarından.",
        description: "<p>FP-30X, Roland'ın SuperNATURAL modelleme teknolojisi sayesinde tuşlara basma şiddetine çok doğal tepki veren bir piyano sesi üretir. 256 nota polifoni, pedal kullanılan karmaşık parçalarda bile nota kesilmesini önler.</p><p>PHA-4 Standard tuş mekanizması, fildişi dokulu yüzeyi ve kaçış (escapement) hissiyle profesyonellerin de takdir ettiği bir mekaniktir. 11 W'lık hoparlörler küçük bir oda için fazlasıyla yeterlidir.</p>",
        pros: "Çok gerçekçi tuş hissi\nGüçlü hoparlörler\n256 polifoni ve Bluetooth MIDI/ses",
        cons: "Diğer taşınabilirlere göre ağır\nEkranı yok, ayarlar tuş kombinasyonlarıyla",
        finish: "Siyah",
        specs: [["Tuş Sayısı", "88"], ["Tuş Mekanizması", "PHA-4 Standard (kaçışlı)"], ["Polifoni", "256"], ["Ses Sayısı", "56"], ["Hoparlör Gücü", "2 x 11 W"], ["Bluetooth", "Ses + MIDI"], ["Ağırlık", "14,8 kg"]]
    },
    {
        category: "dijital-piyano", brand: "Kawai", name: "ES120", level: "Orta",
        minPrice: 34000, maxPrice: 40000,
        summary: "Kawai'nin konser kuyruklu piyanolarından örneklenen sesi ve sağlam tuş mekanizmasıyla piyanistlerin favorisi.",
        description: "<p>ES120, Kawai'nin Shigeru Kawai SK-EX konser kuyruklu piyanosundan kaydedilmiş seslerini kullanır. Harmonic Imaging teknolojisi, notalar arasındaki doğal geçişleri başarıyla yansıtır.</p><p>Responsive Hammer Compact tuş mekanizması, sağlam ve kontrollü bir his verir. Bluetooth MIDI ve ses desteği, öğrenme uygulamalarıyla kullanımı kolaylaştırır.</p>",
        pros: "Konser piyanosundan örneklenmiş ses\nSağlam ve kontrollü tuşlar\nBluetooth MIDI ve ses",
        cons: "Tuşlar bazılarına göre biraz gürültülü\nAksesuar (stand, pedal ünitesi) ayrı satılır",
        finish: "Siyah",
        specs: [["Tuş Sayısı", "88"], ["Tuş Mekanizması", "Responsive Hammer Compact"], ["Polifoni", "192"], ["Ses Sayısı", "25"], ["Hoparlör Gücü", "2 x 10 W"], ["Bluetooth", "Ses + MIDI"], ["Ağırlık", "12,5 kg"]]
    },
    {
        category: "dijital-piyano", brand: "Yamaha", name: "Clavinova CLP-735", level: "Profesyonel",
        minPrice: 110000, maxPrice: 135000,
        summary: "Yamaha CFX ve Bösendorfer Imperial kuyruklu piyano sesleri, GrandTouch-S tuşlar ve mobilya kabinle eve konser piyanosu.",
        description: "<p>Clavinova serisi, Yamaha'nın akustik piyanoya en yakın dijital piyano ailesidir. CLP-735, dünyanın en ünlü iki konser kuyruklu piyanosunun (Yamaha CFX ve Bösendorfer Imperial) seslerini barındırır.</p><p>GrandTouch-S tuş mekanizması kaçış hissi ve kademeli ağırlığıyla kuyruklu piyano tuşlarını taklit eder. Konsol kabin, üç pedal ve 2 x 30 W güçlü ses sistemi, salonda akustik piyano havası yaratır.</p>",
        pros: "Kuyruklu piyano kalitesinde ses\nÜç pedallı şık kabin\nGüçlü ses sistemi",
        cons: "Yüksek fiyat\nTaşınabilir değil",
        finish: "Kara ceviz",
        specs: [["Tuş Sayısı", "88"], ["Tuş Mekanizması", "GrandTouch-S (kaçışlı)"], ["Polifoni", "256"], ["Ses Sayısı", "38"], ["Hoparlör Gücü", "2 x 30 W"], ["Bluetooth", "Ses"], ["Ağırlık", "57 kg"]]
    },

    // ------------------------------------------------------------------ BATERİ
    {
        category: "bateri", brand: "Alesis", name: "Nitro Max", level: "Başlangıç",
        minPrice: 15000, maxPrice: 19000, isFeatured: true,
        summary: "File (mesh) derili 8 parça elektronik davul: uygun fiyatla sessiz ve gerçekçi pratik.",
        description: "<p>Nitro Max, bu fiyat aralığında file derili pedlar sunan nadir setlerden biridir. File deriler hem kauçuk pedlara göre çok daha sessizdir hem de sopaya akustik davula benzer bir geri tepme verir.</p><p>Modülde onlarca hazır set, metronom ve ders özellikleri bulunur. Bluetooth sayesinde telefondan şarkı çalıp eşlik etmek mümkündür.</p>",
        pros: "File derili pedlar\nBluetooth ile şarkıya eşlik\nÇok uygun fiyat",
        cons: "Zil pedlarının hissi zayıf\nRaf sistemi hafif, sert çalımda oynayabilir",
        finish: "Siyah",
        specs: [["Set Tipi", "Elektronik"], ["Parça Sayısı", "8"], ["Ped / Deri Tipi", "File (mesh)"], ["Hazır Set Sayısı", "32"], ["Ziller", "Hi-hat, crash, ride (ped)"], ["Bluetooth", "Var"], ["Bas Davul Çapı", "Pedal kulesi"]]
    },
    {
        category: "bateri", brand: "Yamaha", name: "DTX402K", level: "Başlangıç",
        minPrice: 20000, maxPrice: 25000,
        summary: "Yamaha'nın eğitim odaklı giriş seviyesi elektronik davulu; 10 ders modu ve sessiz bas davul pedalı.",
        description: "<p>DTX402K, özellikle yeni başlayanlar için tasarlanmış ders ve pratik özellikleriyle öne çıkar. Modüldeki eğitim modları ritim, tempo ve dinamik çalışmayı oyunlaştırır.</p><p>Sessiz bas davul pedalı ve kauçuk pedlar apartmanda kulaklıkla çalışmayı mümkün kılar. Yamaha Rec'n'Share uygulamasıyla kayıt yapılabilir.</p>",
        pros: "Eğitim modları\nSessiz bas davul pedalı\nYamaha güvenilirliği",
        cons: "Kauçuk pedlar mesh kadar sessiz değil\nTrampet tek bölgeli",
        finish: "Siyah",
        specs: [["Set Tipi", "Elektronik"], ["Parça Sayısı", "8"], ["Ped / Deri Tipi", "Kauçuk"], ["Hazır Set Sayısı", "10"], ["Ziller", "Hi-hat, crash, ride (ped)"], ["Bluetooth", "Yok (USB)"], ["Bas Davul Çapı", "Sessiz pedal ünitesi"]]
    },
    {
        category: "bateri", brand: "Roland", name: "TD-07KV", level: "Orta",
        minPrice: 45000, maxPrice: 55000, isFeatured: true,
        summary: "Roland V-Drums kalitesi: çift katlı file deriler, gerçekçi hi-hat ve profesyonel ses modülü.",
        description: "<p>TD-07KV, Roland'ın efsanevi V-Drums ailesinin kompakt üyesidir. Çift katlı file deriler, dinamik ve gerçekçi bir sopa tepkisi verir; trampet ped kenar vuruşlarını (rimshot) da algılar.</p><p>TD-07 modülü, Roland'ın üst seviye modüllerinden gelen sesleri barındırır. Bluetooth ses bağlantısı, dahili metronom ve koç (Coach) modları pratikleri verimli hale getirir.</p>",
        pros: "Roland V-Drums ses kalitesi\nÇift katlı file deriler\nSağlam raf sistemi",
        cons: "Bas davul pedalı sette yok, ayrıca alınmalı\nFiyatı giriş setlerine göre yüksek",
        finish: "Siyah",
        specs: [["Set Tipi", "Elektronik"], ["Parça Sayısı", "8"], ["Ped / Deri Tipi", "Çift katlı file (mesh)"], ["Hazır Set Sayısı", "25"], ["Ziller", "Hi-hat, crash, ride (ped)"], ["Bluetooth", "Var"], ["Bas Davul Çapı", "KD-10 file kick ped"]]
    },
    {
        category: "bateri", brand: "Pearl", name: "Roadshow 5 Parça", level: "Başlangıç",
        minPrice: 25000, maxPrice: 31000,
        summary: "Donanımı ve zilleriyle eksiksiz gelen akustik davul seti: kutudan çıkar, kur ve çalmaya başla.",
        description: "<p>Pearl Roadshow, yeni başlayan bir davulcunun ihtiyaç duyduğu her şeyi tek kutuda sunar: bas davul, trampet, iki rack tom, floor tom, hi-hat ve crash/ride zil, sehpalar, pedal ve tabure.</p><p>Kavak gövdeler parlak ve güçlü bir ses verir. Pearl'ün sağlam donanımı yıllarca dayanır; ileride ziller ve derileri yükselterek sesi geliştirmek mümkündür.</p>",
        pros: "Eksiksiz set (zil, sehpa, tabure)\nSağlam Pearl donanımı\nUygun fiyat",
        cons: "Stok ziller vasat\nAkustik olduğu için çok yüksek sesli",
        finish: "Red Wine (Kırmızı)",
        specs: [["Set Tipi", "Akustik"], ["Parça Sayısı", "5 davul + 3 zil"], ["Ped / Deri Tipi", "Kavak gövde, standart deri"], ["Hazır Set Sayısı", "-"], ["Ziller", "Hi-hat 14\", crash/ride 16\""], ["Bluetooth", "Yok"], ["Bas Davul Çapı", "22\""]]
    },
    {
        category: "bateri", brand: "Tama", name: "Imperialstar 5 Parça", level: "Orta",
        minPrice: 30000, maxPrice: 37000,
        summary: "Meinl HCS zilleri ve güçlü Tama donanımıyla rock'a hazır, sahne görünümlü akustik davul seti.",
        description: "<p>Tama Imperialstar, giriş seviyesinin bir adım üstünde yer alan, ciddi bir başlangıç ya da prova seti arayanlar için tasarlanmıştır. Kavak gövdeler, Tama'nın 'Accu-Tune' bas davul kasnaklarıyla güçlü ve dolgun bir ses verir.</p><p>Sette Meinl HCS zil paketi bulunur. Tama'nın 'Omni-Ball' tom tutucuları tomları istenen açıya kolayca ayarlamayı sağlar.</p>",
        pros: "Meinl HCS zillerle gelir\nGüçlü, dayanıklı donanım\nŞık sahne görünümü",
        cons: "Ağır donanım taşımayı zorlaştırır\nTrampet derisi yükseltme isteyebilir",
        finish: "Ahşap desen kaplama",
        specs: [["Set Tipi", "Akustik"], ["Parça Sayısı", "5 davul + 3 zil"], ["Ped / Deri Tipi", "Kavak gövde, standart deri"], ["Hazır Set Sayısı", "-"], ["Ziller", "Meinl HCS 14\" hi-hat, 16\" crash, 20\" ride"], ["Bluetooth", "Yok"], ["Bas Davul Çapı", "22\""]]
    }
];

const news = [
    {
        title: "Yeni Başlayanlar İçin İlk Gitar Nasıl Seçilir?",
        summary: "Akustik mi elektro mu, hangi bütçe, nelere dikkat etmeli? İlk gitarını seçerken bilmen gereken her şey.",
        content: "<p>İlk gitarı seçmek heyecan verici ama kafa karıştırıcı olabilir. Yanlış seçim, motivasyonu düşürüp çalışmayı bırakmaya bile neden olabilir. İşte dikkat etmen gereken temel noktalar:</p><h2>1. Hangi müziği çalmak istiyorsun?</h2><p>Şarkı eşliği, pop ve folk için akustik gitar; rock, blues ve metal için elektro gitar daha doğru bir başlangıçtır. Klasik müzik için ise naylon telli klasik gitarı düşünmelisin.</p><h2>2. Çalınabilirlik her şeyden önemli</h2><p>Tellerin klavyeye uzaklığı (aksiyon) yüksekse basmak zorlaşır ve parmaklar çabuk ağrır. Mümkünse gitarı mağazada dene ya da satın aldıktan sonra bir ustaya ayar yaptır.</p><h2>3. Bütçeni doğru belirle</h2><p>Çok ucuz gitarlar akort tutmaz ve çabuk bozulur. Yamaha F310, Cort AD810 veya Yamaha Pacifica 112V gibi kanıtlanmış modeller güvenli başlangıç noktalarıdır.</p><h2>4. Aksesuarları unutma</h2><p>Akort cihazı, pena, kılıf ve yedek tel ilk günden ihtiyacın olacak. Elektro gitar alıyorsan küçük bir amfi bütçesi de ayırmalısın.</p>"
    },
    {
        title: "Dijital Piyano Alırken Dikkat Edilmesi Gereken 5 Özellik",
        summary: "Tuş mekanizmasından polifoniye, dijital piyano alırken teknik terimleri anlaşılır şekilde açıklıyoruz.",
        content: "<p>Dijital piyano seçerken teknik özellik tablosu göz korkutucu olabilir. En önemli beş kritere birlikte bakalım:</p><h2>1. 88 tuş ve ağırlıklı mekanizma</h2><p>Gerçek piyano çalmayı öğrenmek istiyorsan 88 tuşlu ve ağırlıklı (hammer action) bir model şart. Kademeli (graded) mekanizmalarda pes tuşlar daha ağır, tiz tuşlar daha hafiftir.</p><h2>2. Polifoni</h2><p>Aynı anda çalabilen nota sayısıdır. Pedal kullanıldığında notalar üst üste biner; 128 ve üzeri polifoni rahat bir çalım için önerilir.</p><h2>3. Ses kaynağı</h2><p>Markalar ünlü kuyruklu piyanoları kaydederek (sampling) ya da modelleyerek ses üretir. Satın almadan önce kulaklıkla dinlemek en doğru yöntemdir.</p><h2>4. Pedal desteği</h2><p>Başlangıçta tek sustain pedalı yeterlidir, ancak ileri seviyede üç pedal desteği önem kazanır.</p><h2>5. Bağlantılar</h2><p>Bluetooth MIDI ve USB, öğrenme uygulamaları ve kayıt yazılımlarıyla kullanımı çok kolaylaştırır.</p>"
    },
    {
        title: "Akustik Davul mu, Elektronik Davul mu?",
        summary: "Apartmanda yaşıyorsan, bütçen sınırlıysa ya da sahneye çıkmak istiyorsan hangi davul sana uygun?",
        content: "<p>Davul çalmaya karar verdin ama önünde büyük bir seçim var: akustik mi, elektronik mi?</p><h2>Elektronik davulun avantajları</h2><ul><li>Kulaklıkla sessiz çalışma imkânı</li><li>Yüzlerce farklı davul sesi ve hazır set</li><li>Dahili metronom ve ders modları</li><li>Daha az yer kaplar</li></ul><h2>Akustik davulun avantajları</h2><ul><li>Doğal ve dinamik ses</li><li>Gerçek sahne deneyimi</li><li>Zil ve deri değiştirerek sesi şekillendirme</li></ul><h2>Sonuç</h2><p>Apartmanda yaşıyorsan file (mesh) derili bir elektronik set (örneğin Alesis Nitro Max veya Roland TD-07KV) en mantıklı seçimdir. Prova stüdyosu ya da müstakil bir evin varsa Pearl Roadshow gibi eksiksiz bir akustik setle başlayabilirsin.</p>"
    },
    {
        title: "Single Coil ve Humbucker Manyetik Arasındaki Fark",
        summary: "Elektro gitarın sesini belirleyen en önemli parça: manyetikler. Hangisi hangi müziğe uygun?",
        content: "<p>Elektro gitarların üzerindeki manyetikler (pickup), tellerin titreşimini elektrik sinyaline çevirir. İki temel türü vardır.</p><h2>Single Coil (Tek Bobin)</h2><p>Tek bir bobinden oluşur. Parlak, net ve 'çanlı' bir ses verir. Fender Stratocaster'ın karakteristik sesi buradan gelir. Dezavantajı, elektrik parazitine karşı hassas olup hafif bir uğultu yapabilmesidir.</p><h2>Humbucker (Çift Bobin)</h2><p>Ters yönde sarılmış iki bobinden oluşur ve parazit (hum) yok edilir. Daha kalın, sıcak ve güçlü bir ses verir. Gibson Les Paul'ün sesi bu manyetiklere dayanır; rock ve metal için idealdir.</p><h2>Karışık dizilimler</h2><p>Yamaha Pacifica 112V gibi HSS (humbucker + 2 single coil) dizilimli gitarlar iki dünyanın avantajlarını birleştirir ve yeni başlayanlar için çok yönlü bir seçenektir.</p>"
    },
    {
        title: "Enstrümanınızın Bakımı: Uzun Ömür İçin Basit İpuçları",
        summary: "Gitar, piyano ve davulunuzu yıllarca ilk günkü gibi kullanmak için düzenli yapmanız gerekenler.",
        content: "<p>Doğru bakım, enstrümanınızın hem sesini hem de değerini korur.</p><h2>Gitar</h2><ul><li>Telleri her 1-3 ayda bir değiştirin, çaldıktan sonra kuru bezle silin.</li><li>Ahşap gitarlar için ortam nemi %45-55 arasında olmalıdır; kaloriferin yanına koymayın.</li><li>Yılda bir kez bir ustaya genel ayar (setup) yaptırın.</li></ul><h2>Dijital piyano</h2><ul><li>Kullanılmadığında toz örtüsüyle kapatın.</li><li>Tuşları hafif nemli, yumuşak bir bezle silin; kimyasal temizleyici kullanmayın.</li></ul><h2>Davul</h2><ul><li>Derileri düzenli akort edin, ezilen derileri değiştirin.</li><li>Zilleri parmak iziyle oksitlenmemesi için temiz tutun.</li><li>Elektronik setlerde kabloları ezilmeyecek şekilde düzenleyin.</li></ul>"
    }
];

module.exports = { categoryDescriptions, brands, products, news };
