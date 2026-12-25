/**
 * Örnek katalog verisi üretir: server-api/data/*.json
 * Çalıştırma: npm run seed
 * Deterministik: aynı SEED her seferinde aynı veriyi üretir.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner,
  Campaign,
  Category,
  Collection,
  Gender,
  Product,
  ProductColor,
  ProductImage,
  ProductVariant,
  Store,
} from '../../types/index'
import { PALETTE } from '../src/lib/palette'
import { leaves } from './catalog'

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
const PUBLIC_IMAGES = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')

/** public/images altındaki gerçek dosyanın yolu; dosya yoksa seed hata verir (kırık görsel oluşmasın). */
function img(path: string): string {
  if (!existsSync(join(PUBLIC_IMAGES, `${path}.webp`))) throw new Error(`Görsel bulunamadı: ${path}.webp`)
  return `/images/${path}.webp`
}

// --- deterministik rastgele sayı üreteci (mulberry32) ---
let seed = 20261220
function rand(): number {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
function slugify(s: string): string {
  const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }
  return s
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıöşü]/g, (c) => map[c] ?? c)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// --- Kategoriler ---
const tops: Array<{ slug: string; name: string; gender: Gender | null; parent: string | null }> = [
  { slug: 'kadin', name: 'Kadın', gender: 'kadin', parent: null },
  { slug: 'erkek', name: 'Erkek', gender: 'erkek', parent: null },
  { slug: 'cocuk', name: 'Çocuk', gender: null, parent: null },
  { slug: 'kiz-cocuk', name: 'Kız Çocuk', gender: 'kiz-cocuk', parent: 'cocuk' },
  { slug: 'erkek-cocuk', name: 'Erkek Çocuk', gender: 'erkek-cocuk', parent: 'cocuk' },
  { slug: 'bebek', name: 'Bebek', gender: null, parent: 'cocuk' },
]

// --- Koleksiyonlar ("marka" karşılığı): her biri adını bir rüzgârdan alır ---
const collections: Collection[] = [
  ['poyraz', 'Poyraz', 'Kuzeydoğudan gelen soğuğa karşı kaban, mont ve trençkotlar.'],
  ['meltem', 'Meltem', 'Hafif kumaşlar ve hareketli kesimlerle elbiseler.'],
  ['imbat', 'İmbat', 'Denizden esen serinlik gibi: gömlekler ve ketenler.'],
  ['karayel', 'Karayel', 'Sert rüzgâra dayanıklı denimler ve jeanler.'],
  ['samyeli', 'Samyeli', 'Sıcak günlerin tişörtleri ve temel parçaları.'],
  ['yildiz', 'Yıldız', 'Kapüşonlular ve eşofmanlarla rahat günler.'],
  ['kesisleme', 'Keşişleme', 'Uzun kesim tunikler ve feraceler.'],
  ['esinti', 'Esinti', 'Çocuklar ve bebekler için yumuşak, dayanıklı parçalar.'],
].map(([slug = '', name = '', description = ''], i) => ({
  id: `col-${i + 1}`,
  slug,
  name,
  description,
  logoText: name,
  bannerImage: img(`collections/${slug}`),
}))

// --- Kampanyalar ---
const campaigns: Campaign[] = [
  { slug: 'sezon-sonu-indirimi', title: 'Sezon Sonu İndirimi', badge: "%50'ye varan indirim", description: 'Fiyatı düşen parçaların tamamı bir arada.' },
  { slug: 'tisort-gunleri', title: 'Tişört Günleri', badge: 'Seçki', description: 'Bol kesimden polo yakaya, haftanın öne çıkan tişörtleri.' },
  { slug: 'yeni-sezon', title: 'Yeni Sezon', badge: 'Yeni', description: 'Bu haftanın yeni gelenleri.' },
  { slug: 'kis-firsatlari', title: 'Kış Fırsatları', badge: "%50'ye varan indirim", description: 'Mont, kaban ve trençkotlarda düşen fiyatlar.' },
  { slug: 'minikler-haftasi', title: 'Minikler Haftası', badge: 'Seçki', description: 'Çocuklar ve bebekler için haftanın öne çıkanları.' },
].map((c, i) => ({
  id: `camp-${i + 1}`,
  ...c,
  image: img(`campaigns/${c.slug}`),
  startsAt: '2026-12-01T00:00:00.000Z',
  endsAt: '2027-01-31T20:59:59.000Z',
  conditions: [
    'Ürün sayfasında gördüğünüz fiyat, indirim uygulanmış son fiyattır.',
    'Seçki stoklarla sınırlıdır.',
    'Mağazalarda ve internet sitesinde geçerlidir.',
  ],
}))

