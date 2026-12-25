# DeFacto Ön Yüz Klonu

Web Programlama dersi dönem projesi. Hedef site: **defacto.com.tr**.
Nuxt 3 · Vue 3 · TypeScript (strict) · Pinia · SSR/SSG/CSR · Express (yerel JSON API) · Firebase · Atomic Design

> Eğitim amaçlıdır; yayımlanmaz, ticari kullanılmaz. Görseller yer tutucudur, ürün verisi yapay olarak üretilmiştir.

## Hedef site seçim gerekçesi
- Türkiye'nin yaygın moda e-ticaret sitelerinden biri; kadın/erkek/çocuk/bebek altında derin kategori ağacı var.
- Ürün detayında renk + beden varyantı, beden tablosu, yorumlar ve benzer ürünler gibi zengin etkileşimler var.
- Mini sepet, giriş modalı, mobil menü, filtre paneli gibi dökümanda istenen modal ve çekmecelerin hepsi sitede karşılığıyla bulunuyor.
- **Uyarlama:** DeFacto tek markalı bir site olduğu için dökümandaki "marka sayfası" **koleksiyon sayfası** (`/koleksiyon/:slug`, 8 koleksiyon), "mağaza sayfası" da **Mağazalarımız** (mağaza bulucu) ile karşılanmıştır.

## Tasarım referansı
Görünüm, hedef sitenin (defacto.com.tr) tarayıcıda incelenmesiyle oluşturuldu (2026-12-24): sayfa yapısı, yazı tipi,
renkler ve ölçüler sitenin hesaplanmış stillerinden okundu. Ürün fotoğrafları, logo görseli ve metinler kopyalanmadı.

