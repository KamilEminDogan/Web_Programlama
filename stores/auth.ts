import { defineStore } from 'pinia'
import type { UserProfile } from '~/types'

interface SessionUser {
  uid: string
  email: string
}

/**
 * Kimlik durumu. Firebase işlemleri (giriş, kayıt, çıkış) useAuth composable'ında;
 * store yalnızca durumu tutar.
 */
export const useAuthStore = defineStore('auth', () => {
  const sessionUser = ref<SessionUser | null>(null)
  const profile = ref<UserProfile | null>(null)
  const ready = ref(false)

  const isLoggedIn = computed(() => sessionUser.value !== null)
  const displayName = computed(() =>
    profile.value ? `${profile.value.firstName} ${profile.value.lastName}` : (sessionUser.value?.email ?? ''),
  )

  let resolveReady: (() => void) | null = null
  const readyPromise = new Promise<void>((resolve) => {
    resolveReady = resolve
  })

  function setFirebaseUser(user: SessionUser | null): void {
    sessionUser.value = user
    if (!user) profile.value = null
  }

  function setProfile(p: UserProfile | null): void {
    profile.value = p
  }

  function markReady(): void {
    ready.value = true
    resolveReady?.()
  }

  /** Middleware'ler Firebase'in ilk oturum kontrolünü bitirmesini bekler. */
  function waitUntilReady(): Promise<void> {
    return ready.value ? Promise.resolve() : readyPromise
  }

  return { sessionUser, profile, ready, isLoggedIn, displayName, setFirebaseUser, setProfile, markReady, waitUntilReady }
})
