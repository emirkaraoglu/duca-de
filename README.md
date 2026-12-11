# DUCA Deutschland web sitesi

DUCA'nın Almanya sitesi. Dili yalnız Almanca. Next.js ile yazıldı. Derlenince yalnız **düz dosyalar** çıkar: HTML, CSS, JS, görseller ve PDF'ler.

Sunucuda Node.js, PHP ya da veritabanı gerekmez. Apache, Nginx, IIS veya cPanel, hangisi varsa olur.

- **UK sitesinden türetildi:** tasarım, animasyonlar ve ürün yelpazesi aynı.
- **Sipariş:** sitede sipariş düğmesi ve sepet yok. Ziyaretçi telefonla Almanya ülke direktörüne ulaşır.

## 0. Yayından önce doldurulması gerekenler

Sitede eksik bilgiler sarı **[PLACEHOLDER]** olarak görünür. Hepsi `src/content/site.ts` içinde (`contact` ve `provider`). Kalanları bulmak için:

```bash
grep -rn "PLACEHOLDER" src
```

Doldurulacaklar:

- **Impressum (§ 5 DDG zorunlu):**
  - firma unvanı ve hukuki biçimi
  - adres
  - yetkili kişi (Geschäftsführer)
  - ticaret sicili: mahkeme ve HRB numarası
  - USt-IdNr.
  - telefon ve e-posta
  - içerikten sorumlu kişi (§ 18 MStV)
  - tüketici uyuşmazlığı tahkimi (Verbraucherstreitbeilegung) maddesinin onayı
- **Datenschutz:**
  - hosting firması ve sunucunun yeri
  - log dosyalarının kaç gün saklandığı
  - veri koruma görevlisi var mı
  - firmanın bağlı olduğu eyaletin veri koruma kurumu
- **İletişim:** Almanya ekibinin e-posta adresi.

Yasal metinler bu sitenin gerçekte ne yaptığına göre yazıldı: çerez yok, form yok, analiz aracı yok, yazı tipi kendi sunucudan geliyor, YouTube videosu yalnız tıklanınca yükleniyor. **Yayından önce bir avukata kontrol ettirin.**

## 1. Derleme

Derleme sunucuda değil, derleyen bilgisayarda yapılır. Bilgisayarda **Node.js 20.9 veya üstü** olmalı.

```bash
npm ci
SITE_LIVE=1 SITE_URL=https://www.ALANADI.de npm run build
```

Windows PowerShell'de:

```powershell
npm ci
$env:SITE_LIVE="1"; $env:SITE_URL="https://www.ALANADI.de"; npm run build
```

Çıktı `out/` klasörüne yazılır, yaklaşık 33 MB.

- **`SITE_URL`:** sitenin gerçek adresi. Google için asıl adres (canonical), site haritası ve paylaşım önizlemeleri bundan üretilir. Alan adı henüz belli değil.
- **`SITE_LIVE=1`:** yalnız gerçek alan adı için kullanılır. Bu ayar olmadan derlenen site Google'a "beni dizine ekleme" der: `robots.txt` her şeyi engeller ve her sayfada `noindex` olur. Deneme sunucularında bu ayarı koymayın.
- `SITE_LIVE=1` verilip `SITE_URL` verilmezse derleme bilerek hata verir.

## 2. Sunucuya yükleme

`out/` klasörünün **içindekileri** sitenin kök klasörüne kopyalayın (`public_html`, `/var/www/duca-de`, `wwwroot` gibi). Klasörün kendisini değil, içini kopyalayın.

Gizli dosyalar da kopyalanmalı. `out/.htaccess` Apache içindir.

Her sayfa `klasör/index.html` biçimindedir; örneğin `/kontakt/` adresi `kontakt/index.html` dosyasıdır. Bu yüzden ek bir yönlendirme kuralı gerekmez.

### Apache veya cPanel

Ek iş yok. `out/.htaccess` zaten şunları yapar:
- 404 sayfası
- HTTPS'e yönlendirme
- önbellek ve sıkıştırma

`mod_rewrite` ve `mod_headers` açık olmalı.

Adres hep www'lu (ya da hep www'suz) olsun isterseniz, alan adı belli olunca `.htaccess`'e bir kural ekleyin.

