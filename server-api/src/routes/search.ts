import { Router } from 'express'
import type { SearchSuggestion } from '../../../types/index'
import { db } from '../lib/db'
import { fail, normalize, ok, qStr } from '../lib/http'

export const searchRouter = Router()

const POPULAR = ['mont', 'elbise', 'jean', 'sweatshirt', 'tişört', 'kaban', 'eşofman']

/** GET /api/search/suggestions?q=mon — arama kutusu otomatik tamamlama */
searchRouter.get('/suggestions', (req, res) => {
  const q = qStr(req, 'q')
  if (!q) {
    const popular: SearchSuggestion[] = POPULAR.map((p) => ({ type: 'query', label: p, link: `/arama?q=${encodeURIComponent(p)}` }))
    return ok(res, popular)
  }
  if (q.length > 100) return fail(res, 'BAD_REQUEST', 'Arama terimi çok uzun.')
  const nq = normalize(q)

  const categories: SearchSuggestion[] = db.categories
    .filter((c) => normalize(c.name).includes(nq) || c.slug.includes(nq))
    .slice(0, 4)
    .map((c) => ({ type: 'category', label: c.parentSlug ? `${c.name} (${c.parentSlug})` : c.name, link: `/kategori/${c.slug}` }))

  const products: SearchSuggestion[] = db.products
    .filter((p) => normalize(p.name).includes(nq))
    .slice(0, 6)
    .map((p) => ({ type: 'product', label: p.name, link: `/urun/${p.slug}` }))

  ok(res, [...categories, ...products])
})
