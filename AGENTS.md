# AGENTS.md — Yapay Zeka Ajanı Kuralları

Bu dosya, bu repoda çalışan her kodlama ajanı (Claude, Cursor, Copilot, Codex…) için bağlayıcıdır.
Proje: Lodos, defacto.com.tr'nin sayfa yapısı ve işlevlerini örnek alan moda e-ticaret ön yüzü (Web Programlama dönem projesi).

## Teknoloji yığını (değiştirme)
- Nuxt 3 (`~3.21`), Vue 3, TypeScript, Pinia (`@pinia/nuxt`), Firebase (Auth + Firestore), Express 5.
- Nuxt 4'e veya başka bir state/UI kütüphanesine geçme. Yeni paket eklemeden önce sor.
- Katalog verisi: `server-api/` (Express + `server-api/data/*.json`). Kullanıcı verisi: Firebase.
- json-server, Tailwind, UI kit (Vuetify, PrimeVue…) **kullanılmaz**. Stil: bileşen içi `<style scoped>` + `assets/css/main.css` belirteçleri.

## Vue / TypeScript kuralları
- Her bileşen `<script setup lang="ts">`. **Options API yasak.**
- `strict: true`. **Açık `any` yasak**; `as unknown as X` gibi kaçış yolları da yasak.
- Tipler yalnızca `types/` altında tanımlanır ve `~/types` üzerinden içe aktarılır. Express de aynı tipleri kullanır.
- Prop'lar `defineProps<{...}>()`, emit'ler `defineEmits<{...}>()` ile tiplenir.
- API çağrıları `useNuxtApp().$api<ApiResponse<T>>(...)` ile yapılır; sayfalarda `useAsyncData` içinde.

## Atomic Design kuralları
| Katman | Klasör | Önek | Kural |
|---|---|---|---|
| Atom | `components/atoms` | `Atom` | Başka bileşen içe aktarmaz. Store / API / composable yok. |
| Molecule | `components/molecules` | `Molecule` | Yalnızca atom kullanır. Yalnızca prop/emit; store'a erişmez. |
| Organism | `components/organisms` | `Organism` | Atom + molecule kullanır. Store ve composable kullanabilir. |
| Template | `layouts/` | — | Veri çekmez; yerleşim ve `<slot />` sağlar. Organism içerebilir. |
| Page | `pages/` | — | Veriyi çeker (`useAsyncData`), organism'leri birleştirir. |

- Bağımlılık yönü yalnızca yukarı: atom → molecule → organism → layout/page. Ters yönde import **yasak**.
- Dosya adı PascalCase ve öneksizdir: `components/atoms/Button.vue` → `<AtomButton />`.
- Bileşen ekledikten/değiştirdikten sonra `npm run lint:layers` çalıştır.
- Atoma dışarıdan verilen class ile atomun kendi stili çakışırsa seçiciyi güçlendir (`.header .header__burger`); `!important` kullanma.

## Render modu
- Her yeni sayfa için `nuxt.config.ts > routeRules` içine kural ekle ve README tablosunu güncelle.
- SSR: herkese açık + SEO gerekli. SSG: statik içerik (`nitro.prerender.routes`'a da ekle). CSR: kullanıcıya özel.
- localStorage, `window`, Firebase gibi yalnızca tarayıcıda olan şeyleri SSR sayfasında doğrudan render etme; `<ClientOnly>` veya `onMounted` kullan (hidrasyon uyuşmazlığı olmamalı).
- Herkese açık her sayfada `useSeoMeta` ile title + description (+ OG) zorunlu.
- Veri çeken her sayfada yükleme, hata ve boş durum gösterilir.

## İsimlendirme
- Rotalar ve URL'ler Türkçe, küçük harf, tireli: `/hesabim/siparislerim`.
- Store: `stores/<ad>.ts` → `use<Ad>Store`. Composable: `composables/use<Ad>.ts`.
- CSS sınıfları BEM: `.product-card__price--sale`.

## Tasarım
- Sayfa düzeni, ızgara, boşluk ve yazı biçimi hedef siteyi (defacto.com.tr) örnek alır: Libre Franklin, ince yazı, büyük harf, keskin köşe, siyah-beyaz.
- Hedef sitenin adını, logosunu, fotoğraflarını ve metinlerini kullanma. Site adı Lodos'tur (`brand.ts`).
- Kullanıcının yazdığı ve uzun okunan metinlerde `.text-normal` kullan (büyük harf yapma).
- Renk, yazı tipi, boşluk değerlerini `assets/css/main.css` belirteçlerinden al; bileşene sabit renk yazma.
- Fotoğraf eklerken kaynağını `GORSELLER.md` tablosuna yaz. Lisansı belirsiz görsel kullanma.
- Her değişiklikten sonra 390 px genişlikte sayfanın yatay taşmadığını kontrol et.

## Yapılmaması gerekenler
- Hedef sitenin gerçek API'lerine istek atma, scraping yapma.
- Kart bilgisini store'a, localStorage'a, Firestore'a veya log'a yazma; yalnızca formda doğrula.
- `.env`, API anahtarı veya Firebase gizli bilgilerini koda, commit'e ya da ajana verme.
- Çalıştırıp test etmeden "bitti" deme. Her değişiklikten sonra: `npm run typecheck`, `npm test`, gerekirse `npm run build`.
- Tek seferde devasa değişiklik yapma; küçük, tek konulu ve commit'lenebilir parçalar üret.
- Var olmayan Nuxt/Vue/Firebase API'si uydurma; emin değilsen resmi dokümana bak ve belirt.

## Çalıştırma
```
npm install
npm run seed     # örnek veriyi yeniden üretir (isteğe bağlı)
npm run api      # Express: http://localhost:3001
npm run dev      # Nuxt:    http://localhost:3000
```
