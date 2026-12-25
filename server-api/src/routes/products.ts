import { Router } from 'express'
import type {
  ApiResponse,
  Product,
  ProductFacets,
  ProductListMeta,
  ProductSummary,
  SortOption,
} from '../../../types/index'
import { categoryWithDescendants, db } from '../lib/db'
import { fail, normalize, ok, paginate, qNum, qStr } from '../lib/http'

export const productsRouter = Router()

const SORTS: SortOption[] = ['recommended', 'newest', 'price-asc', 'price-desc', 'best-seller']

export function toSummary(p: Product): ProductSummary {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    originalPrice: p.originalPrice,
    colors: p.colors,
    images: p.images,
    rating: p.rating,
    reviewCount: p.reviewCount,
    tags: p.tags,
  }
}

function sortProducts(list: Product[], sort: SortOption): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'best-seller':
      return copy.sort((a, b) => b.salesCount - a.salesCount)
    case 'recommended':
    default:
      return copy // katalogdaki vitrin sırası
  }
}

/**
 * GET /api/products
 * Filtre: ids, category, collection, campaign, q, color, size, minPrice, maxPrice, onSale
 * Sıralama: sort=recommended|newest|price-asc|price-desc|best-seller
 * Sayfalama: page (1..), limit (1..60)
 * Yanıtın meta alanında ayrıca filtre panelinin seçenekleri döner (facets).
 */
productsRouter.get('/', (req, res) => {
  const page = qNum(req, 'page') ?? 1
  const limit = qNum(req, 'limit') ?? 24
  if (page < 1 || limit < 1 || limit > 60) {
    return fail(res, 'BAD_REQUEST', 'page >= 1 ve 1 <= limit <= 60 olmalıdır.')
  }
  const sortParam = qStr(req, 'sort') ?? 'recommended'
  if (!SORTS.includes(sortParam as SortOption)) {
    return fail(res, 'BAD_REQUEST', `Geçersiz sort. Geçerli değerler: ${SORTS.join(', ')}`)
  }
  const sort = sortParam as SortOption

  let list = db.products
  const ids = qStr(req, 'ids')?.split(',')
  if (ids) list = list.filter((p) => ids.includes(p.id))
  const category = qStr(req, 'category')
  if (category) {
    if (!db.categories.some((c) => c.slug === category)) return fail(res, 'NOT_FOUND', 'Kategori bulunamadı.')
    const slugs = categoryWithDescendants(category)
    list = list.filter((p) => slugs.has(p.categorySlug))
  }
  const collection = qStr(req, 'collection')
  if (collection) list = list.filter((p) => p.collectionSlug === collection)
  const campaign = qStr(req, 'campaign')
  if (campaign) list = list.filter((p) => p.campaignSlugs.includes(campaign))
  const q = qStr(req, 'q')
  if (q) {
    const terms = normalize(q).split(/\s+/)
    list = list.filter((p) => {
      const hay = normalize(`${p.name} ${p.categorySlug} ${p.tags.join(' ')}`)
      return terms.every((t) => hay.includes(t))
    })
  }
  const onSale = qStr(req, 'onSale')
  if (onSale === 'true') list = list.filter((p) => p.originalPrice !== null)

  // Facet'ler renk/beden/fiyat filtresinden ÖNCE hesaplanır ki seçenekler kaybolmasın
  const facets: ProductFacets = {
    colors: [...new Map(list.flatMap((p) => p.colors).map((c) => [c.code, c])).values()],
    sizes: [...new Set(list.flatMap((p) => p.sizes))],
    priceMin: list.length ? Math.floor(Math.min(...list.map((p) => p.price))) : 0,
    priceMax: list.length ? Math.ceil(Math.max(...list.map((p) => p.price))) : 0,
  }

  const colors = qStr(req, 'color')?.split(',')
  if (colors) list = list.filter((p) => p.colors.some((c) => colors.includes(c.code)))
  const sizes = qStr(req, 'size')?.split(',')
  if (sizes) list = list.filter((p) => p.sizes.some((s) => sizes.includes(s)))
  const minPrice = qNum(req, 'minPrice')
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice)
  const maxPrice = qNum(req, 'maxPrice')
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice)

  const { items, meta } = paginate(sortProducts(list, sort), page, limit)
  const body: ApiResponse<ProductSummary[]> & { meta: ProductListMeta } = {
    data: items.map(toSummary),
    meta: { ...meta, facets },
  }
  res.json(body)
})

/** GET /api/products/:slug — ürün detayı */
productsRouter.get('/:slug', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) return fail(res, 'NOT_FOUND', 'Ürün bulunamadı.')
  ok(res, product)
})

/** GET /api/products/:slug/similar — aynı kategori ve cinsiyetten benzer ürünler */
productsRouter.get('/:slug/similar', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) return fail(res, 'NOT_FOUND', 'Ürün bulunamadı.')
  const limit = Math.min(qNum(req, 'limit') ?? 12, 24)
  // Önce aynı kategori, yer kalırsa aynı cinsiyetten diğer ürünler
  const others = db.products.filter((p) => p.id !== product.id)
  const similar = [
    ...others.filter((p) => p.categorySlug === product.categorySlug),
    ...others.filter((p) => p.categorySlug !== product.categorySlug && p.gender === product.gender),
  ]
    .slice(0, limit)
    .map(toSummary)
  ok(res, similar)
})
