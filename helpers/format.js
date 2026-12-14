// View'larda (EJS) kullanılan biçimlendirme fonksiyonları.
// middleware/locals.js ile res.locals'a eklenir, böylece her sayfadan erişilir.

function formatPrice(value) {
    if (value === null || value === undefined || value === "") return "-";
    return new Intl.NumberFormat("tr-TR").format(value) + " ₺";
}

function priceRange(min, max) {
    if (min && max && min !== max) return `${formatPrice(min)} - ${formatPrice(max)}`;
    if (min || max) return formatPrice(min || max);
    return "Fiyat bilgisi yok";
}

function formatDate(date) {
    if (!date) return "";
    return new Date(date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

function formatDateTime(date) {
    if (!date) return "";
    return new Date(date).toLocaleString("tr-TR", { dateStyle: "medium", timeStyle: "short" });
}

// "Artılar" gibi her satırı bir madde olan metni diziye çevirir
function lines(text) {
    return String(text || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
}

module.exports = { formatPrice, priceRange, formatDate, formatDateTime, lines };
