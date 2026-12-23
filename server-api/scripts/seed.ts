/**
 * Örnek katalog verisi üretir: server-api/data/*.json
 * Çalıştırma: npm run seed
 * Deterministik: aynı SEED her seferinde aynı veriyi üretir.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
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

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
const PUBLIC_IMAGES = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
const PRODUCT_COUNT = 160

// --- Görsel çözümleme ---
// server-api/public/images altında gerçek fotoğraf varsa onun yolu, yoksa SVG yer tutucu yolu yazılır.
// Ayrıntılar: GORSELLER.md
const IMAGE_EXTS = ['webp', 'jpg', 'jpeg', 'png', 'avif']
const imageStats = { real: 0, placeholder: 0, productsWithPhotos: 0 }

/** Tek görsel: images/<folder>/<name>.<webp|jpg|…> varsa o, yoksa .svg yer tutucu. */
function img(folder: string, name: string): string {
  for (const ext of IMAGE_EXTS) {
    if (existsSync(join(PUBLIC_IMAGES, folder, `${name}.${ext}`))) {
      imageStats.real++
      return `/images/${folder}/${name}.${ext}`
    }
  }
  imageStats.placeholder++
  return `/images/${folder}/${name}.svg`
}

/** Bir kategorinin ürün fotoğraf havuzu: images/urunler/<kategori-slug>/* (doğal sıralı). */
function photoPool(categorySlug: string): string[] {
  const dir = join(PUBLIC_IMAGES, 'urunler', categorySlug)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => IMAGE_EXTS.some((ext) => f.toLowerCase().endsWith(`.${ext}`)))
    .sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }))
    .map((f) => `/images/urunler/${categorySlug}/${f}`)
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
function pick<T>(arr: readonly T[]): T {
  const item = arr[Math.floor(rand() * arr.length)]
  if (item === undefined) throw new Error('pick: boş dizi')
  return item
}
function pickMany<T>(arr: readonly T[], min: number, max: number): T[] {
  const count = min + Math.floor(rand() * (max - min + 1))
  return [...arr].sort(() => rand() - 0.5).slice(0, count)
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
interface LeafDef {
  slug: string
  name: string
  gender: Gender
  types: string[]
  sizes: string[]
  priceRange: [number, number]
}

const adultSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const kidSizes = ['5-6 Yaş', '7-8 Yaş', '9-10 Yaş', '11-12 Yaş', '13-14 Yaş']
const babySizes = ['0-3 Ay', '3-6 Ay', '6-9 Ay', '9-12 Ay', '12-18 Ay']

const tops: Array<{ slug: string; name: string; gender: Gender | null; parent: string | null }> = [
  { slug: 'kadin', name: 'Kadın', gender: 'kadin', parent: null },
  { slug: 'erkek', name: 'Erkek', gender: 'erkek', parent: null },
  { slug: 'cocuk', name: 'Çocuk', gender: null, parent: null },
  { slug: 'kiz-cocuk', name: 'Kız Çocuk', gender: 'kiz-cocuk', parent: 'cocuk' },
  { slug: 'erkek-cocuk', name: 'Erkek Çocuk', gender: 'erkek-cocuk', parent: 'cocuk' },
  { slug: 'bebek', name: 'Bebek', gender: null, parent: 'cocuk' },
]

const leaves: Array<LeafDef & { parent: string }> = [
  { parent: 'kadin', slug: 'kadin-elbise', name: 'Elbise', gender: 'kadin', types: ['Midi Elbise', 'Mini Elbise', 'Maxi Elbise', 'Gömlek Elbise'], sizes: adultSizes, priceRange: [449, 1299] },
  { parent: 'kadin', slug: 'kadin-tisort', name: 'Tişört', gender: 'kadin', types: ['Bisiklet Yaka Tişört', 'V Yaka Tişört', 'Crop Tişört', 'Baskılı Tişört'], sizes: adultSizes, priceRange: [149, 399] },
  { parent: 'kadin', slug: 'kadin-jean', name: 'Jean', gender: 'kadin', types: ['Mom Jean', 'Wide Leg Jean', 'Skinny Jean', 'Straight Jean'], sizes: adultSizes, priceRange: [499, 999] },
  { parent: 'kadin', slug: 'kadin-dis-giyim', name: 'Dış Giyim', gender: 'kadin', types: ['Şişme Mont', 'Trençkot', 'Kaşe Kaban', 'Denim Ceket'], sizes: adultSizes, priceRange: [899, 2999] },
  { parent: 'kadin', slug: 'kadin-sweatshirt', name: 'Sweatshirt', gender: 'kadin', types: ['Kapüşonlu Sweatshirt', 'Oversize Sweatshirt', 'Fermuarlı Sweatshirt'], sizes: adultSizes, priceRange: [349, 799] },
  { parent: 'kadin', slug: 'kadin-tesettur-giyim', name: 'Tesettür Giyim', gender: 'kadin', types: ['Tunik', 'Ferace', 'Uzun Elbise', 'Etek'], sizes: adultSizes, priceRange: [399, 1499] },
  { parent: 'erkek', slug: 'erkek-tisort', name: 'Tişört', gender: 'erkek', types: ['Bisiklet Yaka Tişört', 'Polo Yaka Tişört', 'Basic Tişört', 'Baskılı Tişört'], sizes: adultSizes, priceRange: [149, 449] },
  { parent: 'erkek', slug: 'erkek-gomlek', name: 'Gömlek', gender: 'erkek', types: ['Oxford Gömlek', 'Keten Gömlek', 'Ekose Gömlek', 'Uzun Kollu Gömlek'], sizes: adultSizes, priceRange: [399, 899] },
  { parent: 'erkek', slug: 'erkek-jean', name: 'Jean', gender: 'erkek', types: ['Slim Fit Jean', 'Regular Fit Jean', 'Carrot Fit Jean', 'Baggy Jean'], sizes: adultSizes, priceRange: [499, 1099] },
  { parent: 'erkek', slug: 'erkek-dis-giyim', name: 'Dış Giyim', gender: 'erkek', types: ['Şişme Mont', 'Kaban', 'Bomber Ceket', 'Yelek'], sizes: adultSizes, priceRange: [899, 3299] },
  { parent: 'erkek', slug: 'erkek-esofman', name: 'Eşofman', gender: 'erkek', types: ['Eşofman Altı', 'Jogger', 'Eşofman Takımı'], sizes: adultSizes, priceRange: [299, 899] },
  { parent: 'kiz-cocuk', slug: 'kiz-cocuk-elbise', name: 'Elbise', gender: 'kiz-cocuk', types: ['Kolsuz Elbise', 'Tüllü Elbise', 'Uzun Kollu Elbise'], sizes: kidSizes, priceRange: [249, 599] },
  { parent: 'kiz-cocuk', slug: 'kiz-cocuk-tisort', name: 'Tişört', gender: 'kiz-cocuk', types: ['Baskılı Tişört', 'Basic Tişört'], sizes: kidSizes, priceRange: [99, 249] },
  { parent: 'erkek-cocuk', slug: 'erkek-cocuk-tisort', name: 'Tişört', gender: 'erkek-cocuk', types: ['Baskılı Tişört', 'Polo Tişört'], sizes: kidSizes, priceRange: [99, 249] },
  { parent: 'erkek-cocuk', slug: 'erkek-cocuk-pantolon', name: 'Pantolon', gender: 'erkek-cocuk', types: ['Jogger Pantolon', 'Jean Pantolon', 'Kargo Pantolon'], sizes: kidSizes, priceRange: [199, 499] },
  { parent: 'bebek', slug: 'kiz-bebek', name: 'Kız Bebek', gender: 'kiz-bebek', types: ['Tulum', 'Body', 'Elbise'], sizes: babySizes, priceRange: [129, 349] },
  { parent: 'bebek', slug: 'erkek-bebek', name: 'Erkek Bebek', gender: 'erkek-bebek', types: ['Tulum', 'Body', 'Alt Üst Takım'], sizes: babySizes, priceRange: [129, 349] },
]

const categories: Category[] = [
  ...tops.map((t, i) => ({
    id: `cat-${i + 1}`,
    slug: t.slug,
    name: t.name,
    parentSlug: t.parent,
    gender: t.gender,
    image: img('categories', t.slug),
    order: i,
  })),
  ...leaves.map((l, i) => ({
    id: `cat-${tops.length + i + 1}`,
    slug: l.slug,
    name: l.name,
    parentSlug: l.parent,
    gender: l.gender,
    image: img('categories', l.slug),
    order: i,
  })),
]

// --- Koleksiyonlar ("marka" karşılığı) ---
const collectionDefs = [
  ['dfit', 'DFit Spor', 'Antrenman ve günlük spor için performans koleksiyonu.'],
  ['basic', 'Basic', 'Her gardırobun temel parçaları.'],
  ['denim-studio', 'Denim Studio', 'Farklı kesimlerde jean ve denim parçalar.'],
  ['premium-line', 'Premium Line', 'Özel kumaşlar ve detaylı işçilik.'],
  ['ofis-stili', 'Ofis Stili', 'Şık ve rahat iş kombinleri.'],
  ['modest', 'Modest', 'Tesettür ve uzun kesim modeller.'],
  ['kids-club', 'Kids Club', 'Çocuklar için eğlenceli ve rahat parçalar.'],
  ['kis-koleksiyonu', 'Kış Koleksiyonu', 'Soğuk günler için mont, kaban ve triko.'],
] as const

const collections: Collection[] = collectionDefs.map(([slug, name, description], i) => ({
  id: `col-${i + 1}`,
  slug,
  name,
  description,
  logoText: name.toUpperCase(),
  bannerImage: img('collections', slug),
}))

function collectionFor(leaf: LeafDef): string {
  if (leaf.gender.includes('bebek') || leaf.gender.includes('cocuk')) return 'kids-club'
  if (leaf.slug.includes('tesettur')) return 'modest'
  if (leaf.slug.includes('jean')) return 'denim-studio'
  if (leaf.slug.includes('dis-giyim')) return 'kis-koleksiyonu'
  if (leaf.slug.includes('esofman') || leaf.slug.includes('sweatshirt')) return pick(['dfit', 'basic'])
  if (leaf.slug.includes('gomlek')) return pick(['ofis-stili', 'premium-line'])
  return pick(['basic', 'premium-line', 'ofis-stili'])
}

// --- Kampanyalar ---
const campaigns: Campaign[] = [
  { slug: 'sezon-sonu-indirimi', title: 'Sezon Sonu İndirimi', badge: "%50'ye varan indirim", description: 'Seçili ürünlerde sepette ek indirim.' },
  { slug: '2-al-1-ode', title: '2 Al 1 Öde', badge: '2 Al 1 Öde', description: 'Kampanyalı tişörtlerde ikinci ürün bedava.' },
  { slug: 'yeni-sezon', title: 'Yeni Sezon', badge: 'Yeni', description: 'Bu haftanın yeni gelenleri.' },
  { slug: 'kis-firsatlari', title: 'Kış Fırsatları', badge: "%30 indirim", description: 'Mont ve kabanlarda özel fiyatlar.' },
  { slug: 'okula-donus', title: 'Okula Dönüş', badge: "%25 indirim", description: 'Çocuk koleksiyonunda okul alışverişi.' },
].map((c, i) => ({
  id: `camp-${i + 1}`,
  ...c,
  image: img('campaigns', c.slug),
  startsAt: '2026-12-01T00:00:00.000Z',
  endsAt: '2027-01-31T23:59:59.000Z',
  conditions: [
    'Kampanya stoklarla sınırlıdır.',
    'Diğer kampanyalarla birleştirilemez.',
    'Mağaza ve online alışverişlerde geçerlidir.',
  ],
}))

// --- Ürünler ---
const palette: ProductColor[] = [
  { code: 'siyah', name: 'Siyah', hex: '#111111' },
  { code: 'beyaz', name: 'Beyaz', hex: '#f5f5f5' },
  { code: 'lacivert', name: 'Lacivert', hex: '#1f2a44' },
  { code: 'gri', name: 'Gri', hex: '#8a8a8a' },
  { code: 'bej', name: 'Bej', hex: '#d8c3a5' },
  { code: 'haki', name: 'Haki', hex: '#5d6b3f' },
  { code: 'bordo', name: 'Bordo', hex: '#6d1a2b' },
  { code: 'mavi', name: 'Mavi', hex: '#4a78b5' },
  { code: 'pembe', name: 'Pembe', hex: '#e8a6b8' },
  { code: 'ekru', name: 'Ekru', hex: '#efe6d2' },
]
const fits = ['Regular Fit', 'Slim Fit', 'Oversize Fit', 'Relax Fit', 'Standart Kalıp']
const materials = ['%100 Pamuk', '%95 Pamuk %5 Elastan', '%65 Polyester %35 Viskon', '%100 Keten', 'Denim']

const products: Product[] = []
for (let i = 0; i < PRODUCT_COUNT; i++) {
  const leaf = leaves[i % leaves.length]
  if (!leaf) continue
  const type = pick(leaf.types)
  // Bebek ürünlerinde ve adında zaten kalıp geçen ürünlerde ("Slim Fit Jean") kalıp öneki eklenmez
  const fit = leaf.gender.includes('bebek') || type.includes('Fit') ? undefined : pick(fits)
  const name = fit ? `${fit} ${type}` : type
  const id = `p-${String(i + 1).padStart(4, '0')}`
  const slug = `${slugify(name)}-${id}`
  const colors = pickMany(palette, 1, 4)
  const sizes = leaf.sizes.slice(0, 3 + Math.floor(rand() * (leaf.sizes.length - 2)))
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
  // Fotoğraf havuzu varsa: önce adı renk koduyla başlayanlar (siyah-1.jpg), yoksa tüm havuz.
  // Her ürün havuzda farklı bir noktadan başlar ki yan yana kartlar aynı fotoğrafı göstermesin.
  // (rand() çağrılmaz: fotoğraf eklemek ürün verisini değiştirmez.)
  const pool = photoPool(leaf.slug)
  if (pool.length) imageStats.productsWithPhotos++
  const fileName = (p: string): string => p.split('/').pop() ?? ''
  const isColorSpecific = (p: string): boolean => palette.some((pc) => fileName(p).startsWith(`${pc.code}-`))
  const generic = pool.filter((p) => !isColorSpecific(p))
  const images: ProductImage[] = colors.flatMap((c, ci) => {
    if (!pool.length) {
      return [1, 2, 3].map((n) => ({ url: `/images/products/${id}-${c.code}-${n}.svg`, alt: `${name} ${c.name} ${n}`, color: c.code }))
    }
    // Öncelik: bu renge ait fotoğraflar → renksiz (genel) fotoğraflar → son çare tüm havuz.
    // Başka bir renge ait fotoğraf (ör. beyaz ürüne siyah-1.jpg) kullanılmaz.
    const colored = pool.filter((p) => fileName(p).startsWith(`${c.code}-`))
    const source = colored.length ? colored : generic.length ? generic : pool
    const count = Math.min(3, source.length) // 2 fotoğraf varsa 2 gösterilir, tekrar edilmez
    const start = colored.length ? 0 : (Math.floor(i / leaves.length) * 3 + ci) % source.length
    return Array.from({ length: count }, (_, n) => ({
      url: source[(start + n) % source.length] ?? '',
      alt: `${name} ${c.name} ${n + 1}`,
      color: c.code,
    }))
  })
  const campaignSlugs: string[] = []
  if (onSale) campaignSlugs.push('sezon-sonu-indirimi')
  if (leaf.slug.includes('tisort') && rand() < 0.5) campaignSlugs.push('2-al-1-ode')
  if (leaf.slug.includes('dis-giyim') && onSale) campaignSlugs.push('kis-firsatlari')
  if ((leaf.gender.includes('cocuk')) && rand() < 0.5) campaignSlugs.push('okula-donus')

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
    description: `${name}. ${fit ? fit + ' kesim, ' : ''}günlük kullanıma uygun, rahat bir parça. Örnek ürün açıklamasıdır.`,
    gender: leaf.gender,
    categorySlug: leaf.slug,
    collectionSlug: collectionFor(leaf),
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
    material: pick(materials),
    createdAt,
    salesCount,
  })
}

