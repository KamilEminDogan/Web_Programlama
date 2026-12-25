# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Her kayıtta: tarih, araç, istem (prompt) özeti, üretilen çıktı, değerlendirme, elle yapılan düzeltmeler.
"Değerlendirmem" alanlarını öğrenci kendisi doldurur.

---

## 1 — 2026-12-20 · Gereksinim belgesinin incelenmesi
- **Araç:** Claude (Opus 5.5)
- **İstem:** Hocanın verdiği proje gereksinim PDF'ini inceletip hedef site (defacto.com.tr) için yapılması gerekenleri özetlettim.
- **Çıktı:** Teknoloji kuralları, sayısal alt sınırlar, DeFacto'ya özgü eşlemeler ("marka" → koleksiyon, "mağaza" → mağaza bulucu), önerilen başlangıç sırası.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 2 — 2026-12-20 · Proje iskeleti
- **Araç:** Claude (Opus 5.5)
- **İstem:** "İlk adımları başlat": sayfa envanteri, Nuxt 3 iskeleti, Express API, AGENTS.md.
- **Çıktı:**
  - `nuxt.config.ts` (routeRules ile 9 SSR, 8 SSG, 17 CSR rota), `tsconfig` strict.
  - `types/` (20+ tip), 5 Pinia store, 3 middleware, 2 plugin (api, firebase.client), 4 layout.
  - 34 sayfa dosyası (çoğu yer tutucu), `error.vue` (404 + genel hata).
  - Express API: 15 GET ucu, filtre/sıralama/sayfalama, tutarlı hata zarfı, SVG yer tutucu görseller.
  - Seed script: 160 ürün, 23 kategori, 8 koleksiyon, 5 kampanya.
- **Ajanın kendi yakaladığı hatalar:**
  - Görsel ucunda `express.static` sonrası yanıt dönmeyen bir dal yazmıştı; `static` dosya bulamazsa zaten `next()` çağırdığı için o dal gereksizdi, silindi.
  - Seed'de "Relax Fit Regular Fit Jean" gibi çift kalıp adı üretiliyordu; adında "Fit" geçen tiplerde önek kaldırıldı.
  - Nuxt 3 ile uyumsuz paket sürümleri (`@pinia/nuxt@1`, `pinia@4` Nuxt 4 içindir) yerine `@pinia/nuxt@0.11` + `pinia@3` seçildi.
- **Doğrulama:** `nuxt typecheck`, `nuxt build`, `nuxt generate` hatasız; API uçları curl ile test edildi; 404 sayfası doğrulandı.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 3 — 2026-12-21 · Bileşen kütüphanesi, header, ürün kartı, çekmeceler
- **Araç:** Claude (Opus 5.5)
- **İstem:** "Devam et": atom/molecule kütüphanesi, header + mega menü, ürün kartı, mini sepet.
- **Çıktı:** 18 atom, 16 molecule, 12 organism; `useCart`, `useToast`; ana sayfa ve kategori sayfası ProductGrid'e bağlandı; kategori sayfasına URL tabanlı sıralama + sayfalama eklendi; `scripts/check-layers.mjs` (katman denetleyici).
- **Ajanın kendi yakaladığı hatalar:**
  - Bileşen içinde `export type` kullanmıştı (`<script setup>` içinde riskli ve "tipler types/ altında" kuralına aykırı) → `IconName`, `SelectOption` `types/ui.ts`'e taşındı.
  - Katman denetleyicisi FormField'daki yorum satırındaki örnek kodu ihlal saydı → denetleyici yorumları atlayacak şekilde düzeltildi.
  - Tarayıcı ekran görüntüsünde masaüstünde hamburger ikonunun görünmeye devam ettiği ve mini sepette çöp kutusu ikonunun kaydığı görüldü. Sebep: üst bileşenin `class`'ı ile atomun kendi stili aynı özgüllükte, hangisi sonra yüklenirse o kazanıyordu → seçiciler `.header .header__burger` gibi güçlendirildi.
  - Header'daki sepet/favori sayacı localStorage'a bağlı olduğu için `<ClientOnly>` içine alındı (hidrasyon uyuşmazlığı önlendi). Konsol Playwright ile kontrol edildi: hidrasyon uyarısı yok.
- **Doğrulama:** typecheck, build, `lint:layers`; masaüstü (1440), tablet (820), mobil (390) ekran görüntüleri.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 4 — 2026-12-23 · Filtreleme ve ürün detay
- **Araç:** Claude (Opus 5.5)
- **İstem:** "Projeye devam et": ürün detay sayfası ve kategori filtre paneli.
- **Çıktı:**
  - `useProductFilters` (URL ↔ filtre durumu), `useProductList` (filtreli ürün çekme), `OrganismFilterPanel`, `OrganismProductListing`.
  - Aynı listeleme yapısıyla kategori, arama, indirim, koleksiyon ve kampanya detay sayfaları; kampanyalar listesi ve mağazalar (şehir filtresi) dolduruldu.
  - Ürün detay: `ProductGallery`, `ProductPurchase`, `SizeGuideModal`, `ProductCarousel`, `ProductReviews`; seçili renk URL'de (`?renk=`), Product JSON-LD, canonical.
