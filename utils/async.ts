/** Sunucu yanıt vermezse arayüz sonsuza kadar beklemesin: süre dolunca hata fırlatır. */
export function withTimeout<T>(promise: Promise<T>, ms = 8000): Promise<T> {
  return Promise.race([promise, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))])
}
