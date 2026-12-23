<script setup lang="ts">
interface FooterGroup {
  title: string
  links: Array<{ label: string; to: string }>
}

// Hedef sitenin footer grupları (metinler örnek amaçlıdır)
const groups: FooterGroup[] = [
  {
    title: 'Hakkımızda',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'Mağazalarımız', to: '/magazalar' },
      { label: 'Koleksiyonlar', to: '/koleksiyon/basic' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Sıkça Sorulan Sorular', to: '/sss' },
      { label: 'Kargo ve Teslimat', to: '/kargo-ve-teslimat' },
      { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
      { label: 'Kampanyalar', to: '/kampanyalar' },
      { label: 'İşlem Rehberi', to: '/islem-rehberi' },
    ],
  },
  {
    title: 'Bize Ulaşın',
    links: [
      { label: 'İletişim Formu', to: '/iletisim' },
      { label: 'Mağazalarımız', to: '/magazalar' },
    ],
  },
  {
    title: 'Yasal',
    links: [
      { label: 'Gizlilik ve KVKK', to: '/gizlilik-politikasi' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
    ],
  },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <div v-for="g in groups" :key="g.title" class="footer__group">
        <h3 class="footer__title">{{ g.title }}</h3>
        <ul>
          <li v-for="l in g.links" :key="l.label + l.to">
            <NuxtLink :to="l.to">{{ l.label }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
    <p class="footer__note container">Eğitim amaçlı ön yüz klonudur; ticari bir site değildir.</p>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-12);
  background: var(--color-bg-soft);
  font-size: var(--fs-sm);
}
.footer__inner {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}
.footer__title {
  font-size: var(--fs-sm);
  text-transform: uppercase;
}
.footer ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-2);
  color: var(--color-text-muted);
}
.footer__note {
  padding-bottom: var(--space-6);
  color: var(--color-text-muted);
  font-size: var(--fs-xs);
}
@media (min-width: 768px) {
  .footer__inner {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
