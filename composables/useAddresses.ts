import { collection, deleteDoc, doc, getDocs, writeBatch } from 'firebase/firestore'
import type { Address, AddressInput } from '~/types'

/** Kullanıcının adresleri: users/{uid}/addresses. Liste, sayfa ve pencere arasında paylaşılır. */
export function useAddresses() {
  const { session } = useFirestore()
  const addresses = useState<Address[]>('addresses', () => [])

  /** Varsayılan adres en üstte. */
  function sorted(list: Address[]): Address[] {
    return [...list].sort((a, b) => Number(b.isDefault) - Number(a.isDefault) || a.title.localeCompare(b.title, 'tr'))
  }

  async function load(): Promise<Address[]> {
    const { db, uid } = session()
    const snapshot = await withTimeout(getDocs(collection(db, 'users', uid, 'addresses')))
    addresses.value = sorted(snapshot.docs.map((d) => ({ ...(d.data() as AddressInput), id: d.id })))
    return addresses.value
  }

  /** id verilirse günceller, verilmezse ekler. Aynı anda tek varsayılan adres kalır. */
  async function save(input: AddressInput, id?: string): Promise<Address> {
    const { db, uid } = session()
    const ref = id ? doc(db, 'users', uid, 'addresses', id) : doc(collection(db, 'users', uid, 'addresses'))
    const others = addresses.value.filter((a) => a.id !== ref.id)
    const isDefault = input.isDefault || !others.some((a) => a.isDefault)
    const batch = writeBatch(db)
    batch.set(ref, { ...input, isDefault })
    if (isDefault) {
      for (const a of others.filter((o) => o.isDefault)) {
        batch.update(doc(db, 'users', uid, 'addresses', a.id), { isDefault: false })
      }
    }
    await withTimeout(batch.commit())
    const saved: Address = { ...input, isDefault, id: ref.id }
    addresses.value = sorted([...others.map((a) => (isDefault ? { ...a, isDefault: false } : a)), saved])
    return saved
  }

  async function remove(id: string): Promise<void> {
    const { db, uid } = session()
    await withTimeout(deleteDoc(doc(db, 'users', uid, 'addresses', id)))
    addresses.value = addresses.value.filter((a) => a.id !== id)
  }

  return { addresses, load, save, remove }
}
