/** ofetch/Nuxt hatasından HTTP durum kodunu okur. Sunucuya hiç ulaşılamadıysa undefined döner. */
function statusOf(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('statusCode' in error)) return undefined
  return typeof error.statusCode === 'number' ? error.statusCode : undefined
}

/**
 * Detay sayfaları için: kayıt gerçekten yoksa 404, API'ye ulaşılamadıysa 503 hatası üretir.
 * Böylece API kapalıyken kullanıcıya yanlışlıkla "bulunamadı" denmez.
 */
export function toPageError(error: unknown, notFoundMessage: string) {
  const missing = !error || statusOf(error) === 404
  return createError({
    statusCode: missing ? 404 : 503,
    statusMessage: missing ? notFoundMessage : 'Servise ulaşılamıyor',
    fatal: true,
  })
}
