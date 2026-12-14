// Haber ve duyurular: yeni çıkan aletler, markaların tarihçesi ve rehberler.
// Görseller markaların resmî sitelerinden alınmış ürün/ortam fotoğraflarıdır (public/img/products).

// Var olan rehber yazılarına kapak görseli (slug -> görsel yolu)
const images = {
    "yeni-baslayanlar-icin-ilk-gitar-nasil-secilir": "/static/img/products/cordoba-c5-4.jpg",
    "dijital-piyano-alirken-dikkat-edilmesi-gereken-5-ozellik": "/static/img/products/roland-fp-30x-2.jpg",
    "akustik-davul-mu-elektronik-davul-mu": "/static/img/products/roland-td-07kv-2.jpg",
    "single-coil-ve-humbucker-manyetik-arasindaki-fark": "/static/img/products/squier-classic-vibe-50s-stratocaster-3.png",
    "enstrumaninizin-bakimi-uzun-omur-icin-basit-ipuclari": "/static/img/products/martin-d-28-standard-3.jpg",
    "gitar-teli-nasil-secilir-kalinlik-malzeme-ve-kaplama-rehberi": "/static/img/products/daddario-exl110-2.png",
    "uflemeli-calgilara-baslarken-saksafon-klarnet-flut-ve-trompet": "/static/img/products/yamaha-yas-280-2.jpg"
};

