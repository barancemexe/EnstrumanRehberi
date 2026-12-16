// Canlı arama önerileri
// Sitedeki her arama kutusuna (name="q") bağlanır. Kullanıcı bir harf yazdığında
// GET /api/arama-onerileri?q=... isteği atılır ve gelen kategori / marka / ürün önerileri
// kutunun altındaki listede gösterilir. Böylece ürünün tam adını bilmek gerekmez.
//
// Klavye: ↓ ↑ öneriler arasında gezinir, Enter seçili öneriye gider, Esc listeyi kapatır.
(function () {
    "use strict";

    // Sunucudaki helpers/search.js ile aynı sadeleştirme: büyük/küçük harf ve Türkçe karakter fark etmez.
    // Her karakter tek karakterle değiştirildiği için uzunluk korunur (vurgulama için önemli).
    function fold(text) {
        return String(text).toLocaleLowerCase("tr")
            .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
            .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
            .replace(/[âà]/g, "a").replace(/[îì]/g, "i").replace(/[ûù]/g, "u");
    }

    // Metnin, aranan kelimelerle başlayan kısımlarını <mark> ile vurgular (DOM düğümü döner, HTML enjeksiyonu yok)
    function highlight(text, query) {
        const frag = document.createDocumentFragment();
        const folded = fold(text);
        const words = fold(query).split(/\s+/).filter(Boolean);
        const ranges = [];
        words.forEach(w => {
            let from = 0, i;
            while ((i = folded.indexOf(w, from)) !== -1) {
                const atWordStart = i === 0 || /[\s\-/(]/.test(folded[i - 1]);
                if (atWordStart) { ranges.push([i, i + w.length]); break; }
                from = i + 1;
            }
        });
        ranges.sort((a, b) => a[0] - b[0]);
        let pos = 0;
        ranges.forEach(([s, e]) => {
            if (s < pos) return;
            frag.appendChild(document.createTextNode(text.slice(pos, s)));
            const mark = document.createElement("mark");
            mark.textContent = text.slice(s, e);
            frag.appendChild(mark);
            pos = e;
        });
        frag.appendChild(document.createTextNode(text.slice(pos)));
        return frag;
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function attach(input) {
        const form = input.form;
        let box = null, items = [], active = -1, timer = null, controller = null, lastQuery = "";

        input.setAttribute("autocomplete", "off");
        input.setAttribute("role", "combobox");
        input.setAttribute("aria-autocomplete", "list");
        input.setAttribute("aria-expanded", "false");

        function position() {
            if (!box) return;
            const r = input.getBoundingClientRect();
            const width = Math.max(r.width, 340);
            const left = Math.min(r.left, window.innerWidth - width - 8);
            box.style.top = (r.bottom + window.scrollY + 6) + "px";
            box.style.left = (Math.max(8, left) + window.scrollX) + "px";
            box.style.width = width + "px";
        }

        function close() {
            if (box) box.remove();
            box = null; items = []; active = -1;
            input.setAttribute("aria-expanded", "false");
        }

        function setActive(i) {
            items.forEach(it => it.classList.remove("is-active"));
            active = i;
            if (items[i]) {
                items[i].classList.add("is-active");
                items[i].scrollIntoView({ block: "nearest" });
                input.setAttribute("aria-activedescendant", items[i].id);
            }
        }

        function section(title) {
            return el("div", "suggest-title", title);
        }

        function link(href, iconClass, main, sub, query, image) {
            const a = el("a", "suggest-item");
            a.href = href;
            a.id = "sg-" + Math.random().toString(36).slice(2, 9);
            a.setAttribute("role", "option");
            if (image !== undefined) {
                const thumb = el("span", "suggest-thumb");
                if (image) {
                    const img = el("img");
                    img.src = image; img.alt = ""; img.loading = "lazy";
                    thumb.appendChild(img);
                } else thumb.appendChild(el("i", "bi bi-music-note"));
                a.appendChild(thumb);
            } else {
                a.appendChild(el("span", "suggest-icon")).appendChild(el("i", "bi " + iconClass));
            }
            const body = el("span", "suggest-body");
            const strong = el("span", "suggest-main");
            strong.appendChild(highlight(main, query));
            body.appendChild(strong);
            if (sub) body.appendChild(el("span", "suggest-sub", sub));
            a.appendChild(body);
            return a;
        }

        function render(data) {
            close();
            box = el("div", "suggest-box");
            box.setAttribute("role", "listbox");
            const q = data.q;

            if (data.categories.length) {
                box.appendChild(section("Kategoriler"));
                data.categories.forEach(c => box.appendChild(link("/urunler?kategori=" + encodeURIComponent(c.slug), c.group ? "bi-diagram-3" : "bi-grid", c.name, c.group ? c.group : "Ana grup", q)));
            }
            if (data.brands.length) {
                box.appendChild(section("Markalar"));
                data.brands.forEach(b => box.appendChild(link("/marka/" + encodeURIComponent(b.slug), "bi-patch-check", b.name, "Marka", q)));
            }
            if (data.products.length) {
                box.appendChild(section("Ürünler"));
                data.products.forEach(p => box.appendChild(link("/urun/" + encodeURIComponent(p.slug), null, p.brand + " " + p.name, p.category + " · " + p.price, q, p.image || "")));
            }
            if (!data.categories.length && !data.brands.length && !data.products.length) {
                box.appendChild(el("div", "suggest-empty", "\"" + q + "\" için öneri bulunamadı. Enter ile tüm sitede arayın."));
            }
            const all = el("a", "suggest-all");
            all.href = "/urunler?q=" + encodeURIComponent(q);
            all.appendChild(document.createTextNode("\"" + q + "\" için tüm sonuçları gör "));
            all.appendChild(el("i", "bi bi-arrow-right"));
            box.appendChild(all);

            document.body.appendChild(box);
            items = [...box.querySelectorAll(".suggest-item, .suggest-all")];
            input.setAttribute("aria-expanded", "true");
            position();
        }

        async function load() {
            const q = input.value.trim();
            if (!q) return close();
            if (q === lastQuery && box) return;
            lastQuery = q;
            if (controller) controller.abort();          // önceki (eski) isteği iptal et
            controller = new AbortController();
            try {
                const res = await fetch("/api/arama-onerileri?q=" + encodeURIComponent(q), { signal: controller.signal, headers: { Accept: "application/json" } });
                if (!res.ok) return;
                const data = await res.json();
                if (input.value.trim() === data.q && document.activeElement === input) render(data);
            } catch (e) { /* iptal edilen istek veya bağlantı hatası: öneri gösterilmez */ }
        }

        input.addEventListener("input", () => {
            clearTimeout(timer);
            timer = setTimeout(load, 120);                // her tuşta değil, yazma durunca istek at
        });
        input.addEventListener("focus", () => { if (input.value.trim()) { lastQuery = ""; load(); } });
        input.addEventListener("keydown", (e) => {
            if (!box) return;
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((active + 1) % items.length); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setActive((active - 1 + items.length) % items.length); }
            else if (e.key === "Escape") { close(); }
            else if (e.key === "Enter" && active >= 0) { e.preventDefault(); window.location.href = items[active].href; }
        });
        input.addEventListener("blur", () => setTimeout(close, 150));   // tıklamanın işlenmesi için kısa gecikme
        window.addEventListener("resize", position);
        window.addEventListener("scroll", position, { passive: true });
        if (form) form.addEventListener("submit", close);
    }

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll('input[type="search"][name="q"]').forEach(input => {
            if (input.form && input.form.getAttribute("action") === "/urunler") attach(input);
        });
    });
})();
