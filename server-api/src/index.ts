import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { db } from './lib/db'
import { fail, ok } from './lib/http'
import { placeholderSvg } from './lib/placeholder'
import { catalogRouter } from './routes/catalog'
import { productsRouter } from './routes/products'
import { searchRouter } from './routes/search'

const PORT = Number(process.env.API_PORT ?? 3001)
const CORS_ORIGIN = process.env.API_CORS_ORIGIN ?? 'http://localhost:3000'
const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')

const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: CORS_ORIGIN.split(',') }))
app.use(express.json())

// Görseller: önce server-api/public/images altındaki gerçek dosya, yoksa SVG yer tutucu
app.use('/images', express.static(join(PUBLIC_DIR, 'images'), { maxAge: '1d' }))
app.get('/images/:folder/:file', (req, res) => {
  const { folder, file } = req.params
  if (!/^[a-z0-9-]+$/.test(folder) || !/^[a-z0-9-]+\.svg$/.test(file)) {
    return fail(res, 'BAD_REQUEST', 'Geçersiz görsel yolu.')
  }
  // Buraya yalnızca public/images altında dosya yoksa gelinir (express.static next() çağırır)
  res.type('image/svg+xml').set('Cache-Control', 'public, max-age=86400').send(placeholderSvg(folder, file))
})

app.get('/api/health', (_req, res) => ok(res, { status: 'ok', products: db.products.length }))
app.use('/api/products', productsRouter)
app.use('/api/search', searchRouter)
app.use('/api', catalogRouter)

// Tanımsız uçlar
app.use((_req, res) => fail(res, 'NOT_FOUND', 'Uç bulunamadı.'))

// Beklenmeyen hatalar (Express 5 async hataları da buraya yönlendirir)
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  fail(res, 'INTERNAL_ERROR', 'Sunucu hatası.')
})

app.listen(PORT, () => {
  console.log(`Katalog API: http://localhost:${PORT}/api  (${db.products.length} ürün)`)
})
