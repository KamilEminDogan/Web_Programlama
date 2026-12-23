import { Router } from 'express'
import type { BannerPlacement, CategoryNode, MenuItem } from '../../../types/index'
import { db } from '../lib/db'
import { fail, ok, qStr } from '../lib/http'
import { toSummary } from './products'

export const catalogRouter = Router()

function buildTree(parent: string | null): CategoryNode[] {
  return db.categories
    .filter((c) => c.parentSlug === parent)
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ ...c, children: buildTree(c.slug) }))
}

function pathOf(slug: string): string[] {
  const path: string[] = []
  let current = db.categories.find((c) => c.slug === slug)
  while (current) {
    path.unshift(current.slug)
    const parent = current.parentSlug
    current = parent ? db.categories.find((c) => c.slug === parent) : undefined
  }
  return path
}

/** GET /api/categories — kategori ağacı */
catalogRouter.get('/categories', (_req, res) => ok(res, buildTree(null)))

/** GET /api/categories/:slug — tek kategori + breadcrumb yolu + alt kategoriler */
catalogRouter.get('/categories/:slug', (req, res) => {
  const category = db.categories.find((c) => c.slug === req.params.slug)
  if (!category) return fail(res, 'NOT_FOUND', 'Kategori bulunamadı.')
  const path = pathOf(category.slug)
    .map((s) => db.categories.find((c) => c.slug === s))
    .filter((c) => c !== undefined)
  ok(res, { ...category, children: buildTree(category.slug), path })
})

/** GET /api/menu — header mega menüsü */
catalogRouter.get('/menu', (_req, res) => {
  const toMenu = (nodes: CategoryNode[], prefix: string): MenuItem[] =>
    nodes.map((n) => ({
      label: n.name,
      link: `${prefix}/${n.slug}`,
      children: n.children.length ? toMenu(n.children, `${prefix}/${n.slug}`) : undefined,
    }))
  const menu: MenuItem[] = [
    ...toMenu(buildTree(null), '/kategori'),
    { label: 'İndirim', link: '/indirim', highlight: true },
  ]
  ok(res, menu)
})

/** GET /api/collections — koleksiyonlar ("marka" karşılığı) */
catalogRouter.get('/collections', (_req, res) => ok(res, db.collections))

/** GET /api/collections/:slug */
catalogRouter.get('/collections/:slug', (req, res) => {
  const collection = db.collections.find((c) => c.slug === req.params.slug)
  if (!collection) return fail(res, 'NOT_FOUND', 'Koleksiyon bulunamadı.')
  ok(res, collection)
})

/** GET /api/campaigns */
catalogRouter.get('/campaigns', (_req, res) => ok(res, db.campaigns))

/** GET /api/campaigns/:slug */
catalogRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = db.campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) return fail(res, 'NOT_FOUND', 'Kampanya bulunamadı.')
  ok(res, campaign)
})

const PLACEMENTS: BannerPlacement[] = ['home-hero', 'home-grid', 'home-drop', 'category-top']

/** GET /api/banners?placement=home-hero */
catalogRouter.get('/banners', (req, res) => {
  const placement = qStr(req, 'placement')
  if (placement && !PLACEMENTS.includes(placement as BannerPlacement)) {
    return fail(res, 'BAD_REQUEST', `Geçersiz placement. Geçerli değerler: ${PLACEMENTS.join(', ')}`)
  }
  const list = placement ? db.banners.filter((b) => b.placement === placement) : db.banners
  ok(res, [...list].sort((a, b) => a.order - b.order))
})

/** GET /api/stores?city=İstanbul */
catalogRouter.get('/stores', (req, res) => {
  const city = qStr(req, 'city')
  const list = city ? db.stores.filter((s) => s.city.toLocaleLowerCase('tr-TR') === city.toLocaleLowerCase('tr-TR')) : db.stores
  ok(res, list)
})

/** GET /api/recommendations — ana sayfa "İlginizi çekebilecek ürünler" */
catalogRouter.get('/recommendations', (_req, res) => {
  const list = [...db.products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 16).map(toSummary)
  ok(res, list)
})
