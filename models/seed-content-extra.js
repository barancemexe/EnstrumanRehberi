// Genişletilmiş katalog: kategori ağacı (ana gruplar + alt kategoriler), yeni markalar ve ürünler.
// Fiyatlar Türkiye için YAKLAŞIK aralıklardır. Görseller public/img/products/<urun-slug>-N.* dosyalarıdır.

// Ana gruplar ve altlarındaki kategoriler. Var olan 4 kategori de buraya bağlanır.
const categoryTree = [
    {
        name: "Telli Çalgılar", icon: "bi-music-note-beamed",
        description: "Tellerin titreşimiyle ses üreten çalgılar: gitarlar, bas gitar ve ukulele.",
        children: [
            { name: "Elektro Gitar", icon: "bi-lightning-charge" },
            { name: "Akustik Gitar", icon: "bi-music-note-beamed" },
            { name: "Klasik Gitar", icon: "bi-music-note", description: "Klasik gitar naylon telli, geniş saplı ve yumuşak sesli bir gitardır. Klasik müzik, flamenko, bossa nova ve gitar eğitimine başlangıç için en yaygın tercihtir.\nNaylon teller çelik tellere göre parmakları daha az acıtır; bu yüzden özellikle çocuklar ve yeni başlayanlar için uygundur. Ön kapakta sedir daha sıcak, ladin daha parlak bir ses verir." },
            { name: "Bas Gitar", icon: "bi-soundwave", description: "Bas gitar, gruptaki en kalın sesleri çalan ve ritim ile armoniyi birbirine bağlayan telli çalgıdır. Genellikle 4 tellidir ve gitardan bir oktav daha pes akort edilir.\nSkala uzunluğu (genellikle 34\") ve manyetik tipi sesi belirler: Precision (P) tipi manyetikler dolgun ve yumruklu, Jazz (J) tipi daha net ve parlak bir ses verir." },
            { name: "Ukulele", icon: "bi-music-note", description: "Ukulele, Hawaii kökenli 4 telli küçük bir gitardır. Küçük boyutu, naylon telleri ve kolay akorları sayesinde öğrenmesi en kolay telli çalgılardan biridir.\nBoyutları küçükten büyüğe soprano, konser, tenor ve bariton olarak sıralanır. Soprano en geleneksel, en parlak sesli ve en taşınabilir olanıdır." }
        ]
    },
    {
        name: "Yaylı Çalgılar", icon: "bi-music-note",
        description: "Teller üzerinde yay sürtülerek çalınan çalgılar.",
        children: [
            { name: "Viyola", icon: "bi-music-note", description: "Viyola, kemana benzeyen ama biraz daha büyük ve bir beşli daha pes akortlu yaylı çalgıdır. Sıcak, koyu ve kadifemsi sesiyle orkestra ve oda müziğinde iç sesleri taşır.\nViyola boyutları inç ile ölçülür (14\"-16,5\"); doğru boyut kol uzunluğuna göre seçilir. Notaları kemanın kullandığı sol anahtarı yerine çoğunlukla do (alto) anahtarıyla yazılır." },
            { name: "Çello", icon: "bi-music-note", description: "Çello (viyolonsel), oturarak ve dizler arasında tutularak çalınan büyük yaylı çalgıdır. İnsan sesine en yakın çalgı olarak anılır; geniş ses aralığıyla hem melodi hem bas partisi çalabilir.\nÇocuklar için 1/4, 1/2 ve 3/4 boyutları vardır; yetişkinler genellikle 4/4 kullanır. Yerde kaymaması için ucundaki metal çubuk (endpin) bir tutucuya oturtulur." },
            { name: "Keman", icon: "bi-music-note", description: "Keman, yaylı çalgılar ailesinin en küçük ve en tiz sesli üyesidir. Klasik müzikten Türk halk müziğine kadar çok geniş bir kullanım alanı vardır.\nÇocuklar için 1/16'dan 4/4'e kadar farklı boyutları bulunur; doğru boyut kol uzunluğuna göre seçilir. Başlangıç setleri genellikle keman, yay, reçine ve kutu ile birlikte satılır." }
        ]
    },
    {
        name: "Tuşlu Çalgılar", icon: "bi-music-note-list",
        description: "Klavye üzerinden çalınan piyanolar ve synthesizer'lar.",
        children: [
            { name: "Dijital Piyano", icon: "bi-music-note-list" },
            { name: "MIDI Klavye", icon: "bi-keyboard", description: "MIDI klavye kendi başına ses üretmez; bilgisayardaki müzik yazılımlarını (DAW) ve sanal enstrümanları çalmak için kullanılan bir kontrol cihazıdır. USB ile bağlanır ve genellikle güç kablosu gerektirmez.\n25 tuşlu modeller masa üstünde az yer kaplar ve beat yapımı için idealdir; 49-88 tuşlu modeller piyano çalmak isteyenler için daha uygundur." },
            { name: "Taşınabilir Klavye", icon: "bi-keyboard", description: "Taşınabilir klavyeler (org), yüzlerce enstrüman sesi, otomatik ritim eşlikleri ve ders özellikleri sunan hafif tuşlu çalgılardır. Genellikle 61 tuşludur ve pille de çalışabilir.\nTuşları ağırlıksız olduğu için piyano tekniği için değil; şarkı eşliği, müzik denemeleri ve çocukların müziğe başlaması için idealdir." },
            { name: "Synthesizer", icon: "bi-sliders", description: "Synthesizer (synth), sesi elektronik devreler veya yazılımla sıfırdan üreten tuşlu çalgıdır. Osilatör, filtre ve zarf (envelope) gibi bölümleri sayesinde neredeyse sınırsız ses tasarlanabilir.\nAnalog synth'ler sıcak ve dolgun, dijital synth'ler ise daha çeşitli ve karmaşık sesler üretir. Polifoni sayısı aynı anda kaç nota çalınabileceğini gösterir." }
        ]
    },
    {
        name: "Vurmalı Çalgılar", icon: "bi-record-circle",
        description: "Vurularak çalınan davullar ve perküsyon aletleri.",
        children: [
            { name: "Bateri", icon: "bi-record-circle" },
            { name: "Zil", icon: "bi-disc", description: "Ziller (cymbal) davul setinin parlak ve uzun süren seslerini veren bronz alaşımlı metal disklerdir. Hi-hat ritim tutar, crash vurgu yapar, ride ise ritim çizgisini taşır.\nB20 bronz (%80 bakır, %20 kalay) en kaliteli zil alaşımıdır. Türkiye, İstanbul'dan çıkan zil yapım geleneğiyle dünyanın en önemli zil üreticilerinden biridir." },
            { name: "Cajon", icon: "bi-box", description: "Cajon, üzerine oturularak çalınan, Peru kökenli kutu şeklinde bir perküsyon aletidir. Ön yüzeyin ortasına vurulunca bas davul, kenarlarına vurulunca trampet benzeri bir ses çıkar.\nİçindeki teller (snare) sayesinde 'cızırtılı' bir trampet sesi verir. Akustik konserler ve sokak müziği için taşınabilir bir 'mini bateri' gibidir." }
        ]
    },
    {
        name: "Üflemeli Çalgılar", icon: "bi-wind",
        description: "Hava üflenerek çalınan tahta ve bakır üflemeli çalgılar.",
        children: [
            { name: "Saksafon", icon: "bi-wind", description: "Saksafon, metal gövdeli olmasına rağmen tek kamışlı ağızlık kullandığı için tahta üflemeli çalgılar ailesinden sayılır. Caz, pop ve bando müziğinin vazgeçilmez enstrümanıdır.\nEn yaygın türleri soprano, alto, tenor ve baritondur. Yeni başlayanlara genellikle alto saksafon önerilir." },
            { name: "Klarnet", icon: "bi-wind", description: "Klarnet, tek kamışlı, silindirik gövdeli bir tahta üflemeli çalgıdır. Türk müziğinde (özellikle sol klarnet), klasik müzikte ve bandolarda çok yaygındır.\nÖğrenci modelleri dayanıklı reçine (ABS) gövdeli, profesyonel modeller ise grenadil ağacındandır." },
            { name: "Flüt", icon: "bi-wind", description: "Flüt, kamışsız, yandan üflenen bir üflemeli çalgıdır. Metal gövdeli olsa da tahta üflemeliler ailesindendir ve en tiz sesli üyelerden biridir.\nKapalı klapalı (covered) modeller yeni başlayanlar için daha kolaydır; offset G klapası ise sol el için daha rahat bir duruş sağlar." },
            { name: "Trompet", icon: "bi-megaphone", description: "Trompet, dudakların ağızlıkta titreştirilmesiyle çalınan, üç pistonlu bir bakır üflemeli çalgıdır. Caz, klasik müzik ve bandolarda parlak ve güçlü sesiyle öne çıkar.\nÖğrenci trompetleri genellikle Si bemol (Bb) akortludur ve sarı pirinç kalaklıdır." }
        ]
    },
    {
        name: "Aksesuar ve Parçalar", icon: "bi-tools",
        description: "Teller, penalar, bagetler, kamışlar, akort cihazları, kapolar ve amfiler.",
        children: [
            { name: "Gitar Teli", icon: "bi-bezier2", description: "Gitar telleri sesin karakterini doğrudan belirleyen ve düzenli değiştirilmesi gereken parçalardır. Elektro gitarda nikel kaplı çelik, akustik gitarda bronz, klasik gitarda naylon teller kullanılır.\nTel kalınlığı (gauge) en ince telin kalınlığıyla anılır: 10-46 gibi. İnce teller daha kolay basılır, kalın teller daha dolgun ses ve daha iyi akort dengesi sağlar." },
            { name: "Pena", icon: "bi-triangle", description: "Pena, telli çalgıları çalmak için kullanılan küçük, düz bir parçadır. Kalınlığı ve şekli sesi ve çalım hissini doğrudan etkiler.\nİnce penalar (0.50-0.73 mm) akor çalmak için, kalın penalar (1.0 mm ve üzeri) solo ve hızlı tek nota çalımı için tercih edilir." },
            { name: "Baget", icon: "bi-slash-lg", description: "Baget, davul ve zilleri çalmak için kullanılan çubuklardır. Genellikle hickory (ceviz ailesinden sert bir ağaç), akçaağaç veya meşe ağacından yapılır.\n7A ince ve hafif, 5A dengeli ve en yaygın, 5B ve 2B ise kalın ve güçlü vuruşlar içindir." },
            { name: "Kamış", icon: "bi-reception-4", description: "Kamış (reed), saksafon ve klarnet ağızlığına takılan, titreşerek sesi oluşturan ince kamış parçasıdır. Zamanla aşındığı için düzenli değiştirilmesi gerekir.\nSertlik numarası (1,5 - 5) arttıkça kamış sertleşir. Yeni başlayanlar genellikle 2 veya 2,5 numara ile başlar." },
            { name: "Akort Cihazı", icon: "bi-speedometer", description: "Akort cihazı (tuner), çalınan notanın frekansını ölçerek enstrümanın doğru akort edilmesini sağlar. Mandallı, pedal ve uygulama tipleri vardır.\nPedal tipi tunerlar sahnede sinyal yolunun üzerinde çalışır ve akort sırasında sesi kesebilir (mute)." },
            { name: "Kapo", icon: "bi-paperclip", description: "Kapo, gitarın sapına takılarak tüm telleri belirli bir perdede basan aparattır. Akor şeklini değiştirmeden şarkının tonunu yükseltmeye yarar.\nTek elle takılıp çıkarılabilen yaylı modeller sahnede en pratik olanlardır." }
        ]
    },
    {
        name: "Amfi ve Efekt", icon: "bi-speaker",
        description: "Elektro gitar ve bas için amfiler ve sesi şekillendiren efekt pedalları.",
        children: [
            { name: "Amfi", icon: "bi-speaker", description: "Amfi (amplifikatör), elektro gitar veya bas gitarın sinyalini güçlendirip hoparlörden duyulur hale getirir. Elektro gitarın sesinin büyük bölümü amfiden gelir.\nLambalı (valve) amfiler sıcak ve dinamik, transistörlü amfiler hafif ve dayanıklı, modelleme amfileri ise tek kutuda birçok klasik amfi ve efekt sesi sunar. Ev çalışması için 10-50 W yeterlidir." },
            { name: "Efekt Pedalı", icon: "bi-toggles", description: "Efekt pedalları gitar ile amfi arasına bağlanarak sesi değiştirir. Ayakla açılıp kapatıldıkları için sahnede şarkı içinde ses değiştirmek kolaydır.\nOverdrive ve distortion sesi kirletir, phaser ve chorus sese hareket katar, delay ve reverb ise yankı ve derinlik ekler. Pedal sırası sesi etkiler: genellikle önce kirletici, sonra modülasyon, en sonda delay/reverb gelir." }
        ]
    },
    {
        name: "Stüdyo ve Kayıt", icon: "bi-mic",
        description: "Evde müzik kaydı için ses kartları ve mikrofonlar.",
        children: [
            { name: "Ses Kartı", icon: "bi-usb-symbol", description: "Ses kartı (audio interface), mikrofon ve enstrüman sinyalini bilgisayara yüksek kalitede aktaran cihazdır. İçindeki mikrofon preamfisi, analog-dijital dönüştürücü ve kulaklık çıkışı sayesinde stüdyo kalitesinde kayıt yapılabilir.\nGiriş sayısı aynı anda kaç kaynak kaydedilebileceğini belirler: tek kişilik vokal + gitar kaydı için 2 giriş yeterlidir." },
            { name: "Mikrofon", icon: "bi-mic", description: "Mikrofonlar dinamik ve condenser olarak iki ana türe ayrılır. Dinamik mikrofonlar dayanıklıdır, güç istemez ve sahnede yüksek seslere dayanır; condenser mikrofonlar daha hassastır ve stüdyoda vokal ile akustik enstrüman kaydı için tercih edilir.\nKardioid (tek yönlü) mikrofonlar sadece önündeki sesi alır, böylece ortam gürültüsü ve geri besleme (feedback) azalır." }
        ]
    }
];

