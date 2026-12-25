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

/** 05xx xxx xx xx (boşluk, tire, +90 kabul edilir) */
export function validatePhone(value: string): string {
  if (!value.trim()) return 'Telefon zorunludur.'
  const digits = value.replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '')
  return /^5\d{9}$/.test(digits) ? '' : 'Geçerli bir cep telefonu girin (05xx xxx xx xx).'
}

/** 16 hane + Luhn kontrol basamağı */
export function validateCardNumber(value: string): string {
  const digits = value.replace(/\s/g, '')
  if (!digits) return 'Kart numarası zorunludur.'
  if (!/^\d{16}$/.test(digits)) return 'Kart numarası 16 haneli olmalıdır.'
  const sum = [...digits].reverse().reduce((total, char, i) => {
    const n = Number(char) * (i % 2 ? 2 : 1)
    return total + (n > 9 ? n - 9 : n)
  }, 0)
  return sum % 10 === 0 ? '' : 'Kart numarası geçersiz.'
}

export function validateExpiry(value: string, now = new Date()): string {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value)
  if (!match) return 'Son kullanma tarihini AA/YY biçiminde girin.'
  // Kart, ayın son gününe kadar geçerlidir
  const end = new Date(2000 + Number(match[2]), Number(match[1]), 1)
  return end > now ? '' : 'Kartın süresi dolmuş.'
}

export function validateCvc(value: string): string {
  return /^\d{3}$/.test(value) ? '' : 'Güvenlik kodu 3 haneli olmalıdır.'
}
