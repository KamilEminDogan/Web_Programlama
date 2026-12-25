/** Açık oturumun Firebase'den gelen temel bilgisi. */
export interface SessionUser {
  uid: string
  email: string
}

/** Firestore: users/{uid} */
export interface UserProfile {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  birthDate?: string
  gender?: 'kadin' | 'erkek' | 'belirtmek-istemiyorum'
  createdAt: string
}

/** Firestore: users/{uid}/addresses/{id} */
export interface Address {
  id: string
  title: string // "Ev", "İş"
  firstName: string
  lastName: string
  phone: string
  city: string
  district: string
  neighborhood: string
  line: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id'>

/** Firestore: reviews/{id} */
export interface Review {
  id: string
  productId: string
  uid: string
  authorName: string
  rating: number
  comment: string
  createdAt: string
}

export type ReviewInput = Pick<Review, 'productId' | 'rating' | 'comment'>

export type ProfileInput = Pick<UserProfile, 'firstName' | 'lastName' | 'phone' | 'birthDate' | 'gender'>

/** useAuth işlemlerinin sonucu. ok=true iken message varsa uyarıdır. */
export interface AuthResult {
  ok: boolean
  message?: string
}

export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm extends LoginForm {
  firstName: string
  lastName: string
  acceptTerms: boolean
}
