<script setup lang="ts">
// Ürün detay bilgi alanı — hedef sitenin düzeni:
//   ♡ paylaş · ÜRÜN ADI · fiyat · SEÇİLEN RENK: BEJ + kare renkler · [SEPETE EKLE]
//   açıklama · ürün kodu · ÖLÇÜLER / MAĞAZADA ARA / ÜRÜN BİLGİLERİ / DEĞERLENDİRMELER / ÖDEME / TESLİMAT
// SEPETE EKLE'nin yerinde beden kutusu açılır; bedene basınca ürün sepete eklenir, düğme yazısı kayarak değişir.
// Bilgi bağlantıları sağdan açılan panelde gösterilir.
import { FREE_SHIPPING_LIMIT } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'
import type { Product, ProductInfoKey } from '~/types'

const props = defineProps<{ product: Product }>()
const color = defineModel<string>('color', { required: true })

const { addToCart } = useCart()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()

const colorName = computed(() => props.product.colors.find((c) => c.code === color.value)?.name ?? '')
const sizeRows = computed(() =>
  props.product.sizes.map((s) => {
    const v = props.product.variants.find((x) => x.color === color.value && x.size === s)
    return { size: s, stock: v?.stock ?? 0 }
  }),
)
const allSoldOut = computed(() => sizeRows.value.every((r) => r.stock <= 0))
const isFav = computed(() => favorites.has(props.product.id))

const sizesOpen = ref(false)
const added = ref(false)
const buyBox = ref<HTMLElement | null>(null)
let addedTimer: ReturnType<typeof setTimeout> | undefined

