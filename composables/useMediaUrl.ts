/**
 * API'den gelen "/images/..." yollarını tam adrese çevirir.
 * Görseller Express tarafından sunulur (server-api/public/images veya SVG yer tutucu).
 */
export function useMediaUrl(): (path: string | undefined) => string {
  const base = useRuntimeConfig().public.apiBase
  return (path) => {
    if (!path) return ''
    if (/^https?:\/\//.test(path)) return path
    return `${base}${path.startsWith('/') ? '' : '/'}${path}`
  }
}
