# Enstrüman Rehberi

Müzik aletleri (elektro gitar, akustik gitar, dijital piyano, bateri…) hakkında detaylı bilgi,
teknik özellik ve karşılaştırma sunan web sitesi. MYAZ470 İnternet ve Web Programlama dönem projesi.

## Çalıştırma

1. MySQL servisinin çalıştığından emin olun (Windows servisi: `MySQL84`, bilgisayar açılınca otomatik başlar).
2. **`Siteyi Baslat.bat`** dosyasına çift tıklayın. Tarayıcıda site açılır.
   - Komut satırından: `npm start` (veya kod değiştikçe otomatik yeniden başlatan `npm run dev`)
3. Site: <http://localhost:3000> · Yönetim paneli: <http://localhost:3000/admin>

İlk çalıştırmada veri tabanı (`enstruman_rehberi`), tablolar, roller, admin kullanıcısı ve kategoriler otomatik oluşturulur.
**Admin giriş bilgileri** `.env` dosyasındaki `ADMIN_EMAIL` ve `ADMIN_PASSWORD` satırlarındadır.

## Kullanılan teknolojiler

| Katman | Teknoloji |
|---|---|
| Sunucu | Node.js + Express 4 |
| Görünüm (View) | EJS şablonları + Bootstrap 5 |
| Veri tabanı | MySQL 8.4 + Sequelize (ORM) |
| Oturum | express-session + connect-session-sequelize (oturumlar MySQL'de) |
| Şifreleme | bcrypt |
| URL | slugify (`locale: "tr"`) |
| Dosya yükleme | multer |
| Zengin metin | CKEditor 5 |

## Klasör yapısı (MVC)

```
EnstrumanRehberi/
├── index.js                 → Uygulamanın giriş noktası: middleware sırası, route'lar, sunucuyu başlatma
├── .env                     → Gizli ayarlar (DB şifresi, session secret, admin bilgileri)
├── data/
│   ├── db.js                → Sequelize ile MySQL bağlantısı
│   └── createDatabase.js    → Veri tabanı yoksa CREATE DATABASE
├── models/                  → MODEL: Veri tabanı tabloları
│   ├── associations.js      → Tablolar arası ilişkiler (hasMany / belongsTo / belongsToMany)
│   ├── dummy-data.js        → İlk veriler (roller, admin, kategoriler)
│   └── user.js, product.js, category.js, brand.js, news.js, comment.js, visitor.js ...
├── controller/              → CONTROLLER: İsteği işleyen fonksiyonlar
│   ├── auth.js              → Giriş, kayıt, çıkış
│   ├── error.js             → 404 ve merkezi hata yönetimi
│   ├── site/                → Ziyaretçi sayfaları (ana sayfa, ürünler, haberler, galeri, site haritası ...)
│   └── admin/               → Yönetim paneli (CRUD işlemleri)
├── routes/                  → URL → controller eşleştirmeleri
│   ├── site.js  auth.js  admin.js
├── middleware/              → Her istekte araya giren fonksiyonlar
│   ├── config_Session.js    → Oturum ayarları
│   ├── csrf.js              → CSRF koruması
│   ├── isAuth.js            → Giriş yapılmış mı?
│   ├── authorize.js         → Rol yetkisi var mı? (Admin / Editör / Üye)
│   ├── visitorCounter.js    → Ziyaretçi sayacı + online kullanıcı
│   ├── locals.js            → Session bilgisini view'lara gönderir
│   ├── navigation.js        → Menüdeki kategoriler
│   └── upload.js            → multer görsel yükleme ayarları
├── helpers/                 → Yardımcı fonksiyonlar (slugfield, uniqueSlug, pagination, format ...)
├── views/                   → VIEW: EJS sayfaları
│   ├── partials/            → Ortak parçalar (header, footer, mesaj, sayfalama ...)
│   ├── site/  auth/  admin/
│   └── error.ejs
└── public/                  → Statik dosyalar (/static adresinden sunulur)
    ├── css/  js/  img/
    └── uploads/             → Yüklenen görseller
```

## Kriterlerin karşılıkları

| Kriter | Nerede? |
|---|---|
| Site Map | `controller/site/sitemap.js` → `/sitemap.xml` ve `/site-haritasi` |
| Ziyaretçi Sayacı | `middleware/visitorCounter.js` + `models/visitor.js` → footer ve admin paneli |
| Online Kullanıcı | `middleware/visitorCounter.js` (son 5 dk aktif oturumlar) |
| Duyuru-Haber | `models/news.js`, `controller/site/news.js`, `controller/admin/news.js` |
| Resim Galerisi | `models/galleryAlbum.js`, `galleryImage.js`, `controller/*/gallery.js` |
| Admin Panel + Yetkilendirme | `routes/admin.js`, `middleware/isAuth.js`, `middleware/authorize.js`, `models/role.js` |
| CSRF | `middleware/csrf.js` + formlardaki `<input type="hidden" name="_csrf">` |
| Slugify | `helpers/slugfield.js`, `helpers/uniqueSlug.js` |

## Admin girişi

Admin e-posta ve şifresi `.env` dosyasındaki `ADMIN_EMAIL` ve `ADMIN_PASSWORD` satırlarındadır.
Görmek için proje klasöründe PowerShell'de: `Select-String -Path .env -Pattern 'ADMIN_'`
Giriş adresi: <http://localhost:3000/admin> (giriş yapılmamışsa otomatik olarak giriş sayfasına yönlendirir).
Şifreyi değiştirmek için: Admin paneli → Kullanıcılar → kendi satırınızda Düzenle → Yeni Şifre.

## Kategori yapısı

Kategoriler iki seviyelidir (`categories.parentId`): 8 ana grup ve 48 alt kategori.
Telli (elektro, akustik, klasik gitar, bas, ukulele, mandolin, banjo, ud) · Yaylı (viyola, çello, keman, kontrbas) ·
Tuşlu (dijital piyano, MIDI klavye, taşınabilir klavye, synthesizer, akordeon, akustik piyano) ·
Vurmalı (bateri, zil, cajon, trampet, perküsyon, darbuka) · Üflemeli (saksafon, klarnet, flüt, trompet, mızıka, trombon) ·
Amfi ve Efekt (amfi, efekt pedalı) · Stüdyo ve Kayıt (ses kartı, mikrofon, kulaklık, stüdyo monitörü, mikser, kayıt cihazı) ·
Aksesuar ve Parçalar (gitar teli, pena, baget, kamış, akort cihazı, kapo, davul derisi, gitar manyetiği, çanta ve kılıf, stand).
Marka dizini: `/markalar` (A-Z), marka sayfası: `/marka/:slug`.
Ürünler alt kategorilere eklenir; ana grup seçilince altındaki tüm ürünler listelenir (`helpers/categoryTree.js`).

## Arama

Arama `controller/site/product.js` (list) ve `helpers/search.js` içindedir:
- Türkçe karakter duyarsız: "kayit" → Kayıt Cihazı, "mizika" → Mızıka (SQL'de `LOWER` + `'ı'→'i'` + `utf8mb4_0900_ai_ci`).
- Çoğul eki atılır: "gitarlar" → gitar, "pedallar" → pedal.
- Eşanlamlılar kelimeye ek seçenek olur: "davul" → davul + bateri, "akordiyon" → akordeon.
- Kelime başı eşleşme: "tel" → Gitar Teli bulunur, "Castelli" gibi metin içi eşleşmeler bulunmaz.
- Aşamalar: 1) ad/marka/kategori 2) + kısa açıklama 3) boşluk/tire yok sayılarak model kodu ("sm-58", "lespaul").
- Kategori grup adları da aranır: "yaylı", "Üflemeli", "aksesuar" (ürünün kategorisinin üst grubu, `category->parent` JOIN).
- Arama metni bir kategori adıyla birebir aynıysa o kategoriye geçilir ("elektro gitar", "Yaylı Çalgılar").
- Varsayılan sıralamada adı aranan kelimeyle başlayan ürünler önce gelir.
- **Canlı öneriler:** arama kutusuna her harf yazıldığında `GET /api/arama-onerileri?q=...` (JSON) çağrılır;
  kutunun altında kategori, marka ve ürün önerileri görselleriyle açılır (`public/js/search-suggest.js`).
  ↓ ↑ ile gezinilir, Enter ile seçilir, Esc ile kapanır. Büyük/küçük harf ve Türkçe karakter fark etmez.