function pickSize(size: string): void {
  addToCart({ product: props.product, color: color.value, size })
  sizesOpen.value = false
  added.value = true
  clearTimeout(addedTimer)
  addedTimer = setTimeout(() => (added.value = false), 2000)
}
/** Kutunun dışına tıklanınca veya Esc ile kapanır. */
function onDocClick(e: MouseEvent): void {
  if (e.target instanceof Node && !buyBox.value?.contains(e.target)) sizesOpen.value = false
}
function onDocKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') sizesOpen.value = false
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onDocKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onDocKey)
  clearTimeout(addedTimer)
})
function toggleFav(): void {
  const isNew = favorites.toggle(props.product.id)
  toast.success(isNew ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.')
}
async function share(): Promise<void> {
  const url = window.location.href
  try {
    if (navigator.share) await navigator.share({ title: props.product.name, url })
    else {
      await navigator.clipboard.writeText(url)
      toast.info('Ürün bağlantısı kopyalandı.')
    }
  } catch {
    /* kullanıcı paylaşımı iptal etti */
  }
}

const info = ref<ProductInfoKey>('bilgi')
const INFO_TITLES: Record<ProductInfoKey, string> = {
  bilgi: 'Ürün Bilgileri',
  degerlendirme: 'Ürün Değerlendirmeleri',
  odeme: 'Ödeme Bilgileri',
  teslimat: 'Teslimat, İade ve Değişim',
}
function openInfo(key: ProductInfoKey): void {
  info.value = key
  ui.openDrawer('product-info')
}
</script>

<template>
  <section class="pp" aria-label="Ürün bilgileri">
    <div class="pp__icons">
      <MoleculeFavoriteToggle :active="isFav" @toggle="toggleFav" />
      <AtomIconButton label="Paylaş" @click="share">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" />
          <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
        </svg>
      </AtomIconButton>
    </div>

    <h1 class="pp__name">{{ product.name }}</h1>
    <div class="pp__price">
      <AtomPrice v-if="product.originalPrice" :value="product.originalPrice" variant="old" size="sm" />
      <AtomPrice :value="product.price" :variant="product.originalPrice ? 'sale' : 'current'" size="md" />
    </div>

    <div class="pp__colors">
      <p class="pp__label">Seçilen renk: <strong>{{ colorName }}</strong></p>
      <div class="pp__swatches" role="group" aria-label="Renk seçimi">
        <AtomColorSwatch
          v-for="c in product.colors"
          :key="c.code"
          :hex="c.hex"
          :name="c.name"
          shape="square"
          :selected="c.code === color"
          @select="color = c.code"
        />
      </div>
    </div>

    <div ref="buyBox" class="pp__buy">
      <span class="pp__mini" aria-hidden="true">{{ product.name }}<strong>{{ formatPrice(product.price) }}</strong></span>
      <button type="button" class="pp__add" :class="{ 'pp__add--done': added }" :disabled="allSoldOut" :aria-expanded="sizesOpen" @click="sizesOpen = true">
        <span>{{ allSoldOut ? 'Tükendi' : 'Sepete Ekle' }}</span>
        <span :aria-hidden="!added">Sepete Eklendi</span>
      </button>
      <Transition name="sizes">
        <div v-if="sizesOpen" class="pp__sizes" role="group" aria-label="Beden seçimi">
          <strong class="pp__sizes-title">Beden</strong>
          <button v-for="r in sizeRows" :key="r.size" type="button" class="pp__size" :disabled="r.stock <= 0" @click="pickSize(r.size)">
            {{ r.size }}
            <small v-if="r.stock <= 0">Stokta yok</small>
            <small v-else-if="r.stock <= 3">Son {{ r.stock }} ürün</small>
          </button>
        </div>
      </Transition>
    </div>

    <div class="pp__desc">
      <p class="pp__text text-normal">{{ product.description }}</p>
      <p>{{ product.name }}</p>
      <p>{{ colorName }} / Ürün kodu: {{ product.id.toUpperCase() }}</p>
    </div>

    <ul class="pp__links">
      <li><button type="button" @click="ui.openModal('size-guide')">Ölçüler</button></li>
      <li><NuxtLink to="/magazalar">Mağazada ara</NuxtLink></li>
      <li><button type="button" @click="openInfo('bilgi')">Ürün bilgileri</button></li>
      <li><button type="button" @click="openInfo('degerlendirme')">Ürün değerlendirmeleri ({{ product.reviewCount }})</button></li>
      <li><button type="button" @click="openInfo('odeme')">Ödeme bilgileri</button></li>
      <li><button type="button" @click="openInfo('teslimat')">Teslimat iade ve değişim</button></li>
    </ul>

    <!-- Bilgi paneli -->
    <MoleculeDrawer :open="ui.activeDrawer === 'product-info'" side="right" width="480px" :title="INFO_TITLES[info]" @close="ui.closeDrawer()">
      <div class="pp__info">
        <template v-if="info === 'bilgi'">
          <p>{{ product.description }}</p>
          <ul>
            <li v-if="product.fit">Kalıp: {{ product.fit }}</li>
            <li v-if="product.material">Materyal: {{ product.material }}</li>
            <li>Ürün kodu: {{ product.id.toUpperCase() }}</li>
          </ul>
        </template>
        <OrganismProductReviews v-else-if="info === 'degerlendirme'" :product-id="product.id" :rating="product.rating" :count="product.reviewCount" />
        <template v-else-if="info === 'odeme'">
          <p>Kredi kartı, banka kartı ve kapıda ödeme seçenekleriyle alışveriş yapabilirsiniz. Ödeme adımı bu projede simülasyondur; kart bilgisi saklanmaz.</p>
        </template>
        <template v-else>
          <p>{{ formatPrice(FREE_SHIPPING_LIMIT) }} ve üzeri alışverişlerde kargo ücretsizdir. Siparişler 2–4 iş günü içinde kargoya verilir.</p>
          <p>Ürünü teslim aldıktan sonra 30 gün içinde mağazalardan veya kargo ile iade edebilirsiniz.</p>
          <NuxtLink to="/iade-ve-degisim" class="pp__more">İade koşulları</NuxtLink>
        </template>
      </div>
    </MoleculeDrawer>
  </section>
</template>

<style scoped>
.pp {
  color: var(--color-text);
  font-size: 12px;
}
.pp__icons {
  display: flex;
  justify-content: flex-end;
  gap: 24px;
  height: 20px;
  margin-bottom: 8px;
}
.pp__icons :deep(.icon-btn) {
  width: 20px;
  height: 20px;
}
.pp__name {
  max-width: 300px;
  margin: 0;
  font-size: 16px;
  font-weight: 300;
  line-height: 19px;
}
.pp__price {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 0 36px;
  line-height: 16px;
}
.pp__price :deep(.price--current),
.pp__price :deep(.price--sale) {
  font-size: 16px;
}
.pp__label {
  margin: 0 0 10px;
  color: #908e97;
  line-height: 14px;
}
.pp__label strong {
  color: var(--color-text);
  font-weight: 500;
}
.pp__swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pp__buy {
  position: relative;
  margin: 36px 0;
}
.pp__mini {
  display: none;
}
.pp__add {
  display: block;
  width: 100%;
  height: 38px;
  overflow: hidden;
  padding: 0;
  border: 1px solid var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-size: 14px;
  font-weight: 500;
}
.pp__add:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.pp__add span {
  display: block;
  line-height: 36px;
  transition: transform 0.3s;
}
.pp__add--done span {
  transform: translateY(-36px);
}
.pp__sizes {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  overflow: hidden;
  padding: 8px 16px;
  border: 1px solid #dcdbdf;
  background: var(--color-bg);
}
.pp__sizes-title {
  display: block;
  font-size: 14px;
  font-weight: 500;
  line-height: 40px;
}
.pp__size {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  font-weight: 400;
  line-height: 48px;
}
.pp__size:hover:not(:disabled) {
  font-weight: 700;
}
.pp__size:disabled {
  color: #908e97;
  cursor: not-allowed;
}
.pp__size small {
  font-size: 12px;
  font-weight: 300;
}
.sizes-enter-active,
.sizes-leave-active {
  transition: clip-path 0.3s, opacity 0.3s;
  clip-path: inset(0);
}
.sizes-enter-from,
.sizes-leave-to {
  clip-path: inset(0 0 100%);
  opacity: 0;
}
.pp__desc p {
  margin: 0 0 12px;
  font-weight: 300;
  line-height: 14px;
}
.pp__desc .pp__text {
  margin-bottom: 16px;
  font-weight: 400;
}
.pp__links {
  margin: 36px 0 0;
  padding: 0;
  list-style: none;
}
.pp__links li {
  line-height: 41.6px;
}
.pp__links button,
.pp__links a {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 13.33px;
  font-weight: 400;
}
.pp__links button:hover,
.pp__links a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.pp__info {
  padding: var(--space-4) 0;
  font-size: var(--fs-sm);
  line-height: 1.6;
}
.pp__info ul {
  padding-left: var(--space-4);
}
.pp__more {
  text-decoration: underline;
}
/* Mobil: ad, fiyat ve düğme ekranın altına yapışır */
@media (max-width: 1023px) {
  .pp__buy {
    position: sticky;
    bottom: 0;
    z-index: 10;
    margin: 24px -16px;
    padding: 12px 16px;
    background: var(--color-bg);
  }
  .pp__mini {
    display: grid;
    gap: 4px;
    margin-bottom: 12px;
    font-size: 10px;
  }
  .pp__mini strong {
    font-size: 16px;
    font-weight: 500;
  }
  .pp__sizes {
    top: auto;
    bottom: 0;
  }
}
</style>
