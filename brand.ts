// Marka bilgileri tek yerde. İsim/logo değişikliği YALNIZCA burada yapılır.
// nuxt.config.ts (sekme başlığı) ve app.config.ts (bileşenler) buradan okur.
export const BRAND = {
  name: 'DeFacto', // sekme başlığı, SEO, OG
  logoText: 'DEFACTO', // header ve diğer şablonlardaki yazı logo (orijinal logo görseli kullanılmaz)
} as const