## Üyelik, giriş ve şifremi unuttum

`controller/auth.js`, `routes/auth.js`, `views/auth/*.ejs`, `public/js/auth.js`:
- **Kayıt** (`/auth/register`): ad, soyad, e-posta, şifre, şifre tekrarı, kullanım koşulları onayı. Bilgiler `users`
  tablosuna yazılır (şifre bcrypt ile). Kayıttan sonra kullanıcı otomatik giriş yapar ve hoş geldin e-postası gönderilir.
- **Şifre göster/gizle:** şifre alanları gizli (`type="password"`) gelir; göz simgesi `type="text"` yapar
  (`views/partials/site/password-field.ejs`). Kayıtta şifre gücü, kurallar ve "şifreler eşleşiyor" anlık gösterilir.
- **Giriş** (`/auth/login`): "Beni hatırla" işaretliyse oturum 30 gün, değilse 24 saat sürer.
- **Şifremi unuttum** (`/auth/sifremi-unuttum`): e-postaya 60 dakika geçerli, tek kullanımlık bağlantı gider
  (`/auth/sifre-sifirla/:token`). Veri tabanında anahtarın kendisi değil SHA-256 özeti saklanır
  (`users.resetTokenHash`, `users.resetTokenExpires`). Kayıtlı olmayan e-postaya da aynı cevap verilir.
