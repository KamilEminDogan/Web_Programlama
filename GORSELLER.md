# Görseller — Nereye, Ne Koyulur?

Sitenin ürün fotoğrafları ve gerçek logosu **kullanılmaz** (proje gereksinimi). Görseller ücretsiz lisanslı stok fotoğraflardan
(ör. Unsplash, Pexels) ya da yapay zekayla üretilir. Hangi görseli nereden aldığınızı en alttaki tabloya yazın.

Bir görsel eksikse site bozulmaz; o görselin yerine otomatik bir renkli yer tutucu çıkar.

## Nasıl eklenir?
1. Fotoğrafı aşağıdaki tablodaki **klasöre**, tablodaki **adla** koyun. Uzantı `.webp`, `.jpg`, `.jpeg`, `.png` olabilir.
2. `npm run seed` çalıştırın. Çıktıda kaç görselin bulunduğu yazar.
3. `npm run api` sunucusunu yeniden başlatın.

> Fotoğraf eklemek ürün verisini (isim, fiyat, stok) değiştirmez; yalnızca görsel yolları güncellenir.

## Önerilen boyutlar
| Tür | Oran | Önerilen boyut | Dosya boyutu |
|---|---|---|---|
| Ürün | 2:3 dikey | 1200 × 1800 | ≤ 300 KB |
| Ana sayfa tam genişlik | 16:7 yatay | 1920 × 840 | ≤ 400 KB |
| Ana sayfa mobil / ikili satır | 3:4 dikey | 900 × 1200 | ≤ 250 KB |
| Koleksiyon / kampanya | 16:7 yatay | 1600 × 700 | ≤ 300 KB |

Görseller kutuya sığacak şekilde kırpılır (`object-fit: cover`), oran birebir tutmasa da olur. WebP önerilir.

## 1. Ürün fotoğrafları (en önemli kısım)
Her kategori için bir **fotoğraf havuzu** vardır. O kategorideki ürünler fotoğrafları havuzdan paylaşır.
Kategori başına **en az 3, ideal 6** fotoğraf yeterlidir.

Klasör: `server-api/public/images/urunler/<kategori>/`

Dosya adları:
- `1.jpg`, `2.jpg`, `3.jpg` … → **renksiz/genel** fotoğraflar
- `siyah-1.jpg`, `siyah-2.jpg`, `mavi-1.jpg` … → yalnızca o **renkteki** ürünlerde gösterilir (isteğe bağlı)

Renk kodları: `siyah, beyaz, lacivert, gri, bej, haki, bordo, mavi, pembe, ekru`

| Klasör | İçerik önerisi (arama terimi) |
|---|---|
| `kadin-elbise` | women dress model |
| `kadin-tisort` | women t-shirt |
| `kadin-jean` | women jeans |
| `kadin-dis-giyim` | women coat / puffer jacket |
| `kadin-sweatshirt` | women hoodie sweatshirt |
| `kadin-tesettur-giyim` | modest fashion long dress |
| `erkek-tisort` | men t-shirt |
| `erkek-gomlek` | men shirt |
| `erkek-jean` | men jeans |
| `erkek-dis-giyim` | men coat / jacket |
| `erkek-esofman` | men joggers tracksuit |
| `kiz-cocuk-elbise` | girl dress kids |
| `kiz-cocuk-tisort` | girl t-shirt kids |
| `erkek-cocuk-tisort` | boy t-shirt kids |
| `erkek-cocuk-pantolon` | boy pants kids |
| `kiz-bebek` | baby girl clothes |
| `erkek-bebek` | baby boy clothes |

> Çocuk ve bebek kategorilerinde yüzü görünen çocuk fotoğrafı yerine **katlanmış / askıda / düz zeminde** ürün fotoğrafı tercih edin.

## 2. Ana sayfa görselleri
Klasör: `server-api/public/images/banners/`

Ana sayfa, hedef sitedeki gibi alt alta tam genişlik görsellerden oluşur. Başlık yazıları sayfada görselin üstüne yazılır,
yani görselin içinde yazı olmasına gerek yoktur.

**Tam genişlik görseller** (masaüstü 16:7 yatay + mobil 3:4 dikey):

| Masaüstü | Mobil | Başlık |
|---|---|---|
| `ban-1.jpg` | `ban-1-m.jpg` | Yeni Sezon |
| `ban-2.jpg` | `ban-2-m.jpg` | Sezon Sonu İndirimi |
| `ban-3.jpg` | `ban-3-m.jpg` | Kış Fırsatları |

**İkili satırlar** (yan yana iki görsel, 3:4 dikey):

| Dosya | Kutu |
|---|---|
| `ban-4-m.jpg` | Kadın Elbise |
| `ban-5-m.jpg` | Kadın Dış Giyim |
| `ban-6-m.jpg` | Kadın Jean |
| `ban-7-m.jpg` | Erkek Tişört |
| `ban-8-m.jpg` | Tesettür Giyim |
| `ban-9-m.jpg` | Çocuk |

## 3. Koleksiyon kapakları
Klasör: `server-api/public/images/collections/`

`dfit.jpg`, `basic.jpg`, `denim-studio.jpg`, `premium-line.jpg`, `ofis-stili.jpg`, `modest.jpg`, `kids-club.jpg`, `kis-koleksiyonu.jpg`

## 4. Kampanya görselleri
Klasör: `server-api/public/images/campaigns/`

`sezon-sonu-indirimi.jpg`, `2-al-1-ode.jpg`, `yeni-sezon.jpg`, `kis-firsatlari.jpg`, `okula-donus.jpg`

## Toplam
En az: 17 × 3 ürün + 12 ana sayfa + 8 koleksiyon + 5 kampanya = **76 görsel**.

## Kaynak kaydı (hoca için)
| Görsel / klasör | Kaynak | Lisans |
|---|---|---|
| ör. `urunler/kadin-elbise/1.jpg` | unsplash.com/photos/… | Unsplash License |
| | | |