**Dikkat:** sunucu bir yük dengeleyici ya da Cloudflare arkasındaysa ve HTTPS orada bitiyorsa, `.htaccess`'teki HTTPS kuralı sonsuz yönlendirme yapabilir. O durumda o iki satırı silin ve yönlendirmeyi proxy'de yapın.

### Nginx

`deploy/nginx.conf` örneğini kullanın. İçindeki `example.de` yerine gerçek alan adını yazın, sertifika yollarını ve `root` klasörünü kendinize göre değiştirin.

### Windows Server (IIS)

`deploy/web.config` dosyasını sitenin kök klasörüne, `index.html`'in yanına kopyalayın. HTTPS yönlendirmesi için IIS **URL Rewrite** modülü kurulu olmalı.

## 3. Alan adı ve DNS

1. Alan adının A/AAAA (ya da `www` için CNAME) kayıtlarını sunucuya yönlendirin.
2. Alan adında e-posta kullanılıyorsa **MX, SPF, DKIM ve DMARC kayıtlarına dokunmayın.**
3. Sunucuya geçerli bir SSL sertifikası kurun, örneğin Let's Encrypt.

## 4. Yayından sonra kontrol

- [ ] Sitede hiç sarı `[PLACEHOLDER]` kalmadı mı? Özellikle `/impressum/` ve `/datenschutz/` sayfalarına bakın.
- [ ] `/robots.txt` içinde `Allow: /` ve doğru alan adıyla sitemap satırı var mı?
- [ ] `http://` ile açılan adres `https://`'e yönleniyor mu?
- [ ] Olmayan bir adres DUCA'nın 404 sayfasını gösteriyor mu?
- [ ] Impressum ve Datenschutz her sayfanın alt bilgisinden açılıyor mu? Almanya'da bu zorunlu.
- [ ] Google Search Console'a alan adını ekleyip `/sitemap.xml` gönderin.

## 5. İçerik güncelleme

Her değişiklikten sonra yeniden derleyin ve `out/` klasörünü tekrar yükleyin.

| Ne | Nerede |
|---|---|
| Ürünler, aileler, teknik değerler (Almanca) | `src/content/products.ts` |
| İletişim, Impressum bilgileri, katalog linki | `src/content/site.ts` |
| Impressum ve Datenschutz metni | `src/app/impressum/page.tsx`, `src/app/datenschutz/page.tsx` |
| Ürün görselleri | `public/products/<ürün>/1.webp`, `2.webp`... |
| Veri sayfaları (PDF, şimdilik İngilizce) | `public/docs/` |

Ürün verilerinde ondalık değerler noktayla yazılır (`"4.5"`). Ekranda otomatik olarak virgülle (`4,5`) gösterilir.

Yeni ürün görseli arka planı şeffaf PNG ya da WebP olmalı. Görseli `public/products/<ürün>/1.png` olarak koyun ve diğerleriyle aynı boyuta getirin:

```bash
node scripts/normalize-images.mjs public/products/<ürün>/1.png
```

Betik boş kenarları kırpar, ürünü diğerleriyle aynı oranda ortalar ve yanına `1.webp` yazar. Sonra PNG'yi silin.

Yerelde çalıştırmak için:

```bash
npm run dev
```

## Sayfalar

| Adres | Sayfa |
|---|---|
| `/` | Ana sayfa |
| `/produkte/` | Tüm ürünler |
| `/produkte/<aile>/` | Ürün ailesi: `erp-circulator`, `home-booster`, `zirkulation`, `drainage` |
| `/produkt/<ürün>/` | Ürün sayfası |
| `/ueber-uns/` | DUCA hakkında |
| `/kontakt/` | İletişim |
| `/impressum/` | Impressum |
| `/datenschutz/` | Gizlilik |

## Teknik özet

- Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.
- `next.config.ts` içinde `output: "export"` ve `trailingSlash: true` var. Görsel optimizasyonu kapalı, çünkü görseller önceden küçültülmüş WebP.
- Sunucu tarafında çalışan kod yok: form, API ve çerez yok. Fabrika videosu YouTube'un çerezsiz modunda ve yalnız tıklanınca yükleniyor.