- **E-postalar:** proje yerelde çalıştığı için gerçek SMTP yerine `storage/mailbox/` klasörüne yazılır ve
  **`/posta-kutusu`** sayfasından okunur (sadece `NODE_ENV` production değilken). Gönderim kodu: `helpers/mailer.js`,
  şablonlar: `helpers/mailTemplates.js`. `.env` içinde `APP_URL` verilirse e-postadaki bağlantılar o adresi kullanır.

## Form doğrulama

Tüm formlar sunucu tarafında `helpers/validate.js` ile kontrol edilir (tarayıcıdaki `required`/`maxlength` atlatılabilir):
- **E-posta:** tek `@`, yerel kısımda harf/rakam ve `. _ % + -` (nokta ile başlayıp bitemez, `..` olamaz),
  alan adında harf/rakam/tire, uzantı en az 2 harf, en fazla 150 karakter. `ali@@x.com`, `.ali@x.com`, `ali@x.c` reddedilir.
- **Ad / soyad:** sadece harf (Türkçe dahil), kelimeler arasında boşluk, `'` veya `-`; 2-100 karakter.
- **Şifre:** en az 6 karakter, en fazla 72 bayt (bcrypt sınırı).
- **Metin alanları:** görünmeyen kontrol karakterleri reddedilir; tek satırlık alanlarda satır sonu olamaz;
  uzunluk sınırları veri tabanı sütunlarıyla aynıdır (`models/*.js` içindeki `STRING(n)`).
- **Adresler:** `http://` veya `https://` ile başlayan gerçek bir adres olmalı (`javascript:` reddedilir).
- **Yorum puanı:** tam olarak 1-5 arası bir rakam; **kategori ikonu:** `bi-...` biçiminde.

Kullanan dosyalar: `controller/auth.js`, `controller/admin/{user,brand,category,news,gallery,product}.js`,
`controller/site/product.js` (yorum).

## Örnek içerik (seed)

İlk kurulumda (ürün tablosu boşken) `models/dummy-data.js`, `models/seed-content.js` ve
`models/seed-content-extra.js`, `models/seed-content-brands.js`, `models/seed-content-more.js`,
`models/seed-content-mega.js`, `models/seed-content-store.js` dosyalarındaki verileri yükler:
157 marka, 48 kategoride 623 ürün, 14 haber ve duyuru (`seed-news-more.js`; kaynakça:
`seed-news-sources.js`, video: `seed-news-videos.js`) ve kategori başına bir galeri albümü.
Ana sayfadaki kaydırılabilir vitrin (carousel), kapak görseli olan en yeni 6 haberi gösterir.

Sonradan eklenen örnek içeriği var olan veri tabanına eklemek için: **`npm run seed`**
(sadece eksik kayıtları ekler, var olanlara dokunmaz).

- **Ürün fotoğrafları:** `public/img/products/<urun-slug>-1.jpg` ana görseldir, `-2`, `-3` ... ürün galerisine eklenir.
  Fotoğraflar markaların resmî sitelerinden ve yetkili satıcıların ürün sayfalarından alınmıştır
  (telif hakları ilgili markalara aittir, ders projesi amaçlı kullanılmaktadır).
- **Fiyatlar:** el ile eklenen 206 üründe yaklaşık fiyat aralığıdır; mağaza verisi olan 417 üründe
  Aralık 2026 tarihli gerçek satış ve liste fiyatıdır. Tümü admin panelinden düzenlenebilir.

### Mağaza verileri (doremusic)

`models/data/store-products.json`: doremusic (do-re.com.tr) ürün sayfalarındaki yapılandırılmış veriden
(ad, marka, satış/liste fiyatı, teknik özellikler, görsel, sayfa adresi) alınan 417 ürün. `models/seed-content-store.js`
bu dosyayı ürün kayıtlarına çevirir:
- Her mağaza ürününde ortalama 14 teknik özellik vardır. Mağaza sayfasında özelliği eksik olan ürünler (yaklaşık 100)
  üretici ve diğer satıcı sayfalarından elle tamamlandı; bulunamayan bilgi tahminle doldurulmadı.
