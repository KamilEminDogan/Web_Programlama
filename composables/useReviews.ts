import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import { useAuthStore } from '~/stores/auth'
import type { Review, ReviewInput } from '~/types'

/** Ürün yorumları: reviews/{uid}_{productId}. Kullanıcı bir ürüne tek yorum yazar, tekrar yazınca güncellenir. */
export function useReviews() {
  const { db, session } = useFirestore()
  const auth = useAuthStore()

  function newestFirst(list: Review[]): Review[] {
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  /** Yorumlar herkese açıktır; giriş gerekmez. */
  async function listByProduct(productId: string): Promise<Review[]> {
    if (!db) return []
    const snapshot = await withTimeout(getDocs(query(collection(db, 'reviews'), where('productId', '==', productId))))
    return newestFirst(snapshot.docs.map((d) => d.data() as Review))
  }

  async function listMine(): Promise<Review[]> {
    const { db: store, uid } = session()
    const snapshot = await withTimeout(getDocs(query(collection(store, 'reviews'), where('uid', '==', uid))))
    return newestFirst(snapshot.docs.map((d) => d.data() as Review))
  }

  async function save(input: ReviewInput): Promise<Review> {
    const { db: store, uid } = session()
    const p = auth.profile
    const review: Review = {
      ...input,
      comment: input.comment.trim(),
      id: `${uid}_${input.productId}`,
      uid,
      // Gizlilik: soyadın yalnızca baş harfi gösterilir, e-posta hiç yazılmaz
      authorName: p ? `${p.firstName} ${p.lastName.charAt(0)}.` : 'Lodos müşterisi',
      createdAt: new Date().toISOString(),
    }
    await withTimeout(setDoc(doc(store, 'reviews', review.id), review))
    return review
  }

  async function remove(id: string): Promise<void> {
    await withTimeout(deleteDoc(doc(session().db, 'reviews', id)))
  }

  return { listByProduct, listMine, save, remove }
}