// --- Bannerlar ---
const banners: Banner[] = [
  { placement: 'home-hero', title: 'Yeni Sezon', subtitle: 'Kış koleksiyonu mağazalarda', link: '/kampanyalar/yeni-sezon' },
  { placement: 'home-hero', title: 'Sezon Sonu İndirimi', subtitle: "%50'ye varan indirim", link: '/kampanyalar/sezon-sonu-indirimi' },
  { placement: 'home-hero', title: 'Kış Fırsatları', subtitle: 'Mont ve kabanlar', link: '/kampanyalar/kis-firsatlari' },
  { placement: 'home-grid', title: 'Kadın Elbise', link: '/kategori/kadin/kadin-elbise' },
  { placement: 'home-grid', title: 'Kadın Dış Giyim', link: '/kategori/kadin/kadin-dis-giyim' },
  { placement: 'home-grid', title: 'Kadın Jean', link: '/kategori/kadin/kadin-jean' },
  { placement: 'home-grid', title: 'Erkek Tişört', link: '/kategori/erkek/erkek-tisort' },
  { placement: 'home-grid', title: 'Tesettür Giyim', link: '/kategori/kadin/kadin-tesettur-giyim' },
  { placement: 'home-grid', title: 'Çocuk', link: '/kategori/cocuk' },
  { placement: 'home-drop', title: 'Yeni Ne Var Bu Hafta?', subtitle: 'Aşağı kaydırın', link: '/kampanyalar/yeni-sezon' },
].map((b, i) => ({
  id: `ban-${i + 1}`,
  order: i,
  image: img('banners', `ban-${i + 1}`),
  mobileImage: img('banners', `ban-${i + 1}-m`),
  ...b,
})) as Banner[]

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
    name: `${district} AVM Mağazası`,
    city,
    district,
    address: `${district} AVM, Kat 1, No: ${Math.floor(rand() * 200) + 1}, ${district}/${city}`,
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
const emptyPools = leaves.filter((l) => photoPool(l.slug).length === 0).map((l) => l.slug)
console.log(
  `Görseller: ${imageStats.real} sabit görsel gerçek fotoğraf, ${imageStats.placeholder} yer tutucu. ` +
    `Ürünler: ${imageStats.productsWithPhotos}/${products.length} ürün fotoğraf havuzundan.`,
)
if (emptyPools.length) console.log(`Fotoğraf havuzu boş kategoriler (images/urunler/<slug>/): ${emptyPools.join(', ')}`)
