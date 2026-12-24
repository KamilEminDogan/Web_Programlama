import { doc, type Firestore, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import type { CartItem } from '~/types'

const OWNER_KEY = 'dfk-owner'
/** Tarayıcıda, henüz Firestore'a yazılmamış değişiklik var demektir. */
const DIRTY_KEY = 'dfk-unsaved'

/**
 * Sepet ve favorileri Firestore ile eşler (carts/{uid}, favorites/{uid}).
 * Tarayıcıdaki veri misafire aitse birleştirilir; bu hesaba aitse Firestore esas alınır,
 * ancak kaydedilememiş son değişiklik varsa tarayıcıdaki veri korunur.
 */
export function useCloudSync(db: Firestore) {
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  let activeUid: string | null = null
  let stopWatching: (() => void) | null = null
  let timer: ReturnType<typeof setTimeout> | undefined
  let version = 0

  async function save(uid: string): Promise<void> {
    const savedVersion = version
    try {
      await Promise.all([
        setDoc(doc(db, 'carts', uid), { items: cart.items.map((i) => ({ ...i })), updatedAt: serverTimestamp() }),
        setDoc(doc(db, 'favorites', uid), { productIds: [...favorites.productIds], updatedAt: serverTimestamp() }),
      ])
      // Kayıt sürerken yeni değişiklik yapıldıysa işaret kalır
      if (savedVersion === version && activeUid === uid) localStorage.removeItem(DIRTY_KEY)
    } catch (error) {
      console.warn('[sync] Sepet/favoriler kaydedilemedi.', error)
    }
  }

  async function start(uid: string): Promise<void> {
    if (activeUid === uid) return
    activeUid = uid
    try {
      const [cartDoc, favDoc] = await Promise.all([getDoc(doc(db, 'carts', uid)), getDoc(doc(db, 'favorites', uid))])
      if (activeUid !== uid) return // beklerken çıkış yapıldı
      const remoteItems = (cartDoc.data()?.items ?? []) as CartItem[]
      const remoteIds = (favDoc.data()?.productIds ?? []) as string[]
      const ownLocalData = localStorage.getItem(OWNER_KEY) === uid
      const hasUnsaved = ownLocalData && localStorage.getItem(DIRTY_KEY) !== null
      if (!ownLocalData) {
        cart.setItems(mergeCarts(remoteItems, cart.items))
        favorites.setAll([...remoteIds, ...favorites.productIds])
      } else if (!hasUnsaved) {
        cart.setItems(remoteItems)
        favorites.setAll(remoteIds)
      }
      localStorage.setItem(OWNER_KEY, uid)
      if (!ownLocalData || hasUnsaved) void save(uid)

      stopWatching = watch(
        [() => cart.items, () => favorites.productIds],
        () => {
          version++
          localStorage.setItem(DIRTY_KEY, '1')
          clearTimeout(timer)
          timer = setTimeout(() => void save(uid), 500)
        },
        { deep: true },
      )
    } catch (error) {
      // Okunamadıysa yazma da başlatılmaz: hesaptaki veri yanlışlıkla ezilmesin.
      activeUid = null
      console.warn('[sync] Sepet/favoriler okunamadı.', error)
    }
  }

  /** Bekleyen değişikliği hemen kaydeder. Oturum kapanmadan önce çağrılır; en çok 3 sn bekler. */
  async function flush(): Promise<void> {
    await nextTick() // az önceki değişikliğin izleyicisi çalışsın
    if (!activeUid || localStorage.getItem(DIRTY_KEY) === null) return
    clearTimeout(timer)
    await Promise.race([save(activeUid), new Promise<void>((resolve) => setTimeout(resolve, 3000))])
  }

  /** Çıkışta hesaba ait veriyi bu tarayıcıdan temizler; misafirin sepetine dokunmaz. */
  function stop(): void {
    activeUid = null
    clearTimeout(timer)
    stopWatching?.()
    stopWatching = null
    if (localStorage.getItem(OWNER_KEY)) {
      localStorage.removeItem(OWNER_KEY)
      localStorage.removeItem(DIRTY_KEY)
      cart.clear()
      favorites.setAll([])
    }
  }

  return { start, stop, flush }
}
