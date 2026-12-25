# Lodos: Moda E-Ticaret Ön Yüzü

Web Programlama dersi dönem projesi. Örnek alınan site: **defacto.com.tr**.
Nuxt 3 · Vue 3 · TypeScript (strict) · Pinia · SSR/SSG/CSR · Express (yerel JSON API) · Firebase · Atomic Design

> Eğitim amaçlıdır, gerçek satış yapılmaz. Ürün verisi yapaydır. Fotoğraflar Pexels lisanslıdır, kaynakları [GORSELLER.md](GORSELLER.md) dosyasındadır.

## Hedef site ve seçim gerekçesi
- DeFacto, Türkiye'nin yaygın moda e-ticaret sitelerinden biri; kadın, erkek, çocuk ve bebek altında derin bir kategori ağacı var.
- Ürün detayında renk ve beden varyantı, beden tablosu, yorumlar ve benzer ürünler gibi zengin etkileşimler var.
- Mini sepet, giriş penceresi, mobil menü ve filtre paneli gibi dökümanda istenen pencerelerin hepsinin sitede karşılığı var.

### Benzerlik
Sayfa düzenleri hedef siteye bakılarak kuruldu:
- **Header:** menü düğmesi, ana kategoriler, logo; sağda çerçeveli arama, Giriş, Favorilerim, Sepetim (n). Ana sayfada fotoğrafın üstünde şeffaf.
- **Menü:** soldan kayan geniş panel; solda ana kategoriler, sağda resimli şerit ve liste.
- **Arama:** tam ekran açılır; yazarken ürünler güncellenir.
- **Ana sayfa:** tam ekran görsel, ikili fotoğraf satırları, tam genişlik görseller.
- **Kategori:** GÖRÜNÜM 1 2 3, sağdan açılan filtre, bir büyük + iki yarım ürün ızgarası, kartın içinde açılan beden listesi.
- **Ürün detay:** zikzak galeri, düğmenin yerinde açılan beden kutusu, bilgi çekmeceleri, altılı benzer ürünler.
- **Footer:** hizmet satırı, bağlantı sütunları, bülten formu, popüler kategoriler.

Farklı olanlar: site adı ve logosu (**Lodos**), fotoğraflar (Pexels ve kendi çizimlerimiz), ürün adları ve metinler. DeFacto'nun adı, logosu ve fotoğrafları kullanılmadı.

DeFacto tek markalı olduğu için dökümandaki "marka sayfası" **koleksiyon sayfası** (`/koleksiyon/:slug`, 8 koleksiyon), "mağaza sayfası" **Mağazalar** (`/magazalar`) ile karşılandı.

## Kurulum ve çalıştırma
Gereksinim: Node.js 20.19+ veya 22.12+

```bash
npm install
cp .env.example .env     # Firebase değerlerini doldurun (boş kalırsa misafir modunda çalışır)
npm run api              # 1. terminal — Express katalog API'si: http://localhost:3001/api
npm run dev              # 2. terminal — Nuxt: http://localhost:3000
```

Diğer komutlar:

| Komut | Açıklama |
|---|---|
| `npm run seed` | `server-api/data/*.json` örnek verisini yeniden üretir |
| `npm run typecheck` | vue-tsc ile tip kontrolü |
| `npm test` | Vitest birim testleri (doğrulama, sepet birleştirme, kargo, fiyat) |
| `npm run lint:layers` | Atomic Design katman kurallarını denetler (atom/molecule store veya üst katman kullanamaz) |
| `npm run build` | Üretim derlemesi (SSG sayfaları da üretilir) |
| `npm run generate` | Statik çıktı (`.output/public`) |
| `npm run preview` | Derlenmiş uygulamayı çalıştırır |

## Klasör yapısı
```
.
├── components/
│   ├── atoms/          # <Atom...>     en küçük parçalar, store/API yok
│   ├── molecules/      # <Molecule...> atom birleşimleri, yalnızca prop/emit
│   └── organisms/      # <Organism...> bağımsız bölümler, store kullanabilir
├── layouts/            # templates: default, info, auth, checkout, account
├── pages/              # dosya tabanlı rotalar (34 sayfa)
├── stores/             # auth, cart, checkout, favorites, catalog, ui
├── composables/        # useAuth, useCart, useOrders, useReviews, …
├── middleware/         # auth, guest, cart-not-empty, checkout-address
├── plugins/            # api.ts ($api), firebase.client.ts, cart.client.ts
├── types/              # tüm TypeScript tipleri (Nuxt + Express ortak)
├── utils/              # biçimlendirme, doğrulama, kargo, sipariş yardımcıları
├── tests/              # Vitest birim testleri
├── server-api/
│   ├── src/            # Express uygulaması (routes/, lib/)
│   ├── scripts/        # catalog.ts (ürün listesi), seed.ts (veri üretici)
│   ├── data/*.json     # katalog verisi
│   └── public/images/  # fotoğraflar (kaynaklar: GORSELLER.md)
├── firestore.rules     # Firestore güvenlik kuralları
├── nuxt.config.ts      # routeRules, runtimeConfig
├── AGENTS.md           # yapay zeka ajanı kuralları
└── AI-LOG.md           # yapay zeka kullanım günlüğü
```