- Mağazanın tanıtım metinleri kopyalanmaz; ürün özeti ve açıklaması teknik özelliklerden üretilir.
- Seviye (Başlangıç/Orta/Profesyonel) kategorideki fiyat sırasına göre belirlenir; 6'dan az ürünü olan
  kategorilerde ana grubun tamamıyla karşılaştırılır.
- Ürünün mağaza sayfası `products.storeUrl` alanında tutulur; ürün sayfasında "Mağaza sayfası" bağlantısı,
  kartlarda üstü çizili liste fiyatı gösterilir.
- Aynı ürünün renk/boyut tekrarları ve sitede zaten olan modeller aktarılmamıştır.
- Yeni alt kategoriler: Ud, Kontrbas, Akustik Piyano, Darbuka, Trombon.

### Bağlama ailesi (Sala Müzik)

`models/data/baglama-products.json`: Sala Müzik'in (İstanbul) Türkçe ürün sayfalarındaki "Teknik Özellikler"
listelerinden alınan 35 model (kısa sap, uzun sap, divan, cura, kopuz, sazbüş, elektro-akustik ve elektro bağlama).
`models/seed-content-baglama.js` bu dosyayı ürün kayıtlarına çevirir:
- Telli Çalgılar altında iki yeni kategori: **Bağlama** ve **Elektro Bağlama**; yeni markalar: Sala Müzik, Dest, Cümbüş.
- Özellikler: çalgı türü, tekne/göğüs/sap ağacı, burgular, tekne boyu, tel boyu, perde sayısı, elektronik, kutu içeriği.
- Fiyat: mağazanın USD fiyatı 1 USD = 51,2 TL (11 Aralık 2026 kuru) ile çevrilmiştir; açıklamada belirtilir.
- Artı/eksiler çalgı türünün yapısından (kısa/uzun sap, elektro, burgu tipi) üretilir; tanıtım metni kopyalanmaz.
- Fotoğraflar mağazanın ürün fotoğraflarıdır (`public/img/products/<urun-slug>-1..3.jpg`).
- Haberler: `models/seed-news-baglama.js` (bağlama duyurusu, bağlama seçim rehberi, cümbüş tarihçesi, özellik güncellemesi).

### Türk çalgıları (Sala Müzik)

`models/data/turk-calgilari.json` + `models/seed-content-turk.js`: 38 ürün, 8 yeni kategori (Kanun, Cümbüş, Lavta,
Kemençe, Ney, Zurna, Bendir, Türk Davulu) ve 4 yeni marka (Mustafa Sağlam, Miras, Ali Rıza Acar, Emin Percussion).
Özellikler ürün sayfalarındaki "Teknik Özellikler" ve ölçü bilgilerinden elle derlendi; fiyatlar bağlamadaki gibi
USD x 51,2 TL. Ürün sayfasındaki "Mağaza sayfası" bağlantısı mağaza adını adresten belirler (doremusic / Sala Müzik).

### Ziyaretçi sayacı ve botlar

`middleware/visitorCounter.js` arama motoru botlarını ve otomatik tarayıcıları (user-agent'ında bot, crawl, spider,
curl, wget ... geçen istekler) saymaz; böylece "Toplam ziyaret" ve "Şu an online" gerçek ziyaretçileri gösterir.
- Seed sadece ilgili tablolar **boşken** çalışır. Örnek içerik istenmiyorsa `.env` içinde `SEED_DEMO_CONTENT=false` yapın.
- Her şeyi baştan yüklemek için: MySQL Workbench'te `DROP DATABASE enstruman_rehberi;` çalıştırıp siteyi yeniden başlatın.

## Tasarım

- Renkler ve yazı tipleri `public/css/site.css` dosyasının başındaki `:root` değişkenlerinde tanımlıdır
  (mürekkep `--ink`, pirinç vurgu `--brass`, krem zemin `--paper`). Başlıklarda **Fraunces**, metinde **Inter** kullanılır.
- Bootstrap 5 altyapısı korunmuş, renkleri CSS değişkenleriyle özelleştirilmiştir.

## Hata ayıklama

- **Sunucu açılmıyor:** Konsoldaki mesajı okuyun. "Veri tabanına bağlanılamadı" → MySQL servisi çalışıyor mu, `.env` şifresi doğru mu?
- **Bir sayfada hata:** Konsolda `HATA:` ile başlayan satır hangi adreste, hangi dosyanın hangi satırında olduğunu gösterir.
- **SQL sorgularını görmek:** `.env` içinde `DB_LOGGING=true` yapıp yeniden başlatın.
- **Tablo yapısı / veriler:** MySQL Workbench → `enstruman_rehberi` şeması.
- **Model değişikliği tabloya yansımadı:** `.env` içinde `DB_SYNC_ALTER=true` yapıp bir kez çalıştırın.
