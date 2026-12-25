import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { CreateOrderInput, Order } from '~/types'

/** Siparişler: orders/{id}. Kurallar gereği sipariş oluşturulduktan sonra değiştirilemez. */
export function useOrders() {
  const { session } = useFirestore()

  async function create(input: CreateOrderInput): Promise<Order> {
    const { db, uid } = session()
    const order: Order = {
      ...input,
      items: input.items.map((i) => ({ ...i })),
      totals: { ...input.totals },
      address: { ...input.address },
      id: createOrderId(),
      uid,
      status: 'hazirlaniyor',
      createdAt: new Date().toISOString(),
    }
    await withTimeout(setDoc(doc(db, 'orders', order.id), order), 12000)
    return order
  }

  /** En yeni sipariş en üstte. Sıralama tarayıcıda yapılır: ek Firestore dizini gerekmez. */
  async function list(): Promise<Order[]> {
    const { db, uid } = session()
    const snapshot = await withTimeout(getDocs(query(collection(db, 'orders'), where('uid', '==', uid))))
    return snapshot.docs.map((d) => d.data() as Order).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  /** Sipariş yoksa veya başkasına aitse null döner. */
  async function get(id: string): Promise<Order | null> {
    const { db } = session()
    try {
      const snapshot = await withTimeout(getDoc(doc(db, 'orders', id)))
      return snapshot.exists() ? (snapshot.data() as Order) : null
    } catch (error) {
      // Olmayan belgede kural "sahibi mi?" sorusuna cevap veremez, Firestore izin hatası döner
      if (error instanceof Error && 'code' in error && error.code === 'permission-denied') return null
      throw error
    }
  }

  return { create, list, get }
}
