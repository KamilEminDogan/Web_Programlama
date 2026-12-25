<script setup lang="ts">
import type { FooterGroup, IconName } from '~/types'

const { brand } = useAppConfig()

const groups: FooterGroup[] = [
  {
    title: 'Lodos',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'Mağazalarımız', to: '/magazalar' },
      { label: 'Koleksiyonlar', to: '/koleksiyon/poyraz' },
      { label: 'Kampanyalar', to: '/kampanyalar' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Sıkça Sorulan Sorular', to: '/sss' },
      { label: 'Kargo ve Teslimat', to: '/kargo-ve-teslimat' },
      { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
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

const services: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: 'store', title: 'Mağazadan teslim al', text: 'Mağazadan teslim ücretsiz' },
  { icon: 'truck', title: 'Kapıda ödeme', text: 'Teslimatta nakit veya kart' },
  { icon: 'bag', title: 'Mağazada değişim ve iade', text: 'Siteden al, mağazada değiştir' },
  { icon: 'check', title: 'Kolay iade', text: '30 gün içinde iade et' },
]

/** Popüler kategoriler: arama motorları ve hızlı gezinme için iç bağlantılar. */
const popular = [
  { label: 'Kadın Elbise', to: '/kategori/kadin/kadin-elbise' },
  { label: 'Kadın Dış Giyim', to: '/kategori/kadin/kadin-dis-giyim' },
  { label: 'Kadın Jean', to: '/kategori/kadin/kadin-jean' },
  { label: 'Kadın Sweatshirt', to: '/kategori/kadin/kadin-sweatshirt' },
  { label: 'Tesettür Giyim', to: '/kategori/kadin/kadin-tesettur-giyim' },
  { label: 'Kadın Tişört', to: '/kategori/kadin/kadin-tisort' },
  { label: 'Erkek Tişört', to: '/kategori/erkek/erkek-tisort' },
  { label: 'Erkek Gömlek', to: '/kategori/erkek/erkek-gomlek' },
  { label: 'Erkek Jean', to: '/kategori/erkek/erkek-jean' },
  { label: 'Erkek Dış Giyim', to: '/kategori/erkek/erkek-dis-giyim' },
  { label: 'Bebek', to: '/kategori/cocuk/bebek' },
  { label: 'İndirim', to: '/indirim' },
]
</script>

<template>
  <footer class="footer">
    <ul class="footer__inner footer__services">
      <li v-for="x in services" :key="x.title">
        <AtomIcon :name="x.icon" :size="32" />
        <span><strong>{{ x.title }}</strong>{{ x.text }}</span>
      </li>
    </ul>
    <div class="footer__inner footer__groups">
      <div v-for="g in groups" :key="g.title">
        <h3 class="footer__title">{{ g.title }}</h3>
        <ul class="footer__list">
          <li v-for="l in g.links" :key="l.label + l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
        </ul>
      </div>
    </div>

    <OrganismNewsletterForm />

    <div class="footer__inner footer__popular">
      <h3 class="footer__title">Popüler kategoriler</h3>
      <ul class="footer__list footer__list--columns">
        <li v-for="l in popular" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
      </ul>
    </div>

    <div class="footer__bottom">
      <p class="footer__inner">© 2026 {{ brand.name }}. Web Programlama dersi öğrenci projesidir, gerçek satış yapılmaz.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #f8f8f9;
  font-size: 12px;
  font-weight: 300;
}
.footer__inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 16px;
}
.footer__services {
  display: grid;
  gap: 16px;
  padding-top: 32px;
  padding-bottom: 32px;
  list-style: none;
}
.footer__services li {
  display: flex;
  align-items: center;
  gap: 9px;
}
.footer__services span {
  display: grid;
  line-height: 18px;
}
.footer__services strong {
  font-size: 14px;
}
.footer__groups {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.footer__title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}
.footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 26px;
}
.footer__list a:hover {
  text-decoration: underline;
}
.footer__list--columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  line-height: 32px;
}
.footer__popular {
  padding-bottom: 24px;
}
.footer__bottom {
  background: #e6e7ea;
}
.footer__bottom p {
  padding-top: 12px;
  padding-bottom: 12px;
}
@media (min-width: 768px) {
  .footer__inner {
    padding-left: 56px;
    padding-right: 56px;
  }
  .footer__services,
  .footer__groups {
    grid-template-columns: repeat(4, 1fr);
  }
  .footer__groups,
  .footer__popular {
    padding-left: 71px;
    padding-right: 71px;
  }
  .footer__list--columns {
    grid-template-columns: repeat(6, 1fr);
  }
}
</style>
