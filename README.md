# Atlas Danışmanlık — Statik Web Sitesi

Bağımlılığı olmayan, çok sayfalı statik bir web sitesi paketi. Derleme adımı yoktur;
ZIP'i açıp `index.html` dosyasına çift tıklayarak siteyi hemen görebilirsiniz.

## İçerik

```
web_sitesi/
├── index.html          Ana sayfa
├── hizmetler.html      Hizmetler + paket/süre tablosu
├── hakkimizda.html     Hakkımızda + çalışma ilkeleri
├── iletisim.html       İletişim bilgileri + teklif formu
├── assets/
│   ├── css/style.css   Tüm stiller (tek dosya)
│   ├── js/main.js      Mobil menü, animasyon, form kontrolü
│   └── img/favicon.svg Sekme ikonu
└── README.md
```

## Yerelde açma

- **En kolay:** `index.html` dosyasına çift tıklayın. Site tarayıcıda açılır.
- **Önerilen (yerel sunucu):** Proje klasöründe terminal açıp şunu çalıştırın:

  ```bash
  python3 -m http.server 8000
  ```

  Ardından tarayıcıdan `http://localhost:8000` adresine gidin.

## Yayına alma

Site tamamen statiktir; sunucu tarafı kod (PHP, Node, veritabanı) gerektirmez.

| Ortam | Adımlar |
|---|---|
| Netlify | app.netlify.com → "Add new site" → "Deploy manually" → klasörü sürükleyip bırakın |
| Vercel | vercel.com → "Add New Project" → klasörü içe aktarın, framework "Other" |
| GitHub Pages | Depoyu oluşturup dosyaları push edin → Settings → Pages → Branch: `main` / root |
| cPanel / paylaşımlı hosting | ZIP'i `public_html` altına yükleyip "Extract" edin |

## Kendi içeriğinizi koyma

1. **Metinler:** Her `.html` dosyasındaki başlık ve paragrafları doğrudan düzenleyin.
2. **Renkler:** `assets/css/style.css` dosyasının en üstündeki `:root` değişkenlerini değiştirin
   (`--brand`, `--brand-2`, `--accent`).
3. **Logo:** `assets/img/favicon.svg` dosyasını kendi logonuzla değiştirin; başlıktaki
   `.brand-mark` alanındaki harfi de güncelleyin.
4. **İletişim bilgileri:** `iletisim.html` içindeki adres, e-posta ve telefon satırları.
   Örnek alan adı `atlasdanismanlik.example` şeklindedir — kendi alan adınızla değiştirin.
5. **Sayfa ekleme:** Bir `.html` dosyasını kopyalayıp içeriğini değiştirin, ardından
   her sayfadaki `<nav>` listesine yeni bağlantıyı ekleyin.

## Formu çalıştırma

`iletisim.html` içindeki form şu an yalnızca tarayıcıda doğrulama yapar ve veriyi hiçbir yere
göndermez (demo). Gerçek gönderim için en hızlı üç yol:

- **Formspree:** `<form>` etiketine `action="https://formspree.io/f/SENIN_ID" method="POST"`
  ekleyin ve `assets/js/main.js` içindeki `preventDefault()` satırını kaldırın.
- **Netlify Forms:** `<form name="iletisim" data-netlify="true">` ekleyin (Netlify'da otomatik çalışır).
- **Kendi API'niz:** `main.js` içindeki `submit` bloğunda `fetch()` ile kendi uç noktanıza gönderin.

## Notlar

- Mobil menü, kaydırma animasyonları ve form doğrulaması `assets/js/main.js` içindedir.
- `prefers-reduced-motion` desteği vardır; hareket azaltma ayarı açık kullanıcılarda animasyon kapanır.
- Tüm sayfalar klavye ile gezilebilir, "İçeriğe geç" bağlantısı ve `aria` etiketleri mevcuttur.
- Dış CDN, font veya kütüphane kullanılmaz; site internet olmadan da çalışır.