// --- Ürünler ---
const products: Product[] = []
let photoProducts = 0
// Her turda kategorilerden birer ürün alınır: aynı kategorinin ürünleri listelerde yan yana yığılmaz.
const rounds = Math.max(...leaves.map((l) => l.products.length))
const catalog = Array.from({ length: rounds }, (_, r) =>
  leaves.flatMap((leaf) => (leaf.products[r] ? [{ leaf, item: leaf.products[r] }] : [])),
).flat()

for (const [i, { leaf, item }] of catalog.entries()) {
  const { name, fit } = item
  const id = `p-${String(i + 1).padStart(4, '0')}`
  const slug = `${slugify(name)}-${id}`

  const images: ProductImage[] = []
  const colors: ProductColor[] = item.colors.map((entry) => {
    const [code = '', photo] = entry.split('=')
    const color = PALETTE.find((c) => c.code === code)
    if (!color) throw new Error(`Bilinmeyen renk: ${code}`)
    for (const n of [1, 2]) {
      const url = photo ? img(`urunler/${photo}-${n}`) : `/images/cizim/${leaf.drawing}-${code}-${n}.svg`
      images.push({ url, alt: `${name}, ${color.name}${n === 2 ? ', yakın detay' : ''}`, color: code })
    }
    return color
  })
  if (item.colors[0]?.includes('=')) photoProducts++

  const sizes = leaf.sizes.slice(0, 4 + Math.floor(rand() * (leaf.sizes.length - 3)))
  const [minP, maxP] = leaf.priceRange
  const base = Math.round((minP + rand() * (maxP - minP)) / 10) * 10 - 0.01
  const onSale = rand() < 0.35
  const price = onSale ? Math.round((base * (0.5 + rand() * 0.3)) / 10) * 10 - 0.01 : base

  const variants: ProductVariant[] = colors.flatMap((c) =>
    sizes.map((s) => ({
      sku: `${id}-${c.code}-${slugify(s)}`,
      color: c.code,
      size: s,
      stock: rand() < 0.15 ? 0 : Math.floor(rand() * 25) + 1,
    })),
  )
  const campaignSlugs: string[] = []
  if (onSale) campaignSlugs.push('sezon-sonu-indirimi')
  if (leaf.slug.includes('tisort') && rand() < 0.5) campaignSlugs.push('tisort-gunleri')
  if (leaf.slug.includes('dis-giyim') && onSale) campaignSlugs.push('kis-firsatlari')
  if ((leaf.gender.includes('cocuk') || leaf.gender.includes('bebek')) && rand() < 0.5) campaignSlugs.push('minikler-haftasi')

  const daysAgo = Math.floor(rand() * 120)
  const createdAt = new Date(Date.UTC(2026, 11, 20) - daysAgo * 86400000).toISOString()
  if (daysAgo < 14) campaignSlugs.push('yeni-sezon')

  const tags: string[] = []
  if (daysAgo < 14) tags.push('yeni')
  const salesCount = Math.floor(rand() * 5000)
  if (salesCount > 4000) tags.push('cok-satan')
  if (onSale) tags.push('indirimli')

  products.push({
    id,
    slug,
    name,
    description: `${name}, ${item.material.toLocaleLowerCase('tr-TR')} kumaştan üretilir. ${fit ? `${fit} kalıbıyla gün boyu` : 'Yumuşak dokusuyla gün boyu'} rahat eder.`,
    gender: leaf.gender,
    categorySlug: leaf.slug,
    collectionSlug: leaf.collection,
    campaignSlugs,
    price,
    originalPrice: onSale ? base : null,
    colors,
    sizes,
    variants,
    images,
    rating: Math.round((3.2 + rand() * 1.8) * 10) / 10,
    reviewCount: Math.floor(rand() * 400),
    tags,
    fit,
    material: item.material,
    createdAt,
    salesCount,
  })
}