## Sayfa – Render modu tablosu

| Rota | Dosya | Mod | Layout | Middleware | Gerekçe |
|---|---|---|---|---|---|
| `/` | `index.vue` | SSR | default | — | SEO, kampanyalar sık değişir |
| `/kategori/**` | `kategori/[...slug].vue` | SSR | default | — | SEO, iç içe kategori yolu (catch-all) |
| `/urun/:slug` | `urun/[slug].vue` | SSR | default | — | SEO + OG görseli, stok/fiyat değişir |
| `/arama` | `arama.vue` | SSR | default | — | Paylaşılabilir arama URL'i, hızlı ilk yükleme |
| `/koleksiyon/:slug` | `koleksiyon/[slug].vue` | SSR | default | — | "Marka" sayfası karşılığı |
| `/kampanyalar` | `kampanyalar/index.vue` | SSR | default | — | Kampanyalar sık değişir |
| `/kampanyalar/:slug` | `kampanyalar/[slug].vue` | SSR | default | — | Kampanya + ürünleri |
| `/indirim` | `indirim.vue` | SSR | default | — | İndirimli ürün listesi |
| `/magazalar` | `magazalar.vue` | SSR | default | — | Mağaza bulucu, SEO (yerel arama) |
| `/hakkimizda` | `hakkimizda.vue` | SSG | info | — | Nadiren değişir |
| `/sss` | `sss.vue` | SSG | info | — | Nadiren değişir |
| `/iletisim` | `iletisim.vue` | SSG | info | — | Form istemcide çalışır, sayfa statik |
| `/gizlilik-politikasi` | `gizlilik-politikasi.vue` | SSG | info | — | Yasal metin |
| `/iade-ve-degisim` | `iade-ve-degisim.vue` | SSG | info | — | Yasal metin |
| `/kullanim-kosullari` | `kullanim-kosullari.vue` | SSG | info | — | Yasal metin |
| `/kargo-ve-teslimat` | `kargo-ve-teslimat.vue` | SSG | info | — | Bilgilendirme |
| `/islem-rehberi` | `islem-rehberi.vue` | SSG | info | — | Bilgilendirme |
| `/sepet` | `sepet.vue` | CSR | default | — | Kullanıcıya özel, localStorage |
| `/odeme/*` | `odeme.vue` + `odeme/{index,adres,kargo,odeme-bilgileri}.vue` | CSR | checkout | auth, cart-not-empty, checkout-address | İç içe çok adımlı akış |
| `/siparis-onay/:id` | `siparis-onay/[id].vue` | CSR | default | auth | Kullanıcıya özel |
| `/giris` | `giris.vue` | CSR | auth | guest | Oturum durumu istemcide |
| `/uye-ol` | `uye-ol.vue` | CSR | auth | guest | 〃 |
| `/sifremi-unuttum` | `sifremi-unuttum.vue` | CSR | auth | guest | 〃 |
| `/favorilerim` | `favorilerim.vue` | CSR | account | auth | Kullanıcıya özel |
| `/hesabim/*` | `hesabim.vue` + `hesabim/{index,adreslerim,yorumlarim}.vue`, `hesabim/siparislerim/{index,[id]}.vue` | CSR | account | auth | İç içe hesap alanı |
| 404 / hata | `error.vue` | — | default | — | `statusCode`'a göre 404 veya genel hata |

**Dinamik / iç içe rotalar:** `kategori/[...slug]`, `urun/[slug]`, `koleksiyon/[slug]`, `kampanyalar/[slug]`, `siparis-onay/[id]`, `hesabim/siparislerim/[id]`, iç içe `odeme/*` ve `hesabim/*`.

## Bileşen kütüphanesi

| Katman | Adet | Bileşenler |
|---|---|---|
| Atom | 19 | Badge, Button, Checkbox, ColorSwatch, Divider, Icon, IconButton, Input, Logo, MenuToggle, Price, Radio, Rating, Select, SizeChip, Skeleton, Spinner, Tag, Textarea |
| Molecule | 19 | Accordion, AddressText, Breadcrumb, CartItem, CartTotals, ColorPicker, Drawer, EmptyState, FavoriteToggle, FormField, Modal, Pagination, PasswordField, ProductPrice, QuantitySelector, RatingInput, RatingSummary, SearchBar, SizePicker |
| Organism | 30 | AccountNav, AddressModal, CheckoutSteps, CheckoutSummary, ContactForm, FilterPanel, Footer, Header, LoginForm, LoginModal, MenuDrawer, MiniCart, NewsletterForm, OrderDetails, PasswordResetForm, PaymentForm, ProductCard, ProductCarousel, ProductGallery, ProductGrid, ProductListing, ProductPurchase, ProductReviews, ProfileForm, QuickAddModal, QuickSizePanel, RegisterForm, SearchBox, SizeGuideModal, ToastStack |

