<script setup lang="ts">
// Ürün detay bilgi alanı — hedef sitedeki düzen:
//   ♡ paylaş · ÜRÜN ADI · fiyat · SEÇİLEN RENK: BEJ + kare renkler · [SEPETE EKLE]
//   açıklama · ürün kodu · ÖLÇÜLER / MAĞAZADA ARA / ÜRÜN BİLGİLERİ / DEĞERLENDİRMELER / ÖDEME / TESLİMAT
// Beden sayfada seçilmez: SEPETE EKLE beden seçim panelini açar, bedene tıklayınca sepete eklenir.
// Bilgi bağlantıları sağdan açılan panelde gösterilir.
import { FREE_SHIPPING_LIMIT } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useUiStore } from '~/stores/ui'
import type { Product } from '~/types'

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

function openSizeSelect(): void {
  ui.openDrawer('size-select')
}
function pickSize(size: string): void {
  addToCart({ product: props.product, color: color.value, size })
}
function toggleFav(): void {
  const added = favorites.toggle(props.product.id)
  toast.success(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.')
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

type InfoKey = 'bilgi' | 'degerlendirme' | 'odeme' | 'teslimat'
const info = ref<InfoKey>('bilgi')
const INFO_TITLES: Record<InfoKey, string> = {
  bilgi: 'Ürün Bilgileri',
  degerlendirme: 'Ürün Değerlendirmeleri',
  odeme: 'Ödeme Bilgileri',
  teslimat: 'Teslimat, İade ve Değişim',
}
function openInfo(key: InfoKey): void {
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

    <AtomButton block :disabled="allSoldOut" @click="openSizeSelect">
      {{ allSoldOut ? 'Tükendi' : 'Sepete Ekle' }}
    </AtomButton>

    <div class="pp__desc">
      <p class="pp__text">{{ product.description }}</p>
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

    <!-- Beden seçim paneli -->
    <MoleculeDrawer :open="ui.activeDrawer === 'size-select'" side="right" title="Beden seçiniz" @close="ui.closeDrawer()">
      <ul class="pp__sizes">
        <li v-for="r in sizeRows" :key="r.size">
          <button type="button" class="pp__size" :disabled="r.stock <= 0" @click="pickSize(r.size)">
            <span>{{ r.size }}</span>
            <small v-if="r.stock <= 0">Tükendi</small>
            <small v-else-if="r.stock <= 3" class="pp__low">Son {{ r.stock }} ürün</small>
          </button>
        </li>
      </ul>
      <template #footer>
        <button type="button" class="pp__guide" @click="ui.openModal('size-guide')">Beden tablosu</button>
      </template>
    </MoleculeDrawer>

    <!-- Bilgi paneli -->
    <MoleculeDrawer :open="ui.activeDrawer === 'product-info'" side="right" :title="INFO_TITLES[info]" @close="ui.closeDrawer()">
      <div class="pp__info">
        <template v-if="info === 'bilgi'">
          <p>{{ product.description }}</p>
          <ul>
            <li v-if="product.fit">Kalıp: {{ product.fit }}</li>
            <li v-if="product.material">Materyal: {{ product.material }}</li>
            <li>Ürün kodu: {{ product.id.toUpperCase() }}</li>
          </ul>
        </template>
        <OrganismProductReviews v-else-if="info === 'degerlendirme'" :rating="product.rating" :count="product.reviewCount" />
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
  display: grid;
  gap: var(--space-4);
  align-content: start;
  text-transform: uppercase;
}
.pp__icons {
  display: flex;
  justify-content: flex-end;
  margin-bottom: calc(var(--space-4) * -1);
}
.pp__name {
  margin: 0;
  max-width: 280px;
  font-size: var(--fs-lg);
  font-weight: var(--fw-light);
  line-height: 1.25;
}
.pp__price {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  margin-top: calc(var(--space-3) * -1);
}
.pp__label {
  margin: 0 0 var(--space-2);
  font-size: var(--fs-xs);
}
.pp__label strong {
  font-weight: var(--fw-medium);
}
.pp__swatches {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.pp__desc {
  font-size: var(--fs-xs);
  line-height: 1.5;
}
.pp__desc p {
  margin: 0 0 var(--space-2);
}
.pp__text {
  text-transform: none;
}
.pp__links {
  list-style: none;
  margin: var(--space-4) 0 0;
  padding: 0;
  display: grid;
  gap: var(--space-4);
}
.pp__links button,
.pp__links a,
.pp__guide {
  border: 0;
  background: none;
  padding: 0;
  color: inherit;
  font-size: var(--fs-sm);
  font-weight: var(--fw-light);
  text-transform: uppercase;
}
.pp__links button:hover,
.pp__links a:hover {
  text-decoration: underline;
}
.pp__sizes {
  list-style: none;
  margin: 0;
  padding: 0;
  text-transform: uppercase;
}
.pp__size {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: var(--space-4) 0;
  border: 0;
  border-bottom: 1px solid var(--color-border);
  background: none;
  color: inherit;
  font-size: var(--fs-md);
  font-weight: var(--fw-light);
}
.pp__size:hover:not(:disabled) {
  font-weight: var(--fw-regular);
}
.pp__size:disabled {
  color: var(--color-text-muted);
  text-decoration: line-through;
  cursor: not-allowed;
}
.pp__size small {
  font-size: var(--fs-xs);
  text-decoration: none;
}
.pp__low {
  color: var(--color-warning);
}
.pp__guide {
  text-decoration: underline;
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
@media (min-width: 1024px) {
  .pp {
    max-width: 320px;
  }
}
</style>