- **Tasarım kararı:** Filtrelerin tek doğruluk kaynağı URL. Store'da tutmak yerine URL seçildi çünkü link paylaşılabiliyor, geri tuşu doğal çalışıyor ve SSR ilk yüklemede filtreli sonucu basabiliyor.
- **Ajanın kendi yakaladığı hatalar:**
  - Mobil menü her `route.fullPath` değişiminde tüm çekmeceleri kapatıyordu; filtre seçimi de URL'yi değiştirdiği için mobil filtre çekmecesi her tıklamada kapanacaktı. → Yalnızca `route.path` değişince ve yalnızca kendi çekmecesi açıksa kapanacak şekilde düzeltildi.
  - `noUncheckedIndexedAccess` açık olduğu için `route.query.x` `undefined` olabiliyordu; tip hatası düzeltildi.
  - Mobil ekran görüntüsünde "N ürün" yazısının iki satıra bölündüğü görüldü → mobilde gizlendi (sayı zaten çekmecedeki düğmede).
- **Doğrulama:** typecheck, `lint:layers`, build, generate; Playwright ile 23 etkileşim testi (filtre URL'ye yazılıyor ve sonucu değiştiriyor, fiyat sıralaması doğru, sayfalama + geri tuşu, beden seçmeden sepete ekleme engelleniyor, beden tablosu açılıp ESC ile kapanıyor, sepet yenilemede korunuyor, mobil filtre çekmecesi açık kalıyor, olmayan koleksiyon 404).
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 5 — 2026-12-24 · Marka adı ve görsel altyapısı
- **Araç:** Claude (Opus 5.5)
- **İstem:** Site adını "DeFacto" yap (yazı stili aynı kalsın); fotoğraflar nasıl eklenecek?
- **Çıktı:**
  - `brand.ts` → "DeFacto" / "DEFACTO". İsim tek dosyadan yönetildiği için başka dosyaya dokunulmadı.
  - Seed script'e görsel çözümleme: `public/images` altında gerçek fotoğraf varsa onun yolu, yoksa SVG yer tutucu. Ürünler için kategori başına fotoğraf havuzu (`images/urunler/<kategori>/`), isteğe bağlı renge özel fotoğraflar (`siyah-1.jpg`).
  - `GORSELLER.md`: gereken 70 görselin klasör/ad listesi, boyut önerileri, kaynak kayıt tablosu.
- **Ajanın kendi yakaladığı hatalar (sahte test fotoğraflarıyla denenerek):**
  - Beyaz renkli bir ürün `siyah-2.jpg` gösteriyordu → başka renge ait fotoğraflar havuzdan dışlandı.
  - Renge özel yalnızca 2 fotoğraf varsa 3. görsel olarak ilki tekrar ediyordu → kaç fotoğraf varsa o kadar gösteriliyor.
- **Doğrulama:** Fotoğraf eklemenin ürün verisini (fiyat, stok, isim) değiştirmediği eski/yeni JSON karşılaştırmasıyla kontrol edildi (`rand()` çağrı sırası korunuyor). API'nin jpg/webp/svg'yi doğru içerik tipiyle sunduğu ve sayfada göründüğü tarayıcıda doğrulandı.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 6 — 2026-12-24 · Gerçek siteye göre yeniden tasarım
- **Araç:** Claude (Opus 5.5), tarayıcı ile hedef site incelemesi
- **İstem:** "Bu sitenin şu anki siteyle alakası yok, nereden bakarak yapıyorsun?"
- **Tespit (önemli ders):** İlk 5 adımda görünüm hedef siteye **bakılmadan**, genel e-ticaret kalıplarıyla tahmin edilerek yapılmıştı. Ajan bunu baştan belirtmemişti. Kullanıcı fark edince site tarayıcıda açılıp incelendi.
- **İnceleme yöntemi:** Ana sayfa, kategori, ürün detay ve mobil görünüm ekran görüntüleriyle incelendi; yazı tipi, renkler, ölçüler ve yerleşim sayfanın hesaplanmış stillerinden (getComputedStyle, getBoundingClientRect) okundu. Gerçek sitenin sepetine bir şey eklenmedi; beden seçiminin nasıl çalıştığı DOM'dan anlaşıldı.
- **Değişenler:**
  - Libre Franklin yazı tipi (npm ile gömülü), metin `#22242a`, indirim `#760807`, ince/büyük harf tipografi, fiyat biçimi `2299.99 TL`.
  - Header: hamburger + logo + çerçeveli arama + yazılı bağlantılar; ana sayfada şeffaf, kaydırınca beyaz. Hover mega menü kaldırıldı (hedefte yok), yerine sekmeli hamburger menü paneli (`MenuDrawer`).
  - Ana sayfa: tam genişlik banner + ikili satırlar + "Yeni ne var bu hafta?".
  - Kategori: alt kategori yazıları, GÖRÜNÜM 1-2-3 (URL'de), FİLTRELER sağ çekmece (sıralama içinde, taslak + UYGULA), editoryal ızgara.
  - Ürün kartı sadeleşti; "+" ile hızlı ekle penceresi (`QuickAddModal`).
  - Ürün detay: zikzak galeri, kare renkler, SEPETE EKLE → beden seçim paneli, bilgi bağlantıları → yan panel, JSON-LD BreadcrumbList.
- **Ajanın kendi yakaladığı hatalar (test + ekran görüntüsüyle):**
  - Masaüstünde galerinin boş hücresi bilgi alanının üstüne biniyor, renk kutularına tıklanamıyordu (galeri `position: relative` olduğu için üstte boyanıyordu) → bilgi alanına `z-index`, boş hücrelere `pointer-events: none`.
  - Mobilde ürün kartının fiyat satırı kartı taşırıp sayfayı 421 px'e genişletiyordu; bu yüzden filtre çekmecesi ekrandan taşıyor, "Uygula" tıklanamıyordu → satıra `min-width: 0`, fiyata `flex-wrap`. Tüm sayfalar 390 px'te ölçülerek doğrulandı.
  - Menü sekmeleri küçük harf görünüyordu: tarayıcılar `<button>`'da `text-transform`'u sıfırlar → genel kural eklendi.
- **Doğrulama:** typecheck, `lint:layers`, build; Playwright ile 30 etkileşim testi (header şeffaflığı, font yüklenmesi, menü, filtre taslak/uygula, sıralama + yeni fiyat biçimi, görünüm 1/3, hızlı ekle, beden paneli, ölçüler, bilgi paneli, mobil filtre); konsol temiz.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 7 — 2026-12-24 · Giriş, kayıt ve Firebase eşlemesi
- **Araç:** Claude (Opus 5.6)
- **İstem:** "Devam edelim": giriş, kayıt, şifre sıfırlama ve Firebase bağlantısı.
- **Çıktı:** `useAuth`, `useCloudSync`, `utils/validation.ts`, `utils/cart.ts`; LoginForm, RegisterForm, PasswordResetForm, PasswordField; çıkış düğmesi. Üyelik ekranlarının tasarımı özgündür, hedef siteden alınmadı.
- **Tasarım kararı:** Misafir sepeti girişte hesaptakiyle birleşir; aynı üründe büyük adet kalır (toplansaydı tekrar girişte adet şişerdi).
- **Testte yakalanan hatalar:**
  - Favoriler hidrasyondan önce yüklenince kalp ikonu boş kalıyordu → yükleme `onNuxtReady` sonrasına alındı.
  - `?redirect=//baska-site.com` dış adres sayılmıyordu → `safeRedirect` eklendi.
- **Doğrulama:** typecheck, build, `lint:layers`; tarayıcı testleri. Firebase Auth yanıtları taklit edildi; gerçek Firebase projesi ve Firestore ile henüz denenmedi.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 8 — 2026-12-25 · Favoriler kayboluyor hatası
- **Araç:** Claude (Opus 5.6)
- **İstem:** "Hesaba giriş çıkış yapınca sepettekiler duruyor ama favoriler siliniyor." (Hatayı gerçek Firebase ile denerken öğrenci buldu.)
- **Bulgular:** Favorilerim sayfası henüz yer tutucuydu, kayıtlı favorileri göstermiyordu. Ayrıca kayıt 500 ms geciktirildiği için hemen çıkış/yenileme yapılınca son değişiklik kaybolabiliyordu.
- **Çözüm:** Favorilerim sayfası yazıldı (`/api/products?ids=`); çıkıştan önce bekleyen kayıt tamamlanıyor (`flush`), kaydedilmemiş değişiklik yenilemede korunuyor.
- **Doğrulama:** Taklit Firestore ile giriş/çıkış/yenileme testleri.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 9 — 2026-12-25 · Gereksinim denetimi ve düzeltmeler
- **Araç:** Claude (Opus 5.6)
- **İstem:** "Hocanın dökümanındaki kurallara uyuyorsun değil mi?"
- **Bulgular:** Bazı tipler `types/` dışındaydı; API kapalıyken liste sayfaları "ürün bulunamadı", detay sayfaları 404 gösteriyordu; bazı sayfalarda Open Graph etiketleri eksikti.
- **Çözüm:** Tipler `types/` altına taşındı; `ProductListing` hata durumu ve "Tekrar Dene" kazandı; `toPageError` 404 ile 503'ü ayırıyor; `usePageSeo` etiketleri tek yerden üretiyor.
- **Doğrulama:** typecheck, build, generate, `lint:layers`; API kapatılıp açılarak tarayıcıda denendi.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 10 — 2026-12-25 · Fotoğraflar ve ürün kataloğu
- **Araç:** Claude (Opus 5.6), uygulama içi tarayıcı
- **İstem:** "Bana güvendiğin yerden site ile alakalı fotoğrafları indir, onları projeye dahil edelim."
- **Çıktı:** Pexels'ten 31 fotoğraf seçildi, her indirmeyi öğrenci onayladı. Kırpılmış WebP dosyaları; elle yazılmış 102 ürünlük katalog (`catalog.ts`); fotoğrafı olmayan ürünler için SVG kıyafet çizimleri (`drawings.ts`); fotoğrafçı ve bağlantı tablosu (`GORSELLER.md`).
- **Tasarım kararı:** Ürün adları fotoğraftaki parçaya göre yazıldı. Eski rastgele üretimde ad ile görsel uyuşmuyordu.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 11 — 2026-12-25 · Özgün kimlik: Lodos
- **Araç:** Claude (Opus 5.6)
- **İstem:** Sitenin DeFacto'nun kopyası gibi görünmesi istendi.
- **Tartışma:** Ajan, gerçek bir markanın adını ve görünümünü taşıyan kopya yapmayı kabul etmedi; aynı sayfa ve işlevlerle özgün bir kimlik önerdi. Dökümandaki benzerlik ölçütü açısından risk konuşuldu.
- **Çıktı:** Lodos adı ve logosu, yeni renk ve yazı tipleri, yeniden yazılan header, ana sayfa, ürün kartı, ürün detay, listeleme ve menü; adını rüzgârlardan alan koleksiyonlar.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 12 — 2026-12-25 · Sepet, ödeme, hesap ve bilgi sayfaları
- **Araç:** Claude (Opus 5.6)
- **İstem:** "Bugün hem projeyi bitirip hem de videosunu çekmem lazım."
- **Çıktı:** Sepet; adres, kargo ve ödeme adımları; sipariş onayı; profil, adresler, siparişler, yorumlar; ürün yorumları; giriş ve adres pencereleri; 8 bilgi sayfası; Vitest birim testleri.
- **Testte yakalanan hatalar:**
  - Giriş penceresi sunucuda da çizilince Teleport sırası bozuluyor ve hidrasyon uyarısı çıkıyordu → `<ClientOnly>` içine alındı.
  - Hesap sayfaları mobilde 699 px'e taşıyordu → ızgara hücrelerine `min-width: 0`.
  - "2 Al 1 Öde" kampanyası sepette uygulanmıyordu, yani verilen söz tutulmuyordu → kampanya ürün seçkisine çevrildi.
- **Doğrulama:** typecheck, `lint:layers`, build, generate, birim testleri; tarayıcıda baştan sona sipariş akışı. Otomatik testlerde Firebase taklit edildi.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

## 13 — 2026-12-25 · Düzen hedef siteye geri döndürüldü
- **Araç:** Claude (Opus 5.6), uygulama içi tarayıcı
- **İstem:** "Bana bu sitenin aynı layout'u lazım. Projenin amacı hocanın verdiği teknolojilerle bir sitenin aynısını yapmak."
- **Sorun:** Ajan 11. kayıtta kendi tasarımını koymuştu; öğrenci bunun proje amacına uymadığını söyledi.
- **Çıktı:** Header, menü, ana sayfa, ürün kartı, listeleme, ürün detay, footer ve üyelik sayfaları hedef siteye bakılarak yeniden düzenlendi. Site adı, logo, fotoğraflar ve metinler projeye özgü kaldı.
- **İkinci tur:** Öğrenci menü, ölçü ve animasyonların hâlâ farklı olduğunu söyledi. Hedef sitedeki öğelerin konum, yazı boyutu ve geçiş süreleri tarayıcıda ölçüldü; header, menü, arama, ızgara, beden seçimi, filtre ve footer bu ölçülere göre yeniden yazıldı.
- **Doğrulama:** typecheck, birim testleri, build, generate; tarayıcıda aramadan siparişe bütün akış ve mobil taşma kontrolü.
- **Değerlendirmem:** _…_
- **Elle düzeltmeler:** _…_

<!-- Yeni kayıtları bu şablonla ekleyin:
## N — YYYY-AA-GG · Başlık
- **Araç:**
- **İstem:**
- **Çıktı:**
- **Değerlendirmem:**
- **Elle düzeltmeler:**
-->