| Öğe | Hedef site | Projede |
|---|---|---|
| Yazı tipi | Libre Franklin, ağırlık 300/400, büyük harf | `@fontsource/libre-franklin` (OFL lisanslı, projeye gömülü) |
| Renkler | metin `#22242a`, indirim `#760807` | `assets/css/main.css` belirteçleri |
| Fiyat | `2299.99 TL` | `utils/format.ts > formatPrice` |
| Header | hamburger · logo · çerçeveli arama · GİRİŞ / FAVORİLERİM / SEPETİM (n); ana sayfada şeffaf | `OrganismHeader` |
| Kategori | alt kategori yazıları, GÖRÜNÜM 1-2-3, FİLTRELER (sağ çekmece, sıralama içinde, UYGULA) | `OrganismProductListing`, `OrganismFilterPanel` |
| Ürün kartı | küçük büyük-harf ad, kalp, fiyat, renk + sayısı, görselde yuvarlak "+" | `OrganismProductCard`, `OrganismQuickAddModal` |
| Ürün detay | zikzak galeri, SEÇİLEN RENK + kare renkler, SEPETE EKLE → beden seçimi, bilgi bağlantıları | `OrganismProductGallery`, `OrganismProductPurchase` |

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
├── layouts/            # templates: default, auth, checkout, account
├── pages/              # dosya tabanlı rotalar (34 sayfa)
├── stores/             # auth, cart, favorites, catalog, ui
├── composables/        # useMediaUrl, useDebounce, … 
├── middleware/         # auth, guest, cart-not-empty
├── plugins/            # api.ts ($api), firebase.client.ts, cart.client.ts
├── types/              # tüm TypeScript tipleri (Nuxt + Express ortak)
├── utils/              # formatPrice, discountPercent
├── server-api/
│   ├── src/            # Express uygulaması (routes/, lib/)
│   ├── scripts/seed.ts # örnek veri üretici
│   ├── data/*.json     # katalog verisi
│   └── public/images/  # (isteğe bağlı) gerçek görseller; yoksa SVG yer tutucu üretilir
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
| `/hakkimizda` | `hakkimizda.vue` | SSG | default | — | Nadiren değişir |
| `/sss` | `sss.vue` | SSG | default | — | Nadiren değişir |
| `/iletisim` | `iletisim.vue` | SSG | default | — | Form istemcide çalışır, sayfa statik |
| `/gizlilik-politikasi` | `gizlilik-politikasi.vue` | SSG | default | — | Yasal metin |
| `/iade-ve-degisim` | `iade-ve-degisim.vue` | SSG | default | — | Yasal metin |
| `/kullanim-kosullari` | `kullanim-kosullari.vue` | SSG | default | — | Yasal metin |
| `/kargo-ve-teslimat` | `kargo-ve-teslimat.vue` | SSG | default | — | Bilgilendirme |
| `/islem-rehberi` | `islem-rehberi.vue` | SSG | default | — | Bilgilendirme |
| `/sepet` | `sepet.vue` | CSR | default | — | Kullanıcıya özel, localStorage |
| `/odeme/*` | `odeme.vue` + `odeme/{index,adres,kargo,odeme-bilgileri}.vue` | CSR | checkout | auth, cart-not-empty | İç içe çok adımlı akış |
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
| Atom | 18 | Badge, Button, Checkbox, ColorSwatch, Divider, Icon, IconButton, Input, Logo, Price, Radio, Rating, Select, SizeChip, Skeleton, Spinner, Tag, Textarea |
| Molecule | 16 | Accordion, Breadcrumb, CartItem, ColorPicker, Drawer, EmptyState, FavoriteToggle, FormField, Modal, Pagination, PasswordField, ProductPrice, QuantitySelector, RatingSummary, SearchBar, SizePicker |
| Organism | 22 | AccountNav, CheckoutSteps, FilterPanel, Footer, Header, LoginForm, MenuDrawer, MiniCart, PageStub (geçici), PasswordResetForm, ProductCard, ProductCarousel, ProductGallery, ProductGrid, ProductListing, ProductPurchase, ProductReviews, QuickAddModal, RegisterForm, SearchBox, SizeGuideModal, ToastStack |

Composable'lar (9): `usePageSeo`, `useAuth`, `useCloudSync`, `useCart`, `useToast`, `useDebounce`, `useMediaUrl`, `useProductFilters`, `useProductList`.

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
| Hamburger menü paneli (sekmeli) | ✅ |
| Filtre paneli (sağ çekmece, UYGULA ile) | ✅ |
| Beden tablosu modalı | ✅ |
| Adres ekle/düzenle modalı | ⏳ |
| Giriş modalı | ⏳ |
| Hızlı ekle / ürün önizleme (kart üzerindeki +) | ✅ |
| Beden seçim paneli (ürün detay) | ✅ |
| Ürün bilgi paneli (ürün bilgileri, değerlendirmeler, ödeme, teslimat) | ✅ |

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
| `/api/menu` | — (header mega menü) |
| `/api/collections`, `/api/collections/:slug` | — |
| `/api/campaigns`, `/api/campaigns/:slug` | — |
| `/api/banners` | `placement=home-hero|home-grid|home-drop|category-top` |
| `/api/stores` | `city` |
| `/api/recommendations` | — |
| `/api/search/suggestions` | `q` (boşsa popüler aramalar) |
| `/images/:folder/:file.svg` | `public/images`'ta dosya yoksa yer tutucu SVG |

## Firebase
- Koleksiyonlar: `users/{uid}` (+ `addresses` alt koleksiyonu), `carts/{uid}`, `favorites/{uid}`, `orders/{id}`, `reviews/{id}`.
- Güvenlik kuralları: `firestore.rules` (kullanıcı yalnızca kendi verisine erişir). Firebase Console > Firestore > Rules'a yapıştırılır.

## Marka ve görseller
- **Marka adı:** "DeFacto", yazı logo "DEFACTO" (`brand.ts`). Gerçek logo görseli kullanılmaz; metin logo projenin kendi yazı stiliyle çizilir.
- **Görseller:** Sitenin ürün fotoğrafları kullanılmaz. Ücretsiz lisanslı / yapay zeka üretimi görseller `server-api/public/images/` altına konur, `npm run seed` ile bağlanır. Eksik görselin yerine yer tutucu çıkar. Ayrıntılı liste ve kaynak kaydı: **[GORSELLER.md](GORSELLER.md)**.

## Bilinen eksikler (iskelet aşaması)
- Hazır olanlar: ana sayfa, kategori / arama / indirim / koleksiyon / kampanya listeleri (filtre + sıralama + sayfalama), kampanyalar, mağazalar, ürün detay (galeri, renk/beden, sepete ekle, beden tablosu, benzer ürünler, JSON-LD), header/mega menü/arama, mini sepet, mobil menü.
- Yer tutucu kalanlar: sepet sayfası, ödeme adımları, hesap sayfaları, statik bilgi sayfaları.
- Ürün yorumları Firebase ile gelecek (şimdilik yalnızca puan özeti).
- Giriş, kayıt, şifre sıfırlama ve sepet/favori eşlemesi yazıldı (`useAuth`, `useCloudSync`); gerçek Firebase projesiyle denenmesi gerekiyor.
- Ödeme akışı henüz yok.
- Görsel tasarım belirteçleri (`assets/css/main.css`) hedef siteye göre ince ayar bekliyor.