Composable'lar (13): `useAddresses`, `useAuth`, `useCart`, `useCloudSync`, `useDebounce`, `useFirestore`, `useMediaUrl`, `useOrders`, `usePageSeo`, `useProductFilters`, `useProductList`, `useReviews`, `useToast`.

### Filtreleme nasıl çalışır?
Tek doğruluk kaynağı URL'dir: `/kategori/kadin?renk=siyah,mavi&beden=M&fiyat=250-500&sort=price-asc&page=2`.
`useProductFilters` URL'yi okuyup yazar (Türkçe anahtarlar), `useProductList` bunu API sorgusuna çevirir (`color`, `size`, `minPrice`…).
Böylece link paylaşılabilir, geri tuşu çalışır ve SSR ilk yüklemede doğru sonucu basar.
Kategori, arama, indirim, koleksiyon ve kampanya sayfaları aynı `OrganismProductListing` yapısını kullanır.

## Modal ve çekmeceler
Durumları `stores/ui.ts` yönetir (aynı anda tek modal / tek çekmece).

| Pencere | Durum |
|---|---|
| Mini sepet çekmecesi | ✅ |
| Toast bildirimleri | ✅ |
| Arama öneri paneli | ✅ |
| Mobil menü | ✅ |
| Filtre paneli (sağdan açılan çekmece) | ✅ |
| Beden tablosu modalı | ✅ |
| Adres ekle/düzenle penceresi | ✅ |
| Giriş penceresi (ödemeye geçerken, yorum yazarken) | ✅ |
| Hızlı ekle / ürün önizleme (kart üzerindeki +) | ✅ |
| Tam ekran arama, beden seçimi, ürün bilgi paneli | ✅ |
| Silme onayı (adres) | ✅ |

## Express API uçları
Hepsi `GET`. Başarılı yanıt: `{ data, meta? }`. Hata: `{ error: { code, message } }` + 400/404/500.

| Uç | Parametreler |
|---|---|
| `/api/health` | — |
| `/api/products` | `ids, category, collection, campaign, q, color, size, minPrice, maxPrice, onSale, sort, page, limit` → `meta.facets` ile filtre seçenekleri |
| `/api/products/:slug` | — |
| `/api/products/:slug/similar` | `limit` |
| `/api/categories` | — (ağaç) |
| `/api/categories/:slug` | — (alt kategoriler + breadcrumb yolu) |
| `/api/menu` | — (menü ağacı) |
| `/api/collections`, `/api/collections/:slug` | — |
| `/api/campaigns`, `/api/campaigns/:slug` | — |
| `/api/banners` | `placement=home-hero, home-grid, category-top` |
| `/api/stores` | `city` |
| `/api/recommendations` | — |
| `/api/search/suggestions` | `q` (boşsa popüler aramalar) |
| `/images/cizim/:file` | Kıyafet çizimi, ör. `elbise-mercan-1.svg` |

## Firebase
- Koleksiyonlar: `users/{uid}` (+ `addresses` alt koleksiyonu), `carts/{uid}`, `favorites/{uid}`, `orders/{id}`, `reviews/{id}`.
- Güvenlik kuralları: `firestore.rules` (kullanıcı yalnızca kendi verisine erişir). Firebase Console > Firestore > Rules'a yapıştırılır.

## Sipariş akışı
1. Misafir sepeti `localStorage`'da tutulur. Ödemeye geçerken giriş penceresi açılır, sepet hesaptakiyle birleşir.
2. `/odeme/adres` → `/odeme/kargo` → `/odeme/odeme-bilgileri`. Seçimler `stores/checkout.ts` içinde taşınır; `checkout-address` middleware'i adressiz ilerlemeyi engeller.
3. Kart alanları yalnızca doğrulanır (Luhn, tarih, CVC); hiçbir yere kaydedilmez. Deneme kartı: `4242 4242 4242 4242`.
4. Sipariş `orders/{id}` olarak yazılır, sepet boşalır, `/siparis-onay/:id` açılır.

## Test hesabı
Uygulamadan `/uye-ol` ile oluşturulan bir hesap yeterlidir. Öğretim elemanı için hazırlanan test hesabının bilgileri repoya yazılmaz, teslimle birlikte ayrıca iletilir. Bu hesapta en az bir örnek sipariş bulunur.

## Bilinen eksikler
- Ödeme, iletişim ve bülten formları simülasyondur; tahsilat yapılmaz, mesaj gönderilmez, e-posta kaydedilmez.
- Sipariş durumu "Hazırlanıyor" olarak kalır; durumu değiştiren bir yönetim paneli yoktur.
- Ürün puanı ve puan sayısı örnek veridir; yazılan yorumlar bu ortalamayı değiştirmez.
- Stok örnek veridir, siparişten sonra düşmez.
- Fotoğrafı olmayan 68 ürün çizimle gösterilir.
- `npm run generate` yalnızca statik (SSG) sayfaları üretir; SSR sayfaları için Node sunucusu ve Express API gerekir.
