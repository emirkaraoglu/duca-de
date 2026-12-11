# DUCA Deutschland web sitesi

DUCA'nın Almanya sitesi, dili yalnız Almanca. Next.js 16 ile yazıldı ve Docker imajı olarak Coolify'da yayınlanıyor. Tasarım, animasyonlar ve ürün yelpazesi UK sitesiyle aynı.

- **Canlı adres:** https://ducapumpe.de (www'suz). www ve http adresleri buraya yönlenir.
- **Sipariş:** sitede sipariş düğmesi ve sepet yok. Ziyaretçi telefonla Almanya ülke direktörüne ulaşır.

> **Dikkat:** `main` branch'ine yapılan her push birkaç dakika içinde doğrudan **canlı** siteye çıkar. Test edilmemiş kodu `main`'e göndermeyin; değişikliği önce yerelde (`npm run build`) deneyin.

## 0. Yayından önce doldurulması gerekenler

Sitede eksik bilgiler sarı **[PLACEHOLDER]** olarak görünür. Hepsi `src/content/site.ts` içinde (`contact` ve `provider`). Kalanları bulmak için:

```bash
grep -rn "PLACEHOLDER" src
```

Doldurulacaklar:

- **Impressum (§ 5 DDG zorunlu):** şimdilik Türkiye'deki şirketin bilgileri kullanılıyor: Worimex İklimlendirme Sistemleri San. ve Tic. A.Ş., adres, telefon, info@ducapump.com, İstanbul ticaret sicil no ve MERSIS no. Eksikler:
  - **şirketi temsile yetkili kişi (zorunlu, unutulmasın):** "Vertreten durch" bölümü bu bilgi gelene kadar sayfada gizli. `src/content/site.ts` içinde `provider.representative` doldurulunca kendiliğinden görünür.
  - tüketici uyuşmazlığı tahkimi (Verbraucherstreitbeilegung) maddesinin onayı
  - Almanya'da şirket kurulunca: Alman şirketinin bilgileri ve USt-IdNr. (`provider.vatId` doldurulunca sayfada görünür)
- **Datenschutz:**
  - hosting firması ve sunucunun yeri
  - log dosyalarının kaç gün saklandığı
  - veri koruma görevlisi var mı
  - firmanın bağlı olduğu eyaletin veri koruma kurumu

Yasal metinler bu sitenin gerçekte ne yaptığına göre yazıldı: çerez yok, form yok, analiz aracı yok, yazı tipi kendi sunucudan geliyor, YouTube videosu yalnız tıklanınca yükleniyor. **Yayından önce bir avukata kontrol ettirin.**

## 1. Yayın (Coolify)

| | |
|---|---|
| Depo | `git@github.com:emirkaraoglu/duca-de.git` |
| Branch | `main`. Her push otomatik yayına çıkar. |
| Teknoloji | Node.js 24 (`node:24-alpine`), Next.js 16.4.6, React 19.3, npm (`package-lock.json`) |
| Uygulama dizini | Depo kökü, monorepo değil |
| Build | Kökteki `Dockerfile` (çok aşamalı, `output: "standalone"`) |
| Port | `3000`. Uygulama `0.0.0.0` üzerinde dinler. |
| Kullanıcı | Root değil: imajdaki `node` kullanıcısı (uid 1000) |
| Sağlık kontrolü | Dockerfile'da `HEALTHCHECK` tanımlı: ana sayfa (`/`) 200 dönerse başarılı. Ana sayfa yönlendirme yapmaz. |
| Veritabanı | Yok |
| Kalıcı klasör | Yok. Site dosya yüklemez, oturum ve çerez tutmaz. |
| Taşınacak veri | Yok |
| İmaj boyutu | Tahminen 230 MB (Node 24 Alpine + 46 MB sunucu + 22 MB görsel) |

### Ortam değişkenleri

Değişkenlerin ikisi de **build sırasında** gerekir; Coolify'da "Build Variable" olarak işaretlenmeli. Sayfalar build sırasında hazırlandığı için bu değerleri yalnız çalışma anında vermek işe yaramaz.

| Ad | Ne işe yarar | Değer |
|---|---|---|
| `SITE_URL` | Sitenin herkese açık adresi. Sonunda `/` olmaz. Canonical linkler, `sitemap.xml`, `robots.txt` ve ürün şemasındaki adresler bundan üretilir. Verilmezse `https://ducapumpe.de` kullanılır. | `https://ducapumpe.de` |
| `SITE_LIVE` | `1` olursa Google siteyi dizine ekleyebilir. Başka her değerde `robots.txt` her şeyi engeller ve sayfalar `noindex` olur. | Yayına açılınca `1` |

Gizli değer yok. `.env` dosyaları `.dockerignore` ile imajın dışında tutulur.

### Alan adı ve yönlendirmeler

- HTTPS ve www → www'suz yönlendirmesi Coolify'ın proxy'sinde yapılır. Uygulama bunu kendisi yapmaz.
- **Asıl adres `SITE_URL` ile aynı olmalı:** `https://ducapumpe.de`.
- Alan adında e-posta kullanılıyorsa MX, SPF, DKIM ve DMARC kayıtlarına dokunulmamalı.
- Eski bir siteden yönlendirilecek adres yok. Uygulamanın kendi yönlendirmesi yalnız sonu `/` olmayan adresleri `/` ile biten adrese çevirmektir (örneğin `/kontakt` → `/kontakt/`).
- **hreflang yok.** Site, UK sitesini (ducapump.co.uk) hreflang ile göstermiyor; iki sitenin satıcısı ve sayfa yapısı farklı.

### Yayından sonra kontrol

- [ ] Sitede hiç sarı `[PLACEHOLDER]` kalmadı mı? Özellikle `/impressum/` ve `/datenschutz/` sayfalarına bakın.
- [ ] `https://ducapumpe.de/robots.txt` içinde `Allow: /` ve sitemap satırı var mı?
- [ ] Sayfa kaynağındaki `<link rel="canonical">` `https://ducapumpe.de/...` gösteriyor mu?
- [ ] `http://` ve `www.` adresleri `https://ducapumpe.de`'ye yönleniyor mu?
- [ ] Olmayan bir adres DUCA'nın 404 sayfasını gösteriyor mu?
- [ ] Impressum ve Datenschutz her sayfanın alt bilgisinden açılıyor mu? Almanya'da bu zorunlu.
- [ ] Google Search Console'a `https://ducapumpe.de/sitemap.xml` gönderildi mi?

## 2. Yerelde çalıştırma

Node.js 20.9 veya üstü gerekir.

```bash
npm ci
npm run dev
```

Docker ile denemek için:

```bash
docker build --build-arg SITE_URL=http://localhost:3000 -t duca-de .
docker run --rm -p 3000:3000 duca-de
```

## 3. İçerik güncelleme

Değişikliği yapıp `main` branch'ine push etmek yeter; yayın kendiliğinden olur. Her push sunucuda yeni bir build başlattığı için küçük değişiklikleri birleştirip tek seferde gönderin.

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
- Bütün sayfalar build sırasında hazırlanır; Node sunucusu yalnız hazır sayfaları ve dosyaları verir.
- Görsel optimizasyonu kapalı, çünkü görseller önceden küçültülmüş WebP.
- Form, API ve çerez yok. Fabrika videosu YouTube'un çerezsiz modunda ve yalnız tıklanınca yükleniyor.
