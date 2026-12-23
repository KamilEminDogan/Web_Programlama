import { type FirebaseApp, getApps, initializeApp } from 'firebase/app'
import { type Auth, getAuth, onAuthStateChanged } from 'firebase/auth'
import { type Firestore, getFirestore } from 'firebase/firestore'
import { useAuthStore } from '~/stores/auth'

export interface FirebaseServices {
  app: FirebaseApp
  auth: Auth
  db: Firestore
}

/**
 * Yalnızca tarayıcıda çalışır (.client.ts). Yapılandırma .env -> runtimeConfig'ten okunur.
 * .env doldurulmamışsa Firebase başlatılmaz; uygulama misafir modunda çalışmaya devam eder.
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public.firebase
  const authStore = useAuthStore()

  if (!config.apiKey || !config.projectId) {
    console.warn('[firebase] .env içinde Firebase ayarları yok; giriş/kayıt devre dışı.')
    authStore.markReady()
    return { provide: { firebase: null as FirebaseServices | null } }
  }

  const app = getApps()[0] ?? initializeApp(config)
  const services: FirebaseServices = { app, auth: getAuth(app), db: getFirestore(app) }

  onAuthStateChanged(services.auth, (fbUser) => {
    authStore.setFirebaseUser(fbUser ? { uid: fbUser.uid, email: fbUser.email ?? '' } : null)
    authStore.markReady()
  })

  return { provide: { firebase: services as FirebaseServices | null } }
})
