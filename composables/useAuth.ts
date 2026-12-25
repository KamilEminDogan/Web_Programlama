import { FirebaseError } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useAuthStore } from '~/stores/auth'
import type { AuthResult, LoginForm, ProfileInput, RegisterForm, UserProfile } from '~/types'

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/user-disabled': 'Bu hesap devre dışı bırakılmış.',
  'auth/email-already-in-use': 'Bu e-posta ile zaten bir hesap var.',
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/weak-password': 'Daha güçlü bir şifre seçin.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Bağlantı kurulamadı. İnternetinizi kontrol edin.',
  'auth/operation-not-allowed': 'Firebase Console’da e-posta/şifre girişi açık değil.',
}

function toMessage(error: unknown): string {
  const code = error instanceof FirebaseError ? error.code : ''
  return MESSAGES[code] ?? 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.'
}

/** Firebase kimlik işlemleri. Oturum değişikliğini plugins/firebase.client.ts dinler. */
export function useAuth() {
  const { $firebase } = useNuxtApp()
  const store = useAuthStore()
  const notConfigured: AuthResult = { ok: false, message: 'Firebase ayarları eksik. .env dosyasını doldurun.' }

  async function login(form: LoginForm): Promise<AuthResult> {
    if (!$firebase) return notConfigured
    try {
      const { user } = await signInWithEmailAndPassword($firebase.auth, form.email.trim(), form.password)
      store.setFirebaseUser({ uid: user.uid, email: user.email ?? '' })
      return { ok: true }
    } catch (error) {
      return { ok: false, message: toMessage(error) }
    }
  }

  async function register(form: RegisterForm): Promise<AuthResult> {
    if (!$firebase) return notConfigured
    try {
      const { user } = await createUserWithEmailAndPassword($firebase.auth, form.email.trim(), form.password)
      const profile: UserProfile = {
        uid: user.uid,
        email: form.email.trim(),
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        createdAt: new Date().toISOString(),
      }
      store.setFirebaseUser({ uid: user.uid, email: profile.email })
      store.setProfile(profile)
      try {
        await updateProfile(user, { displayName: `${profile.firstName} ${profile.lastName}` })
        await withTimeout(setDoc(doc($firebase.db, 'users', user.uid), profile))
        return { ok: true }
      } catch {
        // Hesap açıldı; yalnızca profil belgesi yazılamadı.
        return { ok: true, message: 'Hesabınız açıldı ama profiliniz kaydedilemedi.' }
      }
    } catch (error) {
      return { ok: false, message: toMessage(error) }
    }
  }

  async function resetPassword(email: string): Promise<AuthResult> {
    if (!$firebase) return notConfigured
    try {
      await sendPasswordResetEmail($firebase.auth, email.trim())
      return { ok: true }
    } catch (error) {
      // Hesabın var olup olmadığını dışarı sızdırma
      if (error instanceof FirebaseError && error.code === 'auth/user-not-found') return { ok: true }
      return { ok: false, message: toMessage(error) }
    }
  }

  /** Profil bilgilerini Firestore'a yazar; boş bırakılan isteğe bağlı alanlar belgeye eklenmez. */
  async function saveProfile(input: ProfileInput): Promise<AuthResult> {
    const user = store.sessionUser
    if (!$firebase || !user) return notConfigured
    const profile: UserProfile = {
      uid: user.uid,
      email: user.email,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      createdAt: store.profile?.createdAt ?? new Date().toISOString(),
      ...(input.phone ? { phone: input.phone.trim() } : {}),
      ...(input.birthDate ? { birthDate: input.birthDate } : {}),
      ...(input.gender ? { gender: input.gender } : {}),
    }
    try {
      await withTimeout(setDoc(doc($firebase.db, 'users', user.uid), profile))
      store.setProfile(profile)
      return { ok: true }
    } catch {
      return { ok: false, message: 'Profil kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.' }
    }
  }

  async function logout(): Promise<void> {
    if ($firebase) {
      await $firebase.flushSync()
      await signOut($firebase.auth)
    }
    await navigateTo('/')
  }

  return { login, register, resetPassword, saveProfile, logout }
}