const brands = [
    { name: "Córdoba", country: "ABD / İspanya", website: "https://cordobaguitars.com", description: "Geleneksel İspanyol yapım tekniklerini uygun fiyatlı modellerle sunan klasik gitar ve ukulele markası." },
    { name: "Kala", country: "ABD", website: "https://kalabrand.com", description: "Dünyanın en çok satan ukulele markalarından; özellikle KA-15S modeli ile tanınır." },
    { name: "Stentor", country: "Birleşik Krallık", website: "https://www.stentor-music.com", description: "1895'ten beri öğrenci ve orta seviye yaylı çalgılar üreten İngiliz marka." },
    { name: "Korg", country: "Japonya", website: "https://www.korg.com", description: "Synthesizer, workstation ve akort cihazlarıyla tanınan Japon elektronik müzik aletleri üreticisi." },
    { name: "Arturia", country: "Fransa", website: "https://www.arturia.com", description: "Yaratıcı hibrit synthesizer'ları ve yazılım enstrümanlarıyla bilinen Fransız marka." },
    { name: "Meinl", country: "Almanya", website: "https://meinlpercussion.com", description: "Zil, cajon ve perküsyon aletlerinde dünyanın önde gelen markalarından." },
    { name: "Schlagwerk", country: "Almanya", website: "https://www.schlagwerk.com", description: "Almanya'da el yapımı cajon ve perküsyon aletleri üreten marka." },
    { name: "Vic Firth", country: "ABD", website: "https://vicfirth.com", description: "Dünyanın en çok satan baget markası; American Classic serisiyle standart haline gelmiştir." },
    { name: "Ernie Ball", country: "ABD", website: "https://www.ernieball.com", description: "Slinky gitar telleriyle efsaneleşmiş, aksesuar ve bas gitar da üreten Amerikan marka." },
    { name: "D'Addario", country: "ABD", website: "https://www.daddario.com", description: "Dünyanın en büyük tel üreticilerinden; gitar, yaylı ve üflemeli çalgılar için aksesuar üretir." },
    { name: "Elixir", country: "ABD", website: "https://elixirstrings.com", description: "Kaplamalı (coated) uzun ömürlü gitar telleriyle tanınan marka." },
    { name: "Dunlop", country: "ABD", website: "https://www.jimdunlop.com", description: "Tortex ve Jazz III penaları, efekt pedalları ve aksesuarlarıyla bilinen marka." },
    { name: "Kyser", country: "ABD", website: "https://kysermusical.com", description: "Tek elle takılan Quick-Change kapolarıyla tanınan Amerikan aksesuar markası." },
    { name: "Boss", country: "Japonya", website: "https://www.boss.info", description: "Roland'ın gitar odaklı markası; efekt pedalları, akort cihazları ve Katana amfileriyle bilinir." },
    { name: "Vandoren", country: "Fransa", website: "https://vandoren.fr", description: "1905'ten beri Paris'te klarnet ve saksafon kamışı ile ağızlık üreten marka." }
];

