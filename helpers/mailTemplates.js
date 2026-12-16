// E-posta şablonları. E-posta programları harici CSS desteklemediği için stiller satır içidir (inline).
// Kullanıcıdan gelen değerler (ad, e-posta) HTML'e konmadan önce kaçışlanır (escape).
const esc = (s) => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function layout({ title, body, button }) {
    return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${esc(title)}</title></head>
<body style="margin:0;background:#f6f1e8;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#17130f">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f1e8;padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffdf9;border:1px solid #e5dccb;border-radius:16px;overflow:hidden">
        <tr><td style="background:#17130f;padding:22px 28px;color:#fff;font-size:18px;font-weight:600">
          <span style="display:inline-block;width:30px;height:30px;line-height:30px;text-align:center;border-radius:8px;background:#c48a28;color:#17130f;margin-right:8px">&#9835;</span>Enstrüman Rehberi
        </td></tr>
        <tr><td style="padding:30px 28px 8px">
          <h1 style="font-size:22px;margin:0 0 14px;font-family:Georgia,serif">${esc(title)}</h1>
          ${body}
          ${button ? `<p style="margin:26px 0"><a href="${esc(button.url)}" style="background:#c48a28;color:#17130f;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:999px;display:inline-block">${esc(button.label)}</a></p>
          <p style="font-size:12px;color:#756b5e;word-break:break-all">Buton çalışmazsa bu adresi tarayıcınıza yapıştırın:<br>${esc(button.url)}</p>` : ""}
        </td></tr>
        <tr><td style="padding:18px 28px 26px;font-size:12px;color:#756b5e;border-top:1px solid #efe8db">
          Bu e-posta Enstrüman Rehberi hesabınızla ilgili olduğu için gönderildi. Bu işlemi siz yapmadıysanız e-postayı dikkate almayın.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

function welcome({ name, email, siteUrl }) {
    return {
        subject: "Enstrüman Rehberi'ne hoş geldin!",
        text: `Merhaba ${name}, Enstrüman Rehberi hesabın ${email} adresiyle oluşturuldu. ${siteUrl}`,
        html: layout({
            title: `Hoş geldin, ${name}!`,
            body: `<p style="line-height:1.6;margin:0 0 12px">Hesabın <strong>${esc(email)}</strong> adresiyle oluşturuldu. Artık şunları yapabilirsin:</p>
                   <ul style="line-height:1.8;padding-left:18px;margin:0">
                     <li>Beğendiğin enstrümanları <strong>favorilerine</strong> ekle</li>
                     <li>Ürünlere <strong>yorum ve puan</strong> ver</li>
                     <li>3 ürüne kadar yan yana <strong>karşılaştır</strong></li>
                   </ul>`,
            button: { label: "Enstrümanları keşfet", url: `${siteUrl}/urunler` }
        })
    };
}

function passwordReset({ name, resetUrl, minutes }) {
    return {
        subject: "Şifre sıfırlama bağlantın",
        text: `Merhaba ${name}, şifreni sıfırlamak için bu bağlantıyı ${minutes} dakika içinde aç: ${resetUrl}`,
        html: layout({
            title: "Şifreni sıfırla",
            body: `<p style="line-height:1.6;margin:0 0 12px">Merhaba ${esc(name)}, hesabın için şifre sıfırlama isteği aldık.</p>
                   <p style="line-height:1.6;margin:0">Aşağıdaki bağlantı <strong>${minutes} dakika</strong> geçerlidir ve sadece bir kez kullanılabilir.</p>`,
            button: { label: "Yeni şifre belirle", url: resetUrl }
        })
    };
}

function passwordChanged({ name, siteUrl }) {
    return {
        subject: "Şifren değiştirildi",
        text: `Merhaba ${name}, Enstrüman Rehberi şifren az önce değiştirildi.`,
        html: layout({
            title: "Şifren değiştirildi",
            body: `<p style="line-height:1.6;margin:0">Merhaba ${esc(name)}, hesabının şifresi az önce değiştirildi. Bu işlemi sen yapmadıysan hemen yeni bir şifre sıfırlama isteği gönder.</p>`,
            button: { label: "Giriş yap", url: `${siteUrl}/auth/login` }
        })
    };
}

module.exports = { welcome, passwordReset, passwordChanged };
