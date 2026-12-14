// Yönetim paneli etkileşimleri
document.addEventListener("DOMContentLoaded", () => {
    // 1) Silme onayı: data-confirm özelliği olan formlar gönderilmeden önce sorulur
    document.querySelectorAll("form[data-confirm]").forEach(form => {
        form.addEventListener("submit", (e) => {
            if (!confirm(form.dataset.confirm)) e.preventDefault();
        });
    });

    // 2) Görsel seçilince önizleme göster
    document.querySelectorAll("input[type=file][data-preview]").forEach(input => {
        input.addEventListener("change", () => {
            const preview = document.getElementById(input.dataset.preview);
            const file = input.files[0];
            if (!preview) return;
            if (file) {
                preview.src = URL.createObjectURL(file);
                preview.classList.remove("d-none");
            } else {
                preview.classList.add("d-none");
            }
        });
    });

    // 3) Ürün formu: teknik özellik satırı ekle / sil
    const specRows = document.getElementById("specRows");
    const addSpecRow = document.getElementById("addSpecRow");
    if (specRows && addSpecRow) {
        addSpecRow.addEventListener("click", () => {
            const first = specRows.querySelector(".spec-row");
            const row = first.cloneNode(true);
            row.querySelectorAll("input").forEach(i => i.value = "");
            specRows.appendChild(row);
            row.querySelector("input").focus();
        });
        specRows.addEventListener("click", (e) => {
            const btn = e.target.closest(".remove-spec");
            if (!btn) return;
            const rows = specRows.querySelectorAll(".spec-row");
            if (rows.length > 1) btn.closest(".spec-row").remove();
            else rows[0].querySelectorAll("input").forEach(i => i.value = "");
        });
    }

    // 4) CKEditor: data-editor="ckeditor" olan textarea'ları zengin metin editörüne çevir
    if (window.ClassicEditor) {
        document.querySelectorAll("textarea[data-editor=ckeditor]").forEach(textarea => {
            ClassicEditor.create(textarea).catch(err => console.error("CKEditor hatası:", err));
        });
    }
});
