import { useAuthStore } from '~/stores/auth'
import type { FirestoreSession } from '~/types/firebase'

/** Giriş gerektiren Firestore işlemleri için oturum. Firebase kurulu değilse veya giriş yoksa hata fırlatır. */
export function useFirestore() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()

  function session(): FirestoreSession {
    if (!$firebase) throw new Error('Firebase ayarları eksik.')
    if (!auth.sessionUser) throw new Error('Giriş yapılmamış.')
    return { db: $firebase.db, uid: auth.sessionUser.uid }
  }

  return { db: $firebase?.db ?? null, session }
}