// Kategori görseli: o kategorideki (veya alt kategorilerindeki) ilk fotoğraflı ürün
function categoryImage(slug: string): string {
  const slugs = [slug, ...leaves.filter((l) => l.parent === slug || tops.some((t) => t.slug === l.parent && t.parent === slug)).map((l) => l.slug)]
  const images = products.filter((x) => slugs.includes(x.categorySlug)).map((x) => x.images[0]?.url ?? '')
  return images.find((url) => url.endsWith('.webp')) ?? images[0] ?? ''
}
const categories: Category[] = [...tops, ...leaves].map((c, i) => ({
  id: `cat-${i + 1}`,
  slug: c.slug,
  name: c.name,
  parentSlug: c.parent,
  gender: c.gender,
  image: categoryImage(c.slug),
  order: i,
}))

// --- Bannerlar ---
const heroes: Array<[string, string]> = [
  ['Yeni sezon geldi', '/kampanyalar/yeni-sezon'],
  ['Mont | Kaban', '/kategori/kadin/kadin-dis-giyim'],
  ['İndirim', '/indirim'],
]
// İkili satırlar: aynı parçanın tam görünümü ve yakın detayı yan yana
const pairs: Array<[string, string, string]> = [
  ['Elbise', '/kategori/kadin/kadin-elbise', 'kadin-elbise/puantiye'],
  ['Erkek tişört', '/kategori/erkek/erkek-tisort', 'erkek-tisort/siyah'],
  ['Jean', '/kategori/kadin/kadin-jean', 'kadin-jean/mavi'],
]
const banners: Banner[] = [
  ...heroes.map(([title, link], i): Banner => ({
    id: `ban-${i + 1}`,
    order: i,
    placement: 'home-hero',
    title,
    link,
    image: img(`banners/ban-${i + 1}`),
    mobileImage: img(`banners/ban-${i + 1}-m`),
  })),
  ...pairs.flatMap(([title, link, photo], i) =>
    [1, 2].map((n): Banner => ({
      id: `ban-${heroes.length + i * 2 + n}`,
      order: heroes.length + i * 2 + n,
      placement: 'home-grid',
      title,
      link,
      image: img(`urunler/${photo}-${n}`),
    })),
  ),
]

// --- Mağazalar ---
const cities: Array<[string, string[]]> = [
  ['İstanbul', ['Kadıköy', 'Beşiktaş', 'Bakırköy', 'Ümraniye', 'Başakşehir']],
  ['Ankara', ['Çankaya', 'Keçiören', 'Yenimahalle']],
  ['İzmir', ['Konak', 'Bornova', 'Karşıyaka']],
  ['Bursa', ['Nilüfer', 'Osmangazi']],
  ['Antalya', ['Muratpaşa', 'Konyaaltı']],
]
const stores: Store[] = cities.flatMap(([city, districts]) =>
  districts.map((district) => ({
    id: `str-${slugify(city)}-${slugify(district)}`,
    name: `${district} Mağazası`,
    city,
    district,
    address: `Çarşı Caddesi, No: ${Math.floor(rand() * 200) + 1}, ${district}/${city}`,
    phone: `0850 000 ${String(Math.floor(rand() * 90) + 10)} ${String(Math.floor(rand() * 90) + 10)}`,
    hours: '10:00 - 22:00',
    lat: 36 + rand() * 5,
    lng: 27 + rand() * 6,
  })),
)

// --- Yaz ---
mkdirSync(DATA_DIR, { recursive: true })
const files: Record<string, unknown> = { categories, collections, campaigns, products, banners, stores }
for (const [name, value] of Object.entries(files)) {
  writeFileSync(join(DATA_DIR, `${name}.json`), JSON.stringify(value, null, 2) + '\n', 'utf8')
}
console.log(
  `Seed tamam: ${products.length} ürün, ${categories.length} kategori, ${collections.length} koleksiyon, ` +
    `${campaigns.length} kampanya, ${banners.length} banner, ${stores.length} mağaza -> ${DATA_DIR}`,
)
console.log(`Görseller: ${photoProducts} ürün fotoğraflı, ${products.length - photoProducts} ürün kendi çizimimizle.`)
