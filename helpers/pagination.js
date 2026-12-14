// Sayfalama: toplam kayıt sayısına göre sayfa linklerini üretir.
// Mevcut filtreleri (kategori, marka, fiyat ...) linklerde korur.

function paginate(req, total, perPage) {
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    const page = Math.min(Math.max(parseInt(req.query.sayfa) || 1, 1), totalPages);

    const urlFor = (n) => {
        const params = new URLSearchParams();
        for (const [key, value] of Object.entries(req.query)) {
            if (key === "sayfa") continue;
            [].concat(value).forEach(v => { if (v !== "") params.append(key, v); });
        }
        if (n > 1) params.set("sayfa", n);
        const qs = params.toString();
        return req.baseUrl + req.path + (qs ? "?" + qs : "");
    };

    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push({ number: i, url: urlFor(i), active: i === page });
    }

    return {
        page,
        perPage,
        total,
        totalPages,
        offset: (page - 1) * perPage,
        pages,
        prevUrl: page > 1 ? urlFor(page - 1) : null,
        nextUrl: page < totalPages ? urlFor(page + 1) : null
    };
}

module.exports = paginate;
