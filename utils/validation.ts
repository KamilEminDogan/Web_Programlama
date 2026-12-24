/** Form doğrulama kuralları. Her fonksiyon hata mesajı, sorun yoksa boş metin döner. */
export function validateEmail(value: string): string {
  if (!value.trim()) return 'E-posta adresi zorunludur.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Geçerli bir e-posta adresi girin.'
}

export function validateRequired(value: string, label: string): string {
  return value.trim() ? '' : `${label} zorunludur.`
}

export function validateNewPassword(value: string): string {
  if (!value) return 'Şifre zorunludur.'
  if (value.length < 8) return 'Şifre en az 8 karakter olmalıdır.'
  return /\p{L}/u.test(value) && /\d/.test(value) ? '' : 'Şifrede en az bir harf ve bir rakam olmalıdır.'
}

/** Yalnızca site içi yolları kabul eder: "//baska-site.com" gibi adresler varsayılana döner. */
export function safeRedirect(value: unknown, fallback = '/hesabim'): string {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : fallback
}
