import type { Request, Response } from 'express'
import type { ApiError, ApiErrorCode, ApiMeta, ApiResponse } from '../../../types/index'

export function ok<T>(res: Response, data: T, meta?: ApiMeta): void {
  const body: ApiResponse<T> = meta ? { data, meta } : { data }
  res.json(body)
}

const STATUS: Record<ApiErrorCode, number> = {
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
}

export function fail(res: Response, code: ApiErrorCode, message: string): void {
  const body: ApiError = { error: { code, message } }
  res.status(STATUS[code]).json(body)
}

/** req.query içinden tek bir string değer okur (dizi gelirse ilkini alır). */
export function qStr(req: Request, key: string): string | undefined {
  const v: unknown = req.query[key]
  if (typeof v === 'string' && v.trim() !== '') return v.trim()
  if (Array.isArray(v) && typeof v[0] === 'string') return v[0]
  return undefined
}

export function qNum(req: Request, key: string): number | undefined {
  const s = qStr(req, key)
  if (s === undefined) return undefined
  const n = Number(s)
  return Number.isFinite(n) ? n : undefined
}

export function paginate<T>(items: T[], page: number, limit: number): { items: T[]; meta: ApiMeta } {
  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  return { items: items.slice(start, start + limit), meta: { page, limit, total, totalPages } }
}

/** Türkçe karakterleri sadeleştirerek arama için normalize eder. */
export function normalize(s: string): string {
  return s
    .toLocaleLowerCase('tr-TR')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
}
