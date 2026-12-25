import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import type { AddToCartInput, CartItem } from '~/types'

/**
 * Sepet iş mantığı: varyant/stok kontrolü, sepete ekleme, bildirim ve mini sepeti açma.
 * Store yalnızca durumu tutar; kurallar burada.
 * Firestore eşlemesi useCloudSync'te.
 */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  function addToCart({ product, color, size, quantity = 1 }: AddToCartInput): boolean {
    if (!size) {
      toast.error('Lütfen beden seçiniz.')
      return false
    }
    const variant = product.variants.find((v) => v.color === color && v.size === size)
    if (!variant || variant.stock <= 0) {
      toast.error('Seçtiğiniz beden stokta yok.')
      return false
    }
    const inCart = cart.items.find((i) => i.sku === variant.sku)?.quantity ?? 0
    if (inCart + quantity > variant.stock) {
      toast.error(`Bu üründen en fazla ${variant.stock} adet ekleyebilirsiniz.`)
      return false
    }

    const image = product.images.find((img) => img.color === color) ?? product.images[0]
    const colorName = product.colors.find((c) => c.code === color)?.name ?? color
    const item: CartItem = {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: image?.url ?? '',
      sku: variant.sku,
      color: colorName,
      size,
      unitPrice: product.price,
      originalPrice: product.originalPrice,
      quantity,
    }
    cart.add(item)
    ui.openDrawer('mini-cart')
    return true
  }

  /** Ödemeye geçiş: girişsiz kullanıcıya önce giriş penceresi açılır, girişten sonra ödemeye devam eder. */
  async function goToCheckout(): Promise<void> {
    if (!useAuthStore().isLoggedIn) {
      ui.openModal('login', '/odeme/adres')
      return
    }
    ui.closeDrawer()
    await navigateTo('/odeme/adres')
  }

  return {
    goToCheckout,
    items: computed(() => cart.items),
    totals: computed(() => cart.totals),
    isEmpty: computed(() => cart.isEmpty),
    addToCart,
    updateQuantity: cart.updateQuantity,
    remove: (sku: string) => {
      cart.remove(sku)
      toast.info('Ürün sepetten çıkarıldı.')
    },
  }
}
