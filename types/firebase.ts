import type { FirebaseApp } from 'firebase/app'
import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

/** plugins/firebase.client.ts tarafından $firebase olarak sağlanır. */
export interface FirebaseServices {
  app: FirebaseApp
  auth: Auth
  db: Firestore
  /** Bekleyen sepet/favori değişikliğini kaydeder (çıkıştan önce). */
  flushSync: () => Promise<void>
}

/** Giriş yapmış kullanıcının Firestore oturumu (useFirestore). */
export interface FirestoreSession {
  db: Firestore
  uid: string
}
