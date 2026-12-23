import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Banner, Campaign, Category, Collection, Product, Store } from '../../../types/index'

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'data')

function load<T>(name: string): T {
  const raw = readFileSync(join(DATA_DIR, `${name}.json`), 'utf8')
  return JSON.parse(raw) as T
}

/** Yerel JSON dosyaları sunucu açılışında belleğe alınır (salt okunur katalog). */
export const db = {
  products: load<Product[]>('products'),
  categories: load<Category[]>('categories'),
  collections: load<Collection[]>('collections'),
  campaigns: load<Campaign[]>('campaigns'),
  banners: load<Banner[]>('banners'),
  stores: load<Store[]>('stores'),
}

/** Bir kategorinin kendisi + tüm alt kategorilerinin slug'ları. */
export function categoryWithDescendants(slug: string): Set<string> {
  const result = new Set<string>([slug])
  let added = true
  while (added) {
    added = false
    for (const c of db.categories) {
      if (c.parentSlug && result.has(c.parentSlug) && !result.has(c.slug)) {
        result.add(c.slug)
        added = true
      }
    }
  }
  return result
}
