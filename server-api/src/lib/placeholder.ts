/**
 * Yer tutucu görsel üretici.
 * server-api/public/images altında aynı yolda gerçek bir dosya varsa o sunulur;
 * yoksa bu fonksiyon yola göre renkli bir SVG üretir.
 */
const COLOR_HEX: Record<string, string> = {
  siyah: '#2b2b2b',
  beyaz: '#ececec',
  lacivert: '#2e3b5e',
  gri: '#9a9a9a',
  bej: '#d8c3a5',
  haki: '#6b7a4a',
  bordo: '#7a2436',
  mavi: '#5b86c0',
  pembe: '#e8b2c1',
  ekru: '#efe6d2',
}

function hashHue(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360
  return h
}

function escapeXml(s: string): string {
  return s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export function placeholderSvg(folder: string, file: string): string {
  const name = file.replace(/\.svg$/, '')
  const isProduct = folder === 'products'
  const isBanner = folder === 'banners' || folder === 'campaigns' || folder === 'collections'
  const mobile = name.endsWith('-m')

  // Ürün görselleri DeFacto oranına yakın 2:3 dikey, bannerlar yatay
  const [w, h] = isProduct ? [600, 900] : isBanner ? (mobile ? [750, 1000] : [1600, 700]) : [600, 600]

  let fill = `hsl(${hashHue(name)} 25% 80%)`
  if (isProduct) {
    const colorCode = name.split('-').find((part) => part in COLOR_HEX)
    if (colorCode) fill = COLOR_HEX[colorCode] ?? fill
  }
  const label = escapeXml(name.replace(/-/g, ' ').toUpperCase())
  const fg = isProduct && ['siyah', 'lacivert', 'bordo', 'haki'].some((c) => name.includes(c)) ? '#ffffff' : '#111111'

  // Bannerlarda etiket sağ altta küçük: sayfadaki başlık yazısıyla çakışmasın.
  const text = isBanner
    ? `<text x="${w - 24}" y="${h - 24}" text-anchor="end" font-family="Arial, sans-serif" font-size="${Math.round(w / 70)}" fill="${fg}" opacity="0.45">${label}</text>`
    : `<text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-size="${Math.round(w / 22)}" fill="${fg}" opacity="0.7">${label}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="100%" height="100%" fill="${fill}"/>
  ${text}
</svg>`
}
