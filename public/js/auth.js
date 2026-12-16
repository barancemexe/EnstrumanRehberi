// Giriş / kayıt / şifre sıfırlama sayfalarındaki küçük etkileşimler.
// Bunlar sadece kullanıcıya kolaylıktır; asıl doğrulama sunucuda yapılır (helpers/validate.js).
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {

        // 1) Şifreyi göster / gizle: göz simgesine basınca alanın türü password <-> text arasında değişir
        document.querySelectorAll("[data-password-toggle]").forEach(btn => {
            const input = document.getElementById(btn.dataset.passwordToggle);
            if (!input) return;
            btn.addEventListener("click", () => {
                const show = input.type === "password";
                input.type = show ? "text" : "password";
                btn.setAttribute("aria-pressed", String(show));
                btn.setAttribute("aria-label", show ? "Şifreyi gizle" : "Şifreyi göster");
                btn.title = show ? "Şifreyi gizle" : "Şifreyi göster";
                btn.querySelector("i").className = show ? "bi bi-eye-slash" : "bi bi-eye";
                input.focus();
            });
        });

        // 2) Şifre gücü ve kurallar listesi
        const strengthInput = document.querySelector("[data-strength-input]");
        const meter = document.querySelector("[data-strength-meter]");
        const rules = document.querySelector("[data-password-rules]");
        const LABELS = ["", "Zayıf", "Orta", "İyi", "Güçlü"];
        function score(pw) {
            const checks = {
                length: pw.length >= 6,
                letter: /[a-zçğıöşü]/i.test(pw),
                digit: /\d/.test(pw),
                strong: pw.length >= 10 && (/[A-ZÇĞİÖŞÜ]/.test(pw) || /[^A-Za-z0-9çğıöşüÇĞİÖŞÜ]/.test(pw))
            };
            let s = 0;
            if (pw.length) s = 1;
            if (checks.length && (checks.letter || checks.digit)) s = 2;
            if (checks.length && checks.letter && checks.digit) s = 3;
            if (s === 3 && checks.strong) s = 4;
            return { s, checks };
        }
        if (strengthInput && meter) {
            const update = () => {
                const { s, checks } = score(strengthInput.value);
                meter.dataset.level = String(s);
                meter.querySelector("em").textContent = LABELS[s];
                if (rules) rules.querySelectorAll("[data-rule]").forEach(li => li.classList.toggle("ok", !!checks[li.dataset.rule]));
            };
            strengthInput.addEventListener("input", update);
            update();
        }

        // 3) Şifre tekrarı eşleşiyor mu?
        const again = document.querySelector("[data-match]");
        const hint = document.querySelector("[data-match-hint]");
        if (again && hint) {
            const first = document.getElementById(again.dataset.match);
            const update = () => {
                if (!again.value) { hint.textContent = ""; hint.className = "match-hint"; return; }
                const same = again.value === first.value;
                hint.textContent = same ? "Şifreler eşleşiyor" : "Şifreler eşleşmiyor";
                hint.className = "match-hint " + (same ? "ok" : "bad");
                again.setCustomValidity(same ? "" : "Şifreler eşleşmiyor");
            };
            again.addEventListener("input", update);
            first.addEventListener("input", update);
        }

        // 4) Koşullar penceresindeki "Kabul ediyorum" butonu onay kutusunu işaretler
        document.querySelectorAll("[data-accept-terms]").forEach(btn => btn.addEventListener("click", () => {
            const box = document.getElementById("terms");
            if (box) box.checked = true;
        }));

        // 5) Tarayıcı doğrulaması: hatalı alanları kırmızı çerçeveyle gösterir (Bootstrap was-validated)
        document.querySelectorAll("[data-auth-form]").forEach(form => {
            form.addEventListener("submit", (e) => {
                if (!form.checkValidity()) {
                    e.preventDefault();
                    form.classList.add("was-validated");
                    const firstInvalid = form.querySelector(":invalid");
                    if (firstInvalid) firstInvalid.focus();
                } else {
                    const btn = form.querySelector('button[type="submit"]');
                    if (btn) { btn.disabled = true; btn.insertAdjacentHTML("afterbegin", '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>'); }
                }
            });
        });
    });
})();