const news = [
    {
        title: "Yeni Nesil: Fender Player II Serisi Raflarda",
        summary: "Fender'ın en çok satan Meksika üretimi serisi yenilendi: gül ağacı klavye geri döndü, yeni renkler ve Alnico V manyetikler geldi.",
        image: "/static/img/products/fender-player-ii-stratocaster-1.png",
        content: "<p>Fender, 2024'te en popüler serilerinden Player'ı <strong>Player II</strong> adıyla yeniledi. Stratocaster, Telecaster, Jazzmaster ve Precision/Jazz Bass modellerinden oluşan seri, uygun fiyatlı ama ciddi bir enstrüman arayanlar için tasarlandı.</p><h2>Neler değişti?</h2><ul><li>Bazı renklerde yeniden <strong>gül ağacı klavye</strong> kullanılmaya başlandı.</li><li>Sapın kenarları yuvarlatılarak daha rahat bir his sağlandı.</li><li>Alnico V single coil manyetikler daha net ve parlak bir ses veriyor.</li><li>Coral Red, Hialeah Yellow, Aquatone Blue gibi yeni renkler eklendi.</li></ul><p>Sitemizde Player II Stratocaster ve Player II Precision Bass modellerinin teknik özelliklerini inceleyebilirsiniz.</p>",
        sources: ["Fender - Player II Stratocaster | https://www.fender.com/products/player-ii-stratocaster", "Fender - Player II Precision Bass | https://www.fender.com/products/player-ii-precision-bass"]
    },
    {
        title: "Marshall: Bir Londra Müzik Dükkânından Rock'ın Sesine",
        summary: "1962'de Jim Marshall'ın davul dükkânında başlayan hikâye, rock müziğin en tanınmış amfi sesine dönüştü.",
        image: "/static/img/products/marshall-dsl20cr-2.jpg",
        content: "<p>Jim Marshall, 1960'larda Londra'da davul dersleri veren ve müzik aleti satan bir dükkân işletiyordu. Dükkâna gelen genç gitaristler, o dönemin amfilerinden daha güçlü ve daha 'kirli' bir ses istiyordu.</p><p>1962'de ilk Marshall amfisi JTM45 üretildi. Kısa sürede Jimi Hendrix, Eric Clapton ve Pete Townshend gibi isimlerin sahnelerinde yer aldı. Üst üste dizilmiş hoparlör kabinlerinden oluşan <strong>'Marshall duvarı'</strong> rock konserlerinin sembolü haline geldi.</p><p>Bugün Marshall, lambalı amfi geleneğini DSL serisi gibi ev ve sahne için uygun modellerle sürdürüyor. Sitemizdeki DSL20CR, 20 W'lık tam lambalı bir combo amfidir ve güç azaltma özelliğiyle evde de kullanılabilir.</p>",
        sources: ["Marshall - DSL20 Combo | https://www.marshall.com/mc/en/product/dsl20-combo"]
    },
    {
        title: "1623'ten Bugüne: İstanbul'da Doğan Zil Efsanesi Zildjian",
        summary: "Dünyanın en eski aile şirketlerinden Zildjian'ın hikâyesi Osmanlı İstanbul'unda başladı.",
        image: "/static/img/products/zildjian-a-custom-zil-seti-1.jpg",
        content: "<p>Zildjian'ın kuruluşu 1623 yılına, Osmanlı döneminde İstanbul'a dayanır. Avedis adlı bir simyacının geliştirdiği özel bronz alaşım, net ve güçlü sesli ziller üretmeyi sağladı. 'Zilciyan' (zil yapan) soyadı da buradan gelir.</p><p>Aile 1929'da ABD'ye taşınarak üretimi orada sürdürdü. Bugün Zildjian ziller caz, rock ve orkestra müziğinin standardıdır. İstanbul'daki zil yapım geleneği ise İstanbul Agop, Bosphorus gibi Türk markalarıyla yaşamaya devam ediyor.</p><h2>B20 bronz nedir?</h2><p>Kaliteli zillerin çoğu <strong>%80 bakır ve %20 kalaydan</strong> oluşan B20 bronzdan yapılır. Bu alaşım zile hem dayanıklılık hem de zengin, uzun süren bir ses kazandırır.</p>",
        sources: ["Zildjian - A Custom Cymbal Pack | https://zildjian.com/products/a-custom-cymbal-set"]
    },
    {
        title: "Evde Müzik Stüdyosu Kurmak: Ses Kartı, Mikrofon ve MIDI Klavye",
        summary: "Bilgisayarınızla profesyonel kayıt yapmak için ihtiyacınız olan üç temel ekipmanı anlatıyoruz.",
        image: "/static/img/products/focusrite-scarlett-2i2-4-nesil-1.png",
        content: "<p>Bugün bir dizüstü bilgisayar ve birkaç ekipmanla, birkaç on yıl önce sadece stüdyolarda mümkün olan kalitede kayıt yapılabiliyor.</p><h2>1. Ses kartı</h2><p>Bilgisayarın dahili ses kartı mikrofon ve gitar kaydı için uygun değildir. Focusrite Scarlett 2i2 gibi harici bir ses kartı, temiz mikrofon preamfisi ve gitar girişi sunar.</p><h2>2. Mikrofon</h2><p>Vokal ve akustik gitar için kardioid bir mikrofon yeterlidir. Shure SM58 dayanıklı ve affedici bir dinamik mikrofondur; sessiz bir odada condenser mikrofonlar daha detaylı bir kayıt verir.</p><h2>3. MIDI klavye</h2><p>Akai MPK Mini gibi bir MIDI klavye ile bilgisayardaki sanal piyano, davul ve synthesizer seslerini çalabilir, beat yapabilirsiniz.</p><p>Bu üçüne ek olarak bir çift kulaklık ve ücretsiz bir kayıt programı (DAW) ile ev stüdyonuz hazır.</p>",
        sources: ["Focusrite - Scarlett 2i2 | https://us.focusrite.com/products/scarlett-2i2", "Shure - SM58 | https://www.shure.com/en-US/products/microphones/sm58", "Akai Professional - MPK Mini MK3 | https://www.akaipro.com/mpk-mini-mk3/"],
        videoUrl: null
    },
    {
        title: "Modelleme Amfiler: Tek Kutuda Onlarca Klasik Ses",
        summary: "Boss Katana ve Fender Mustang gibi modelleme amfiler, lambalı amfi seslerini dijital olarak nasıl taklit ediyor?",
        image: "/static/img/products/boss-katana-50-mkii-2.jpg",
        content: "<p>Geleneksel amfiler tek bir karakter sunar: Fender'ın temiz sesi, Marshall'ın kirli sesi gibi. <strong>Modelleme amfiler</strong> ise bu ünlü amfilerin devrelerini dijital olarak taklit ederek hepsini tek bir kutuda sunar.</p><p>Boss Katana-50 MkII beş farklı amfi karakteri ve 60'tan fazla efekt içerir; güç kontrolüyle gece düşük seste bile dolgun bir ses verir. Fender Mustang LT25 ise renkli ekranı ve hazır ayarlarıyla en kolay kullanılan başlangıç amfilerinden biridir.</p><h2>Lambalı mı, modelleme mi?</h2><p>Lambalı amfiler dinamik ve sıcak bir tepki verir ama ağırdır ve bakım ister. Modelleme amfiler hafif, çok yönlü ve uygun fiyatlıdır; ev çalışması ve kayıt için çoğu zaman daha pratiktir.</p>",
        sources: ["Boss - Katana-50 MkII | https://www.boss.info/global/products/katana-50_mk2/", "Fender - Mustang LT25 | https://www.fender.com/products/mustang-lt25"]
    },
    {
        title: "Stratocaster'ın Hikâyesi: 1954'ten Bugüne Değişmeyen Tasarım",
        summary: "Leo Fender'ın tasarladığı Stratocaster, 70 yılı aşkın süredir neredeyse aynı şekliyle üretiliyor.",
        image: "/static/img/products/squier-classic-vibe-50s-stratocaster-1.png",
        content: "<p>Fender Stratocaster 1954'te piyasaya çıktığında, kontürlü (oyuklu) gövdesi, üç manyetiği ve tremolo köprüsüyle devrim niteliğindeydi. Gövdenin vücuda oturan kavisleri, o dönemin köşeli gitarlarına göre çok daha rahattı.</p><p>Buddy Holly, Jimi Hendrix, Eric Clapton, David Gilmour ve John Mayer gibi isimler Strat'ı efsaneleştirdi. Tasarımı bugün hâlâ neredeyse aynı şekilde üretiliyor ve dünyanın en çok kopyalanan gitar şeklidir.</p><p>Vintage havayı uygun fiyata yaşamak isteyenler için Squier Classic Vibe '50s Stratocaster, modern çalınabilirlik isteyenler için Fender Player II Stratocaster sitemizde inceleyebileceğiniz iki farklı yorumdur.</p>",
        sources: ["Squier - Classic Vibe '50s Stratocaster | https://www.fender.com/products/classic-vibe-50s-stratocaster", "Fender - Player II Stratocaster | https://www.fender.com/products/player-ii-stratocaster"]
    },
    {
        title: "Duyuru: Kataloğumuz 100 Ürünü Aştı",
        summary: "Yaylı çalgılar, gitarlar, efekt pedalları ve aksesuarlarla kataloğumuzu genişlettik. Marka dizinimiz de yayında!",
        image: "/static/img/products/esp-ltd-ec-256-3.png",
        content: "<p>Enstrüman Rehberi kataloğu artık <strong>100'ü aşkın ürünü</strong> kapsıyor. Telli, yaylı, tuşlu, vurmalı ve üflemeli çalgıların yanında amfi, efekt pedalı, stüdyo ekipmanı ve aksesuarlar da sitemizde.</p><ul><li>Her ürünün teknik özellik tablosu, artıları ve eksileri</li><li>Markaların resmî sitelerinden alınan ürün fotoğrafları</li><li>A'dan Z'ye <a href=\"/markalar\">marka dizini</a></li><li>3 ürüne kadar yan yana <a href=\"/karsilastir\">karşılaştırma</a></li></ul><p>Aradığınız bir model yoksa yorumlarda bize yazın, bir sonraki güncellemede ekleyelim.</p>",
        sources: []
    }
];

module.exports = { images, news };
