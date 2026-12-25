import { getApps, initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, getFirestore } from 'firebase/firestore'
import { useAuthStore } from '~/stores/auth'
import type { UserProfile } from '~/types'
import type { FirebaseServices } from '~/types/firebase'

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
  const db = getFirestore(app)
  const sync = useCloudSync(db)
  const services: FirebaseServices = { app, auth: getAuth(app), db, flushSync: sync.flush }

  async function loadProfile(uid: string): Promise<void> {
    try {
      const snapshot = await getDoc(doc(services.db, 'users', uid))
      if (snapshot.exists() && authStore.sessionUser?.uid === uid) authStore.setProfile(snapshot.data() as UserProfile)
    } catch (error) {
      console.warn('[firebase] Profil okunamadı.', error)
    }
  }

  onAuthStateChanged(services.auth, (fbUser) => {
    authStore.setFirebaseUser(fbUser ? { uid: fbUser.uid, email: fbUser.email ?? '' } : null)
    authStore.markReady()
    if (fbUser) {
      void loadProfile(fbUser.uid)
      onNuxtReady(() => void sync.start(fbUser.uid)) // favoriler hidrasyondan sonra değişsin
    } else {
      onNuxtReady(() => sync.stop())
    }
  })

  return { provide: { firebase: services as FirebaseServices | null } }
})
