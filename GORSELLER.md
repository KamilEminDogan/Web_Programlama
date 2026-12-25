# Görseller ve Kaynakları

Hedef sitenin (defacto.com.tr) fotoğrafları ve logosu kullanılmadı. Projede iki tür görsel var:

1. **Fotoğraflar (31 adet):** Pexels'ten, Pexels Lisansı ile (ücretsiz kullanım, atıf zorunlu değil; yine de aşağıda verildi).
   Fotoğraflar kırpılıp küçültüldü ve WebP olarak `server-api/public/images/` altına kondu.
2. **Çizimler:** Fotoğrafı olmayan ürünler için projeye özel SVG kıyafet çizimleri. `server-api/src/lib/drawings.ts` renk ve kıyafet türüne göre üretir.

## Klasörler
| Klasör | İçerik | Oran |
|---|---|---|
| `urunler/<kategori>/<ad>-1.webp`, `-2.webp` | Ürün fotoğrafı: tam görünüm ve yakın detay | 2:3 |
| `collections/<slug>.webp` | Koleksiyon kapakları | 16:7 |
| `campaigns/<slug>.webp` | Kampanya kapakları | 16:7 |
| `banners/ban-1..3.webp`, `-m.webp` | Ana sayfa (masaüstü ve mobil) | 16:9 ve 3:4 |

## Yeni fotoğraf ekleme
1. Fotoğrafı `urunler/<kategori>/<ad>-1.webp` ve `<ad>-2.webp` adıyla koyun.
2. `server-api/scripts/catalog.ts` içinde ürünün rengini `siyah=<kategori>/<ad>` biçiminde yazın.
3. `npm run seed` çalıştırın, ardından `npm run api` sunucusunu yeniden başlatın. Dosya eksikse seed hata verir.

## Kaynaklar
| Kullanıldığı yer | Fotoğrafçı | Bağlantı |
|---|---|---|
| `kadin-elbise/denim` | Анна Хазова | [pexels.com/photo/5185755](https://www.pexels.com/photo/5185755/) |
| `kadin-elbise/desenli` | Aditya Rizqi | [pexels.com/photo/13282702](https://www.pexels.com/photo/13282702/) |
| `kadin-elbise/turkuaz` | Andrea Musto | [pexels.com/photo/31046828](https://www.pexels.com/photo/31046828/) |
| `kadin-elbise/puantiye, collections/meltem` | Ryan Pilato | [pexels.com/photo/5763044](https://www.pexels.com/photo/5763044/) |
| `kadin-elbise/keten, collections/imbat` | Dmitriy Ganin | [pexels.com/photo/7789138](https://www.pexels.com/photo/7789138/) |
| `kadin-dis-giyim/kemerli, banners/ban-2` | Zayona Fashion (musaabzayona) | [pexels.com/photo/18962296](https://www.pexels.com/photo/18962296/) |
| `kadin-dis-giyim/ekose` | Zayona Fashion (musaabzayona) | [pexels.com/photo/19490403](https://www.pexels.com/photo/19490403/) |
| `kadin-dis-giyim/blazer` | Zayona Fashion (musaabzayona) | [pexels.com/photo/18913370](https://www.pexels.com/photo/18913370/) |
| `kadin-dis-giyim/trenc, collections/poyraz, banners/ban-1` | Anna Kollor | [pexels.com/photo/14330813](https://www.pexels.com/photo/14330813/) |
| `kadin-dis-giyim/kirmizi, campaigns/kis-firsatlari` | Ceng Ismail | [pexels.com/photo/6190297](https://www.pexels.com/photo/6190297/) |
| `kadin-jean/mavi, kadin-tisort/crop-beyaz` | Anna Shvets | [pexels.com/photo/6555369](https://www.pexels.com/photo/6555369/) |
| `kadin-jean/yirtik, kadin-tisort/crop-gri, collections/karayel` | Daniel Duarte | [pexels.com/photo/15416842](https://www.pexels.com/photo/15416842/) |
| `kadin-jean/acik` | Dmitriy Steinke | [pexels.com/photo/17720437](https://www.pexels.com/photo/17720437/) |
| `kadin-sweatshirt/gri` | Alena Shekhovtcova | [pexels.com/photo/6995865](https://www.pexels.com/photo/6995865/) |
| `kadin-sweatshirt/siyah, erkek-esofman/beyaz, collections/yildiz` | Ron Lach | [pexels.com/photo/8346261](https://www.pexels.com/photo/8346261/) |
| `erkek-tisort/pembe, collections/samyeli` | Tima Miroshnichenko | [pexels.com/photo/8727491](https://www.pexels.com/photo/8727491/) |
| `erkek-tisort/siyah` | MART PRODUCTION | [pexels.com/photo/9558577](https://www.pexels.com/photo/9558577/) |
| `erkek-tisort/beyaz, campaigns/tisort-gunleri` | Ivan S | [pexels.com/photo/8498700](https://www.pexels.com/photo/8498700/) |
| `erkek-tisort/gri, erkek-jean/siyah` | Andrea Piacquadio | [pexels.com/photo/3760610](https://www.pexels.com/photo/3760610/) |
| `erkek-gomlek/ekose` | Ernest Amoako | [pexels.com/photo/29094072](https://www.pexels.com/photo/29094072/) |
| `erkek-gomlek/yesil, erkek-jean/acik` | Thirdman | [pexels.com/photo/8063387](https://www.pexels.com/photo/8063387/) |
| `erkek-gomlek/siyah` | Rubén Nava | [pexels.com/photo/37218538](https://www.pexels.com/photo/37218538/) |
| `erkek-dis-giyim/deri` | freestockpro | [pexels.com/photo/12955710](https://www.pexels.com/photo/12955710/) |
| `erkek-dis-giyim/siyah` | Tolga Aslantürk | [pexels.com/photo/11492699](https://www.pexels.com/photo/11492699/) |
| `erkek-dis-giyim/haki` | theamritdev | [pexels.com/photo/19613551](https://www.pexels.com/photo/19613551/) |
| `kiz-bebek/orgu` | Esra Türk | [pexels.com/photo/30791355](https://www.pexels.com/photo/30791355/) |
| `kiz-bebek/body, campaigns/minikler-haftasi` | yayuk88 | [pexels.com/photo/4858394](https://www.pexels.com/photo/4858394/) |
| `erkek-bebek/cizgili, collections/esinti` | Fernanda Neitzel | [pexels.com/photo/34121887](https://www.pexels.com/photo/34121887/) |
| `campaigns/sezon-sonu-indirimi` | Ksenia Chernaya | [pexels.com/photo/3965545](https://www.pexels.com/photo/3965545/) |
| `collections/kesisleme` | Ron Lach | [pexels.com/photo/8387807](https://www.pexels.com/photo/8387807/) |
| `banners/ban-3, campaigns/yeni-sezon` | Ron Lach | [pexels.com/photo/8311880](https://www.pexels.com/photo/8311880/) |
