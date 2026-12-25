<script setup lang="ts">
// Bülten formu (simülasyon): e-posta doğrulanır, hiçbir yere gönderilmez ve bu kullanıcıya söylenir.
const audiences = ['Kadın', 'Erkek', 'Çocuk']
const audience = ref('Kadın')
const email = ref('')
const consent = ref(false)
const error = ref('')
const done = ref(false)

function submit(): void {
  error.value = validateEmail(email.value) || (consent.value ? '' : 'Devam etmek için onay kutusunu işaretleyin.')
  done.value = !error.value
}
</script>

<template>
  <section class="news" aria-label="Bülten">
    <h2 class="news__title">Yenilikleri kaçırmayın</h2>
    <p>Yeni ürünlerden haberdar olmak için bültene abone olun</p>
    <p v-if="done" role="status">Teşekkürler. Bu bir öğrenci projesi olduğu için e-posta kaydedilmedi.</p>
    <form v-else class="news__form" novalidate @submit.prevent="submit">
      <strong>Kimin için alışveriş yapıyorsunuz?</strong>
      <div class="news__audiences">
        <button
          v-for="a in audiences"
          :key="a"
          type="button"
          class="news__audience"
          :class="{ 'news__audience--active': a === audience }"
          :aria-pressed="a === audience"
          @click="audience = a"
        >
          {{ a }}
        </button>
      </div>
      <input v-model="email" type="email" class="news__input" placeholder="E-posta adresiniz" aria-label="E-posta adresiniz" autocomplete="email" />
      <AtomCheckbox v-model="consent"><span class="text-normal">Yeni ürün ve kampanya e-postaları almayı kabul ediyorum.</span></AtomCheckbox>
      <p v-if="error" class="news__error" role="alert">{{ error }}</p>
      <AtomButton type="submit" block>Abone Ol</AtomButton>
    </form>
  </section>
</template>

<style scoped>
.news {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  padding: var(--space-12) var(--space-4);
  font-size: var(--fs-sm);
  text-align: center;
}
.news p {
  margin: 0;
}
.news__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.news__form {
  display: grid;
  gap: var(--space-4);
  width: 100%;
  max-width: 311px;
  margin-top: var(--space-4);
}
.news__audiences {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
}
.news__audience {
  height: 34px;
  padding: 0;
  border: 1px solid #c9cacc;
  background: var(--color-bg);
  color: inherit;
}
.news__audience--active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);
}
.news__input {
  width: 100%;
  height: 36px;
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--color-text-muted);
  border-radius: 0;
  background: none;
  color: inherit;
  font: inherit;
}
.news__form :deep(.checkbox) {
  font-size: var(--fs-xs);
  text-align: left;
}
.news__error {
  color: var(--color-sale);
}
</style>
