import { useAuthStore } from '~/stores/auth'

/** Giriş gerektiren sayfalar: giriş yoksa /giris'e yönlendirir, dönüş adresini saklar. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return // bu sayfalar CSR; kontrol tarayıcıda yapılır
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (!auth.isLoggedIn) {
    return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
  }
})