const products = [
    // ------------------------------------------------------------------ KLASİK GİTAR
    {
        category: "klasik-gitar", brand: "Yamaha", name: "C40", level: "Başlangıç", minPrice: 4000, maxPrice: 5500, isFeatured: true,
        summary: "Okullarda ve kurslarda en çok kullanılan başlangıç klasik gitarı; naylon telleri sayesinde parmakları acıtmaz.",
        description: "<p>Yamaha C40, uygun fiyatına rağmen düzgün akort tutan ve rahat çalınan bir klasik gitardır. Ladin ön kapağı parlak ve dengeli bir ses verir.</p><p>Naylon teller çelik tellere göre çok daha yumuşak olduğundan, gitara yeni başlayan çocuklar ve yetişkinler için ideal bir ilk enstrümandır.</p>",
        pros: "Çok uygun fiyat\nDayanıklı ve kolay bulunur\nYumuşak naylon teller", cons: "Laminat kapak\nSes hacmi sınırlı",
        finish: "Doğal (parlak)",
        specs: [["Gövde Tipi", "Klasik"], ["Ön Kapak", "Ladin (laminat)"], ["Arka ve Yanlar", "Meranti (laminat)"], ["Klavye", "Gül ağacı"], ["Skala Uzunluğu", "650 mm"], ["Tel Tipi", "Naylon"]]
    },
    {
        category: "klasik-gitar", brand: "Córdoba", name: "C5", level: "Orta", minPrice: 13000, maxPrice: 16000,
        summary: "Masif sedir kapaklı, geleneksel İspanyol tarzında el işçiliğiyle yapılmış sıcak sesli klasik gitar.",
        description: "<p>Córdoba C5, masif Kanada kızıl sediri ön kapağıyla sıcak, yumuşak ve dolgun bir ses verir. Maun arka ve yanlar sese derinlik katar.</p><p>Geleneksel İspanyol yapım tekniğiyle üretilir; çift yönlü sap ayar çubuğu sayesinde sap ayarı kolaydır. Başlangıç modelinden bir üst seviyeye geçmek isteyenler için çok iyi bir seçenektir.</p>",
        pros: "Masif sedir kapak\nSıcak ve dolgun ses\nİşçilik kalitesi yüksek", cons: "Elektroniği yok (C5-CE versiyonu var)\nSedir kapak kolay çizilir",
        finish: "Doğal (parlak)",
        specs: [["Gövde Tipi", "Klasik"], ["Ön Kapak", "Masif Kanada kızıl sediri"], ["Arka ve Yanlar", "Maun"], ["Klavye", "Pau ferro"], ["Skala Uzunluğu", "650 mm"], ["Tel Tipi", "Naylon (Aquila)"]]
    },

    // ------------------------------------------------------------------ BAS GİTAR
    {
        category: "bas-gitar", brand: "Yamaha", name: "TRBX174", level: "Başlangıç", minPrice: 11000, maxPrice: 14000,
        summary: "Hafif maun gövdesi ve PJ manyetik dizilimiyle hem dolgun hem net bas sesleri veren başlangıç bas gitarı.",
        description: "<p>TRBX174, ince sapı ve hafif gövdesiyle bas gitara yeni başlayanların rahatça çalabileceği bir enstrümandır. PJ manyetik dizilimi, Precision tipinin dolgunluğunu Jazz tipinin netliğiyle birleştirir.</p><p>24 perdeli klavyesi solo bas çalımına da imkân verir.</p>",
        pros: "Fiyatına göre çok yönlü PJ ses\nHafif ve rahat\n24 perde", cons: "Stok teller zayıf\nDonanım temel seviyede",
        finish: "Siyah",
        specs: [["Gövde Ağacı", "Maun"], ["Sap Ağacı", "Akçaağaç"], ["Klavye", "Gül ağacı"], ["Tel Sayısı", "4"], ["Perde Sayısı", "24"], ["Manyetik Dizilimi", "PJ"], ["Skala Uzunluğu", "864 mm (34\")"]]
    },
    {
        category: "bas-gitar", brand: "Fender", name: "Player II Precision Bass", level: "Orta", minPrice: 42000, maxPrice: 52000, isFeatured: true,
        summary: "1951'den beri pop ve rock'ın temeli olan Precision Bass sesi; kızılağaç gövde ve split single-coil manyetik.",
        description: "<p>Precision Bass, tarihte ilk seri üretilen elektro bas gitardır ve sayısız kayıtta kullanılmıştır. Player II modeli, dolgun ve 'yumruk gibi' P-bas sesini modern bir sap profiliyle sunar.</p><p>Tek manyetik ve basit kontroller (ses + ton) sayesinde kullanımı çok kolaydır; mikse her zaman iyi oturan bir bas sesi verir.</p>",
        pros: "Klasik ve mikse oturan P-bas sesi\nRahat Modern C sap\nSağlam Fender işçiliği", cons: "Tek manyetik sınırlı ses çeşitliliği\nAğır sayılır",
        finish: "Gümüş / gri",
        specs: [["Gövde Ağacı", "Kızılağaç"], ["Sap Ağacı", "Akçaağaç"], ["Klavye", "Gül ağacı"], ["Tel Sayısı", "4"], ["Perde Sayısı", "20"], ["Manyetik Dizilimi", "P (split single-coil, Alnico 5)"], ["Skala Uzunluğu", "864 mm (34\")"]]
    },

    // ------------------------------------------------------------------ UKULELE
    {
        category: "ukulele", brand: "Kala", name: "KA-15S", level: "Başlangıç", minPrice: 3000, maxPrice: 4200, isFeatured: true,
        summary: "Dünyanın en çok satan ukulelelerinden; maun gövdeli, sıcak sesli ve çok uygun fiyatlı soprano ukulele.",
        description: "<p>Kala KA-15S, mat maun gövdesi ve Aquila teliyle küçük boyutundan beklenmeyecek kadar dolgun bir ses verir. Hafif ve taşınabilir olması onu seyahat ve kamp için de ideal yapar.</p><p>Ukulelede akorlar 1-2 parmakla basılabildiği için birkaç günde ilk şarkıları çalmak mümkündür.</p>",
        pros: "Çok uygun fiyat\nSıcak maun sesi\nAquila Nylgut teller", cons: "Soprano boyutu büyük ellere dar gelebilir\nLaminat gövde",
        finish: "Mat maun",
        specs: [["Boyut", "Soprano"], ["Ön Kapak", "Maun (laminat)"], ["Arka ve Yanlar", "Maun (laminat)"], ["Klavye", "Gül ağacı"], ["Perde Sayısı", "12"], ["Tel", "Aquila Super Nylgut"]]
    },

    // ------------------------------------------------------------------ KEMAN
    {
        category: "keman", brand: "Stentor", name: "Student II Keman Seti", level: "Başlangıç", minPrice: 7500, maxPrice: 10000,
        summary: "Öğretmenlerin en çok önerdiği başlangıç kemanlarından; masif ladin kapak, abanoz klavye, yay ve kutuyla birlikte.",
        description: "<p>Stentor Student II, el oyması masif ağaçtan yapılmış bir öğrenci kemanıdır. Abanoz klavye ve burgular, bu fiyat aralığındaki birçok kemanda bulunan boyalı ağaç parçalardan çok daha dayanıklıdır.</p><p>Set; keman, yay, reçine ve hafif bir kutuyla gelir. Kuyruk takozundaki entegre ince akort vidaları akort etmeyi kolaylaştırır.</p>",
        pros: "Masif ağaç gövde\nAbanoz klavye ve burgular\nEksiksiz set", cons: "Fabrika telleri değiştirilmeli\nYay temel seviyede",
        finish: "Kahverengi vernik",
        specs: [["Boyut", "4/4 (1/16'dan 4/4'e seçenekler)"], ["Ön Kapak", "Masif ladin"], ["Arka ve Yanlar", "Masif akçaağaç"], ["Klavye", "Abanoz"], ["İnce Akort", "4 adet (entegre kuyruk takozu)"], ["Yay", "Ahşap, at kılı"], ["Kutu", "Hafif, reflektörlü"]]
    },

    // ------------------------------------------------------------------ SYNTHESIZER
    {
        category: "synthesizer", brand: "Korg", name: "minilogue xd", level: "Orta", minPrice: 28000, maxPrice: 34000,
        summary: "4 sesli analog polifonik synth; dijital çoklu motor, sekansör ve efektlerle sıcak analog sesi modern özelliklerle birleştirir.",
        description: "<p>minilogue xd, iki analog osilatörün yanına üçüncü bir dijital 'multi engine' ekleyerek analog sıcaklığını dijital çeşitlilikle birleştirir. 16 adımlı polifonik sekansör, delay, reverb ve modülasyon efektleri dahildir.</p><p>Her parametrenin kendi düğmesi olduğu için ses tasarımını öğrenmek için mükemmel bir enstrümandır.</p>",
        pros: "Gerçek analog ses\nHer parametreye fiziksel düğme\nDahili efekt ve sekansör", cons: "Slim (ince) tuşlar\nSadece 4 ses polifoni",
        finish: "Siyah / gümüş",
        specs: [["Tuş Sayısı", "37 (slim, velocity)"], ["Ses Motoru", "2 analog VCO + dijital multi engine"], ["Polifoni", "4"], ["Sekansör", "16 adım polifonik"], ["Efektler", "Modülasyon, reverb, delay"], ["Bağlantılar", "USB, MIDI, Sync, CV"]]
    },
    {
        category: "synthesizer", brand: "Arturia", name: "MicroFreak", level: "Başlangıç", minPrice: 14000, maxPrice: 18000,
        summary: "Dijital osilatörler ve analog filtreyi birleştiren, dokunmatik klavyeli deneysel hibrit synth.",
        description: "<p>MicroFreak, 17'den fazla osilatör modu ve analog filtresiyle şaşırtıcı derecede çeşitli sesler üretir. Hareketli parçası olmayan dokunmatik (kapasitif) klavyesi polifonik aftertouch destekler.</p><p>Uygun fiyatı ve küçük boyutuyla synth dünyasına girmek için yaratıcı bir başlangıç noktasıdır.</p>",
        pros: "Çok uygun fiyatlı hibrit synth\nPoli-aftertouch dokunmatik klavye\nGeniş osilatör seçenekleri", cons: "Dokunmatik klavyeye alışmak zaman alır\nKüçük ekran",
        finish: "Siyah / beyaz",
        specs: [["Tuş Sayısı", "25 (dokunmatik)"], ["Ses Motoru", "Dijital osilatör + analog filtre"], ["Polifoni", "4 (parafonik)"], ["Sekansör", "64 adım"], ["Efektler", "Yok (modülasyon matrisi var)"], ["Bağlantılar", "USB, MIDI, CV/Gate"]]
    },

    // ------------------------------------------------------------------ CAJON
    {
        category: "cajon", brand: "Meinl", name: "Headliner HCAJ1NT", level: "Başlangıç", minPrice: 4500, maxPrice: 6000,
        summary: "İçindeki ayarlanabilir tellerle net bir trampet sesi veren, uygun fiyatlı başlangıç cajonu.",
        description: "<p>Headliner HCAJ1NT, ön yüzeyin arkasındaki mikro sarmal çelik tellerle 'cızırtılı' trampet seslerini net biçimde verir. Tellerin gerginliği iki vida ile ayarlanabilir.</p><p>Silikon ayakları sayesinde zemin üzerinde titreşmez. Akustik gitar eşliği ve küçük sahneler için ideal bir başlangıç cajonudur.</p>",
        pros: "Uygun fiyat\nAyarlanabilir teller\nHafif ve taşınabilir", cons: "Bas sesi büyük cajonlara göre zayıf\nTaşıma çantası dahil değil",
        finish: "Doğal (Siam meşesi)",
        specs: [["Gövde", "Siam meşesi"], ["Vuruş Yüzeyi", "Siam meşesi"], ["Teller / Snare", "Ayarlanabilir sarmal çelik teller"], ["Boyutlar", "30 x 46 x 32 cm"], ["Ayarlanabilir", "Evet (2 vida)"]]
    },
    {
        category: "cajon", brand: "Schlagwerk", name: "CP404 2inOne", level: "Orta", minPrice: 8500, maxPrice: 10500,
        summary: "Çıkarılabilir trampet teli sistemiyle hem geleneksel hem trampetli çalınabilen, Almanya'da el yapımı cajon.",
        description: "<p>CP404 '2inOne', tek hareketle devreye alınıp çıkarılabilen spiral trampet telleri sayesinde iki farklı cajon gibi kullanılabilir. Telsiz modda geleneksel Peru cajonu, telli modda modern trampet cajonu sesi verir.</p><p>Kayın ağacı vuruş yüzeyi ve 8 katlı huş gövdesi dolgun bir bas ve net tizler sağlar.</p>",
        pros: "İki farklı ses karakteri\nAlman el işçiliği\nDolgun bas", cons: "Başlangıç modellerine göre pahalı\nGöreceli olarak ağır",
        finish: "Doğal (kayın / huş)",
        specs: [["Gövde", "8 katlı huş"], ["Vuruş Yüzeyi", "Kayın"], ["Teller / Snare", "Çıkarılabilir spiral teller (40 adet)"], ["Boyutlar", "30 x 30 x 50 cm"], ["Ayarlanabilir", "Evet (tek hareketle aç/kapa)"]]
    },

    // ------------------------------------------------------------------ SAKSAFON
    {
        category: "saksafon", brand: "Yamaha", name: "YAS-280", level: "Başlangıç", minPrice: 45000, maxPrice: 55000, isFeatured: true,
        summary: "Dünyada en çok önerilen öğrenci alto saksafonu; temiz entonasyon, kolay üflenen yapı ve parlak ses.",
        description: "<p>YAS-280, Yamaha'nın profesyonel saksafonlarındaki deneyimi öğrenci fiyatına taşır. Hafif yapısı ve doğru yerleştirilmiş klapaları sayesinde çocuklar ve yeni başlayanlar tarafından rahatça çalınır.</p><p>Yüksek F# ve ön F yardımcı klapaları, ileri seviye çalımda da işe yarar. 4C ağızlık ve kutuyla birlikte gelir.</p>",
        pros: "Mükemmel entonasyon\nHafif ve ergonomik\nYamaha dayanıklılığı", cons: "Ses rengi profesyonel modellere göre daha sınırlı\nFiyatı başlangıç için yüksek",
        finish: "Altın vernik",
        specs: [["Ton", "Mi bemol (Eb) alto"], ["Gövde Malzemesi", "Sarı pirinç"], ["Kaplama", "Altın vernik (S modeli gümüş)"], ["Klavye Ekstraları", "Yüksek F#, ön F"], ["Ağızlık", "Yamaha 4C"], ["Kılıf", "Sert kutu"]]
    },

    // ------------------------------------------------------------------ KLARNET
    {
        category: "klarnet", brand: "Yamaha", name: "YCL-255", level: "Başlangıç", minPrice: 22000, maxPrice: 28000,
        summary: "Dayanıklı ABS reçine gövdeli, ahşap klarnete yakın ses veren standart öğrenci Si bemol klarneti.",
        description: "<p>YCL-255, ahşap klarnetlerin iç yapısını taklit eden ABS reçine gövdesiyle nem ve sıcaklık değişimlerinden etkilenmez, çatlama riski yoktur. Bu da onu okul ve bando kullanımı için ideal kılar.</p><p>Gümüş kaplı klapaları ve Yamaha 4C ağızlığıyla temiz ve dengeli bir ses sunar.</p>",
        pros: "Çatlamaz, dayanıklı gövde\nTemiz entonasyon\nBakımı kolay", cons: "Ahşap klarnet kadar sıcak değil\nKamış ayrıca alınmalı",
        finish: "Siyah mat",
        specs: [["Ton", "Si bemol (Bb)"], ["Gövde Malzemesi", "ABS reçine"], ["Klavye Sistemi", "Boehm, 17 klapa 6 halka"], ["Anahtar Kaplaması", "Nikel / gümüş kaplama"], ["Ağızlık", "Yamaha 4C"], ["Kılıf", "Sert kutu"]]
    },

    // ------------------------------------------------------------------ FLÜT
    {
        category: "flut", brand: "Yamaha", name: "YFL-222", level: "Başlangıç", minPrice: 18000, maxPrice: 23000,
        summary: "Kapalı klapalı ve offset G mekanizmalı, nikel gümüş gövdeli Yamaha öğrenci flütü.",
        description: "<p>YFL-222, yeni başlayanların nefes kontrolünü kolayca geliştirebilmesi için tasarlanmış bir öğrenci flütüdür. Kapalı (covered) klapalar parmakların delikleri tam kapatma zorunluluğunu ortadan kaldırır.</p><p>Offset G klapası sol el için daha doğal bir duruş sağlar; çekme-kıvırma ton delikleri temiz bir ses verir.</p>",
        pros: "Yeni başlayanlar için kolay kapalı klapalar\nErgonomik offset G\nDayanıklı yapı", cons: "Açık klapalı modellere geçiş ileride gerekebilir\nSesi profesyonel flütler kadar zengin değil",
        finish: "Gümüş kaplama",
        specs: [["Ton / Tip", "Do (C) konser flütü"], ["Gövde Malzemesi", "Nikel gümüş"], ["Klapa Tipi", "Kapalı (covered)"], ["Offset G", "Var"], ["Ayak", "C ayağı"], ["Kılıf", "Sert kutu"]]
    },

    // ------------------------------------------------------------------ TROMPET
    {
        category: "trompet", brand: "Yamaha", name: "YTR-2330", level: "Başlangıç", minPrice: 20000, maxPrice: 26000,
        summary: "Monel pistonları ve iki parçalı kalağıyla bandolarda en çok kullanılan öğrenci trompetlerinden.",
        description: "<p>YTR-2330, dayanıklı monel alaşımlı pistonları sayesinde yıllarca sorunsuz çalışır. İki parçalı sarı pirinç kalak parlak ve dolgun bir ses verir.</p><p>Ayarlanabilir üçüncü piston tetiği entonasyonu düzeltmeyi kolaylaştırır. TR-11B4 ağızlık ve kutuyla birlikte gelir.</p>",
        pros: "Çok dayanıklı monel pistonlar\nKolay üflenir\nTemiz entonasyon", cons: "Ses karakteri öğrenci seviyesinde\nKutu ağır sayılır",
        finish: "Altın vernik",
        specs: [["Ton", "Si bemol (Bb)"], ["Bell Malzemesi", "Sarı pirinç (iki parça)"], ["Bell Çapı", "123 mm"], ["Piston", "Monel alaşım"], ["Bore", "11,65 mm (ML)"], ["Ağızlık", "TR-11B4"]]
    },

    // ------------------------------------------------------------------ GİTAR TELİ
    {
        category: "gitar-teli", brand: "Ernie Ball", name: "Regular Slinky 10-46", level: "Başlangıç", minPrice: 350, maxPrice: 500, isFeatured: true,
        summary: "Dünyanın en popüler elektro gitar teli takımlarından; parlak, dengeli ve bükmesi kolay.",
        description: "<p>Regular Slinky, Eric Clapton'dan John Mayer'a kadar birçok gitaristin kullandığı efsanevi bir tel takımıdır. Nikel kaplı çelik sargısı parlak ve dengeli bir ton verir.</p><p>10-46 kalınlığı, çoğu elektro gitarın fabrika ayarına uyan standart setidir.</p>",
        pros: "Parlak ve dengeli ses\nBükmesi kolay\nHer yerde bulunur", cons: "Kaplamasız, terle daha çabuk eskir",
        finish: "Yeşil paket",
        specs: [["Uygun Enstrüman", "Elektro gitar (6 tel)"], ["Kalınlık (Gauge)", "10-13-17-26-36-46"], ["Malzeme", "Nikel kaplı çelik, altıgen çekirdek"], ["Kaplama", "Yok"], ["Ton Karakteri", "Parlak, dengeli"], ["Paket", "1 takım"]]
    },
    {
        category: "gitar-teli", brand: "D'Addario", name: "EXL110", level: "Başlangıç", minPrice: 300, maxPrice: 450,
        summary: "Akort dengesi ve tutarlılığıyla bilinen, ABD'de üretilen klasik nikel sargılı elektro gitar teli.",
        description: "<p>EXL110, D'Addario'nun en çok satan elektro gitar telidir. Altıgen yüksek karbonlu çelik çekirdek üzerine nikel kaplı çelik sargı, parlak ve 'zilli' bir ses verir.</p><p>Teller çevreye duyarlı, korozyona dayanıklı paketlerde gelir; böylece raf ömrü uzundur.</p>",
        pros: "Tutarlı kalite\nİyi akort dengesi\nUygun fiyat", cons: "Kaplamalı tellere göre kısa ömür",
        finish: "Turuncu paket",
        specs: [["Uygun Enstrüman", "Elektro gitar (6 tel)"], ["Kalınlık (Gauge)", "10-13-17-26-36-46"], ["Malzeme", "Nikel kaplı çelik, altıgen çekirdek"], ["Kaplama", "Yok"], ["Ton Karakteri", "Parlak"], ["Paket", "1 takım"]]
    },
    {
        category: "gitar-teli", brand: "Elixir", name: "Nanoweb 80/20 Bronz 12-53", level: "Orta", minPrice: 700, maxPrice: 950,
        summary: "İnce kaplaması sayesinde normal tellerden 3-5 kat uzun ömürlü, parlak sesli akustik gitar teli.",
        description: "<p>Elixir Nanoweb, telin üzerini saran çok ince bir kaplama sayesinde ter, kir ve oksitlenmeye karşı korunur. Bu yüzden ses parlaklığını normal tellerden çok daha uzun süre korur.</p><p>80/20 bronz alaşım akustik gitarlarda canlı ve parlak bir ton verir; kaplama ayrıca parmak 'gıcırtısını' azaltır.</p>",
        pros: "Çok uzun ömür\nParmak gıcırtısı az\nPürüzsüz his", cons: "Normal tellerden pahalı\nKaplama hissini sevmeyenler var",
        finish: "Mor paket",
        specs: [["Uygun Enstrüman", "Akustik gitar (6 tel)"], ["Kalınlık (Gauge)", "12-16-24-32-42-53"], ["Malzeme", "80/20 bronz"], ["Kaplama", "Nanoweb"], ["Ton Karakteri", "Parlak, canlı"], ["Paket", "1 takım"]]
    },
    {
        category: "gitar-teli", brand: "D'Addario", name: "EJ45 Pro-Arté", level: "Başlangıç", minPrice: 350, maxPrice: 500,
        summary: "Klasik gitarcıların standart tercihi: normal gerginlikte, sıcak ve dengeli sesli naylon tel takımı.",
        description: "<p>Pro-Arté EJ45, klasik gitar için en çok kullanılan tel takımlarından biridir. Şeffaf naylon tiz teller ve gümüş kaplı bakır sargılı bas teller sıcak, dengeli bir ses verir.</p><p>Normal gerginlik, hem yeni başlayanlar için rahat bir basma hissi hem de yeterli ses hacmi sunar.</p>",
        pros: "Dengeli ve sıcak ses\nRahat normal gerginlik\nUygun fiyat", cons: "Naylon teller ilk günlerde çok esner (akort sık bozulur)",
        finish: "Kırmızı-siyah paket",
        specs: [["Uygun Enstrüman", "Klasik gitar"], ["Kalınlık (Gauge)", "Normal gerginlik"], ["Malzeme", "Naylon tiz, gümüş kaplı bakır bas"], ["Kaplama", "Yok"], ["Ton Karakteri", "Sıcak, dengeli"], ["Paket", "1 takım"]]
    },

    // ------------------------------------------------------------------ PENA
    {
        category: "pena", brand: "Dunlop", name: "Tortex Standard 1.0mm", level: "Başlangıç", minPrice: 40, maxPrice: 60,
        summary: "Mat yüzeyi kaymayı önleyen, dayanıklı ve parlak sesli dünyaca ünlü pena; kalınlığı renginden anlaşılır.",
        description: "<p>Tortex, kaplumbağa kabuğu penaların sesini ve hissini taklit etmek için geliştirilmiş özel bir malzemeden yapılır. Mat yüzeyi terli parmaklarda bile kaymayı önler.</p><p>Her kalınlık farklı renktedir: 1.0 mm mavi penalar hem akor hem solo için dengeli bir seçimdir.</p>",
        pros: "Kaymaz mat yüzey\nÇok dayanıklı\nRenk = kalınlık", cons: "Zamanla ucu aşınır",
        finish: "Mavi (1.0 mm)",
        specs: [["Malzeme", "Tortex (asetal)"], ["Kalınlık", "1.0 mm"], ["Şekil", "Standart (351 benzeri)"], ["Yüzey", "Mat, kaymaz"], ["Paket", "Tek / 12'li paket"]]
    },
    {
        category: "pena", brand: "Dunlop", name: "Tortex Jazz III", level: "Orta", minPrice: 45, maxPrice: 70,
        summary: "Küçük boyu ve sivri ucuyla hız ve hassasiyet isteyen solo gitaristlerin favorisi Jazz III şekli.",
        description: "<p>Jazz III şekli küçük gövdesi ve keskin ucu sayesinde tellerle temas noktasını tam kontrol etmeyi sağlar. Hızlı alternatif tutuş (alternate picking) ve solo çalımında çok popülerdir.</p><p>Tortex malzemesi parlak ve saldırgan bir atak verir.</p>",
        pros: "Hız ve hassasiyet\nNet nota ayrımı\nDayanıklı", cons: "Küçük boyut akor çalmada zor gelebilir",
        finish: "Yeşil (medium)",
        specs: [["Malzeme", "Tortex (asetal)"], ["Kalınlık", "Medium (~0.88 mm)"], ["Şekil", "Jazz III (küçük, sivri)"], ["Yüzey", "Mat, kaymaz"], ["Paket", "Tek / 6'lı paket"]]
    },

    // ------------------------------------------------------------------ BAGET
    {
        category: "baget", brand: "Vic Firth", name: "American Classic 5A", level: "Başlangıç", minPrice: 600, maxPrice: 900, isFeatured: true,
        summary: "Dünyanın en çok satan bageti: hickory ağacından, dengeli ağırlıkta, damla uçlu çok amaçlı baget.",
        description: "<p>American Classic 5A, her türde müzik için dengeli ağırlığı ve uzunluğuyla 'standart baget' kabul edilir. Hickory ağacı darbeleri emer ve elleri yormaz.</p><p>Damla (teardrop) uç zillerde net ve parlak bir ses verir. Her çift ağırlık ve ses perdesine göre eşleştirilir.</p>",
        pros: "Dengeli ve çok yönlü\nEşleştirilmiş çiftler\nDayanıklı hickory", cons: "Ahşap uç zamanla aşınır",
        finish: "Doğal vernik",
        specs: [["Ağaç", "Hickory"], ["Uç Tipi", "Ahşap, damla (teardrop)"], ["Uzunluk", "40,6 cm (16\")"], ["Çap", "1,45 cm (0,565\")"], ["Kaplama", "Vernik"]]
    },

    // ------------------------------------------------------------------ KAMIŞ
    {
        category: "kamis", brand: "Vandoren", name: "Traditional Alto Sax Kamışı", level: "Başlangıç", minPrice: 1300, maxPrice: 1800,
        summary: "İnce ucu ve sağlam omurgasıyla saf ve dolgun ses veren, klasik ve caz saksafoncuların standart kamışı.",
        description: "<p>Vandoren Traditional, Fransa'nın Var bölgesinde yetişen kamıştan üretilir. Çok ince ucu net artikülasyon, kalın gövdesi ise dolgun ve koyu bir ses sağlar.</p><p>Tüm seslerde iyi tepki verir; sertlik numarası 2'den 4'e kadar seçilebilir. Yeni başlayanlara 2 veya 2,5 önerilir.</p>",
        pros: "Tutarlı kalite\nTüm seslerde iyi tepki\nKoyu, dolgun ton", cons: "Doğal kamış, her kamış birebir aynı değildir\nNeme hassas",
        finish: "Doğal kamış",
        specs: [["Enstrüman", "Alto saksafon"], ["Malzeme", "Doğal kamış (Arundo donax)"], ["Sertlik", "2 - 4 arası seçenek"], ["Kesim", "Traditional (ince uç)"], ["Paket", "10'lu kutu"]]
    },

    // ------------------------------------------------------------------ AKORT CİHAZI
    {
        category: "akort-cihazi", brand: "Boss", name: "TU-3", level: "Orta", minPrice: 4000, maxPrice: 5200,
        summary: "Sahnelerin standart pedal tuneri: parlak 21 segmentli LED ekran, sessiz akort ve diğer pedallara güç verebilme.",
        description: "<p>TU-3, gitarın sinyal yoluna bağlanan bir pedal tunerdır. Pedala basınca ses kesilir (mute) ve seyirci akortu duymadan gitar akort edilir.</p><p>Yüksek parlaklık modu güneş altında bile okunur. Arkasındaki çıkıştan diğer BOSS pedallarına 9V güç dağıtabilir.</p>",
        pros: "Çok dayanıklı metal gövde\nSahnede kolay okunur\nSessiz (mute) akort", cons: "Mandallı tunerlara göre pahalı\nAyrı güç kaynağı veya pil gerekir",
        finish: "Beyaz",
        specs: [["Tip", "Pedal (kromatik)"], ["Mod", "Kromatik, gitar, bas, düz/bemol akort"], ["Doğruluk", "±1 cent"], ["Ekran", "21 segment LED"], ["Güç", "9V pil veya adaptör"]]
    },

    // ------------------------------------------------------------------ KAPO
    {
        category: "kapo", brand: "Kyser", name: "Quick-Change KG6", level: "Başlangıç", minPrice: 900, maxPrice: 1300,
        summary: "Tek elle saniyeler içinde takılıp çıkarılan, ABD'de üretilen dünyanın en popüler gitar kaposu.",
        description: "<p>Kyser Quick-Change, yaylı mekanizması sayesinde tek elle bir perdeden diğerine taşınabilir. Şarkı aralarında hızla ton değiştirmek için idealdir.</p><p>Kullanılmadığında gitarın kafasına takılarak saklanabilir. Ömür boyu garantilidir.</p>",
        pros: "Tek elle hızlı kullanım\nSağlam alüminyum gövde\nÖmür boyu garanti", cons: "Yay gerginliği ayarlanamaz\nKlasik gitarın geniş sapına uymaz (ayrı model var)",
        finish: "Siyah",
        specs: [["Uygun Enstrüman", "Akustik / elektro gitar (6 tel)"], ["Mekanizma", "Yaylı, tek el"], ["Malzeme", "Alüminyum"], ["Ağırlık", "~45 g"]]
    },

    // ------------------------------------------------------------------ AMFİ
    {
        category: "amfi", brand: "Boss", name: "Katana-50 MkII", level: "Orta", minPrice: 13000, maxPrice: 16500, isFeatured: true,
        summary: "5 amfi karakteri ve 60'tan fazla efektiyle ev çalışmasından küçük sahnelere kadar her işi gören modelleme amfi.",
        description: "<p>Katana-50 MkII, temiz, crunch, lead, brown ve akustik olmak üzere 5 farklı amfi karakteri sunar. Aynı anda 5 efekt kullanılabilir ve ayarlar 4 hafıza kanalına kaydedilebilir.</p><p>Güç kontrolü (0,5 W / 25 W / 50 W) sayesinde gece düşük seste bile 'açık amfi' sesi elde edilir. USB üzerinden doğrudan bilgisayara kayıt yapılabilir.</p>",
        pros: "Çok geniş ses ve efekt yelpazesi\nDüşük seste iyi ses\nUSB kayıt", cons: "Bazı ayarlar için yazılım gerekir\n12\" hoparlör yüksek sesli gruplarda yetersiz kalabilir",
        finish: "Siyah",
        specs: [["Güç", "50 W (0,5 / 25 W ayarlanabilir)"], ["Hoparlör", "1 x 12\""], ["Amfi Modelleri", "5 karakter (x2 varyasyon)"], ["Efektler", "60+ efekt, aynı anda 5"], ["Bağlantılar", "Kulaklık/kayıt çıkışı, USB, AUX IN"], ["Ağırlık", "11,6 kg"]]
    },
    {
        category: "amfi", brand: "Fender", name: "Mustang LT25", level: "Başlangıç", minPrice: 7500, maxPrice: 9500,
        summary: "Renkli ekranı ve 30 hazır ayarıyla en kolay kullanılan başlangıç modelleme amfilerinden.",
        description: "<p>Mustang LT25, 20 amfi modeli ve 25 efekti tek bir küçük kutuda sunar. Renkli ekranı sayesinde hazır ses ayarları arasında gezinmek çok kolaydır.</p><p>8\" hoparlörü ev çalışması için yeterlidir; kulaklık çıkışı ve USB kayıt desteği vardır.</p>",
        pros: "Kullanımı çok kolay\nUygun fiyat\nRenkli ekran ve hazır ayarlar", cons: "8\" hoparlör sınırlı bas\nYüksek ses gerektiren ortamlar için zayıf",
        finish: "Siyah",
        specs: [["Güç", "25 W"], ["Hoparlör", "1 x 8\""], ["Amfi Modelleri", "20"], ["Efektler", "25"], ["Bağlantılar", "Kulaklık, USB, AUX IN"], ["Ağırlık", "~7 kg"]]
    }
];

