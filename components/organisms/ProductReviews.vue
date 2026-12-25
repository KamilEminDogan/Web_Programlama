<script setup lang="ts">
// Ürün yorumları: Firestore reviews koleksiyonundan tarayıcıda yüklenir; girişli kullanıcı yorum yazar.
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'
import type { Review } from '~/types'

const props = defineProps<{ productId: string; rating: number; count: number }>()

const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const { listByProduct, save } = useReviews()

const reviews = ref<Review[]>([])
const status = ref<'loading' | 'ready' | 'error'>('loading')
const writing = ref(false)
const saving = ref(false)
const form = reactive({ rating: 0, comment: '' })
const errors = reactive({ rating: '', comment: '' })

async function load(): Promise<void> {
  status.value = 'loading'
  try {
    reviews.value = await listByProduct(props.productId)
    status.value = 'ready'
  } catch {
    status.value = 'error'
  }
}
onMounted(load)

function startWriting(): void {
  if (!auth.isLoggedIn) {
    ui.openModal('login')
    return
  }
  const mine = reviews.value.find((r) => r.uid === auth.sessionUser?.uid)
  Object.assign(form, { rating: mine?.rating ?? 0, comment: mine?.comment ?? '' })
  writing.value = true
}

async function submit(): Promise<void> {
  errors.rating = form.rating ? '' : 'Bir puan seçin.'
  errors.comment = form.comment.trim().length < 10 ? 'Yorumunuz en az 10 karakter olmalıdır.' : ''
  if (errors.rating || errors.comment) return
  saving.value = true
  try {
    const saved = await save({ productId: props.productId, rating: form.rating, comment: form.comment })
    reviews.value = [saved, ...reviews.value.filter((r) => r.id !== saved.id)]
    writing.value = false
    toast.success('Yorumunuz yayınlandı.')
  } catch {
    toast.error('Yorum kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="reviews">
    <div class="reviews__summary">
      <h2>Değerlendirmeler</h2>
      <p class="reviews__score">{{ rating.toFixed(1) }}</p>
      <AtomRating :value="rating" :size="20" />
      <p class="reviews__count">{{ count }} puan (örnek veri)</p>
      <AtomButton v-if="!writing" variant="secondary" @click="startWriting">Yorum Yaz</AtomButton>
    </div>

    <div class="reviews__main">
      <form v-if="writing" class="panel reviews__form" novalidate @submit.prevent="submit">
        <MoleculeFormField label="Puanınız" :error="errors.rating"><MoleculeRatingInput v-model="form.rating" /></MoleculeFormField>
        <MoleculeFormField v-slot="{ id, invalid }" label="Yorumunuz" :error="errors.comment">
          <AtomTextarea :id="id" v-model="form.comment" :invalid="invalid" />
        </MoleculeFormField>
        <div class="reviews__actions">
          <AtomButton type="submit" :loading="saving">Yorumu Yayınla</AtomButton>
          <AtomButton variant="ghost" @click="writing = false">Vazgeç</AtomButton>
        </div>
      </form>

      <AtomSkeleton v-if="status === 'loading'" height="96px" />
      <MoleculeEmptyState v-else-if="status === 'error'" icon="info" title="Yorumlar yüklenemedi">
        <AtomButton variant="secondary" @click="load">Tekrar Dene</AtomButton>
      </MoleculeEmptyState>
      <MoleculeEmptyState v-else-if="!reviews.length && !writing" icon="star" title="Henüz yorum yok" text="Bu ürün için ilk yorumu siz yazın." />
      <ul v-else class="reviews__list">
        <li v-for="r in reviews" :key="r.id">
          <AtomRating :value="r.rating" :size="16" />
          <p class="text-normal">{{ r.comment }}</p>
          <small>{{ r.authorName }}, {{ formatDate(r.createdAt) }}</small>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.reviews {
  display: grid;
  gap: var(--space-6);
}
.reviews h2,
.reviews p {
  margin: 0;
}
.reviews__summary {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: var(--space-2);
}
.reviews__score {
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 400;
  line-height: 1;
}
.reviews__count,
.reviews small {
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}
.reviews__form {
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}
.reviews__actions {
  display: flex;
  gap: var(--space-2);
}
.reviews__list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}
.reviews__list li {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);
  overflow-wrap: anywhere;
}
</style>
