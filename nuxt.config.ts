// https://nuxt.com/docs/api/configuration/nuxt-config
import { BRAND } from './brand'
// Render modları README'deki "Sayfa – Render Modu" tablosunda gerekçelendirilmiştir.

const ssr = { ssr: true }
const ssg = { prerender: true }
const csr = { ssr: false }

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  // Libre Franklin: hedef sitenin yazı tipi (açık lisans, OFL). npm paketiyle projeye gömülü.
  css: [
    '@fontsource/libre-franklin/300.css',
    '@fontsource/libre-franklin/400.css',
    '@fontsource/libre-franklin/500.css',
    '@fontsource/libre-franklin/600.css',
    '@fontsource/libre-franklin/700.css',
    '@fontsource/libre-franklin/900-italic.css',
    '~/assets/css/main.css',
  ],

  // Atomic Design: klasör adı bileşen önekini belirler.
  // components/atoms/Button.vue -> <AtomButton />
  components: [
    { path: '~/components/atoms', prefix: 'Atom', pathPrefix: false },
    { path: '~/components/molecules', prefix: 'Molecule', pathPrefix: false },
    { path: '~/components/organisms', prefix: 'Organism', pathPrefix: false },
  ],

  typescript: {
    strict: true,
    typeCheck: false, // build'i yavaşlatmamak için; kontrol: npm run typecheck
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      firebase: {
        apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
        authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
        projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
        storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
        messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
        appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
      },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: `%s | ${BRAND.name}`,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#22242a' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  routeRules: {
    // --- SSR: SEO gerekir, içerik sık değişir ---
    '/': ssr,
    '/kategori/**': ssr,
    '/urun/**': ssr,
    '/arama': ssr,
    '/koleksiyon/**': ssr,
    '/kampanyalar': ssr,
    '/kampanyalar/**': ssr,
    '/indirim': ssr,
    '/magazalar': ssr,

    // --- SSG / statik HTML: içerik nadiren değişir ---
    '/hakkimizda': ssg,
    '/sss': ssg,
    '/iletisim': ssg,
    '/gizlilik-politikasi': ssg,
    '/iade-ve-degisim': ssg,
    '/kullanim-kosullari': ssg,
    '/kargo-ve-teslimat': ssg,
    '/islem-rehberi': ssg,

    // --- CSR: kullanıcıya özel, giriş gerektiren içerik ---
    '/sepet': csr,
    '/odeme/**': csr,
    '/odeme': csr,
    '/siparis-onay/**': csr,
    '/favorilerim': csr,
    '/hesabim': csr,
    '/hesabim/**': csr,
    '/giris': csr,
    '/uye-ol': csr,
    '/sifremi-unuttum': csr,
  },

  nitro: {
    prerender: {
      // generate sırasında SSR sayfalarını taramasın; yalnızca statik sayfaları üretsin
      crawlLinks: false,
      routes: [
        '/hakkimizda',
        '/sss',
        '/iletisim',
        '/gizlilik-politikasi',
        '/iade-ve-degisim',
        '/kullanim-kosullari',
        '/kargo-ve-teslimat',
        '/islem-rehberi',
      ],
    },
  },
})
