// Yönlendirme yardımcıları

// Sadece kendi sitemizin içindeki adreslere yönlendirmeye izin verir.
// "/urunler" geçerli, "https://kotu-site.com" veya "//kotu-site.com" geçersiz (Open Redirect açığı).
function safeUrl(url, fallback = "/") {
    if (typeof url === "string" && url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/\\")) {
        return url;
    }
    return fallback;
}

// Formu gönderen sayfaya geri dönmek için Referer başlığını kullanır.
function backUrl(req, fallback = "/") {
    try {
        const ref = new URL(req.get("referer"));
        if (ref.host === req.get("host")) return ref.pathname + ref.search;
    } catch (e) { /* referer yok ya da geçersiz */ }
    return fallback;
}

module.exports = { safeUrl, backUrl };
