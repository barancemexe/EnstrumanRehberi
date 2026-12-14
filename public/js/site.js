// Site tarafı küçük etkileşimler
document.addEventListener("DOMContentLoaded", () => {
    // Ürün detay: küçük görsele tıklayınca büyük görseli değiştir
    const mainImage = document.getElementById("mainProductImage");
    document.querySelectorAll(".thumb-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            mainImage.src = btn.dataset.src;
            document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("border-warning"));
            btn.classList.add("border-warning");
        });
    });

    // Galeri: fotoğrafa tıklayınca büyük göster (Bootstrap modal)
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
        lightbox.addEventListener("show.bs.modal", (event) => {
            const trigger = event.relatedTarget;
            document.getElementById("lightboxImage").src = trigger.dataset.src;
            document.getElementById("lightboxCaption").textContent = trigger.dataset.caption || "";
        });
    }
});