const news = [
    {
        title: "Gitar Teli Nasıl Seçilir? Kalınlık, Malzeme ve Kaplama Rehberi",
        summary: "10-46 ne demek, kaplamalı tel alınır mı, klasik gitara çelik tel takılır mı? Gitar teli seçerken bilmen gerekenler.",
        content: "<p>Doğru tel seçimi gitarın sesini ve çalım rahatlığını ilk günkü kadar etkiler.</p><h2>Kalınlık (gauge)</h2><p>Tel takımları en ince ve en kalın telin kalınlığıyla anılır. Elektro gitarda 9-42 çok hafif, 10-46 standart, 11-49 ise kalın sayılır. İnce teller kolay basılır, kalın teller daha dolgun ses ve daha iyi akort dengesi verir.</p><h2>Malzeme</h2><ul><li><strong>Elektro gitar:</strong> nikel kaplı çelik (Ernie Ball Regular Slinky, D'Addario EXL110)</li><li><strong>Akustik gitar:</strong> 80/20 bronz veya fosfor bronz (Elixir Nanoweb)</li><li><strong>Klasik gitar:</strong> naylon (D'Addario EJ45)</li></ul><h2>Kaplamalı teller</h2><p>Elixir gibi kaplamalı teller daha pahalıdır ama 3-5 kat uzun ömürlüdür. Az çalıyorsan veya elin çok terliyorsa kaplamalı tel ekonomik bir seçim olabilir.</p><p><strong>Önemli:</strong> Klasik gitara asla çelik tel takılmamalıdır; sap bu gerilime göre tasarlanmamıştır ve kalıcı hasar oluşabilir.</p>"
    },
    {
        title: "Üflemeli Çalgılara Başlarken: Saksafon, Klarnet, Flüt ve Trompet",
        summary: "Hangi üflemeli çalgı sana uygun? Öğrenme zorluğu, bakım ve bütçe açısından dört popüler enstrümanı karşılaştırıyoruz.",
        content: "<p>Üflemeli çalgılar nefes kontrolü ve dudak tekniği gerektirdiği için başlangıçta biraz sabır ister, ama karşılığında çok etkileyici bir ses sunar.</p><h2>Saksafon</h2><p>İlk sesi çıkarmak kolaydır; caz ve pop için idealdir. Yeni başlayanlara alto saksafon (örneğin Yamaha YAS-280) önerilir. Kamış düzenli olarak değiştirilmelidir.</p><h2>Klarnet</h2><p>Saksafona göre biraz daha zor üflenir ama daha hafif ve uygun fiyatlıdır. Reçine gövdeli öğrenci klarnetleri (Yamaha YCL-255) çatlamaz ve bakımı kolaydır.</p><h2>Flüt</h2><p>Kamışsızdır; ilk sesi çıkarmak birkaç gün sürebilir. Kapalı klapalı modeller (Yamaha YFL-222) başlangıç için daha kolaydır.</p><h2>Trompet</h2><p>Dudak titreşimiyle çalınır, güçlü bir nefes ister. Bando ve caz için popülerdir.</p><p>Hangisini seçersen seç, ilk aylarda bir öğretmenden ders almak yanlış tekniklerin yerleşmesini önler.</p>"
    }
];

// "Aksesuar ve Parçalar" menüde her zaman en sonda görünsün
categoryTree.sort((x, y) => (x.name === "Aksesuar ve Parçalar") - (y.name === "Aksesuar ve Parçalar"));

module.exports = { categoryTree, brands, products, news };
