/**
 * Express katalog API'si için önceden yapılandırılmış $fetch örneği.
 * Kullanım: const { $api } = useNuxtApp(); $api<ApiResponse<Banner[]>>('/api/banners')
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const api = $fetch.create({
    baseURL: config.public.apiBase,
    retry: 1,
    timeout: 8000,
  })
  return { provide: { api } }
})
