/**
 * Fotoğrafı olmayan ürünler için projeye özgü kıyafet çizimleri (düz SVG).
 * Yol: /images/cizim/<çizim>-<renk>-<1|2>.svg  (1: tam görünüm, 2: yakın detay)
 */
import { PALETTE } from './palette'

type Shape = { body: string; lines: string }

const SHAPES: Record<string, Shape> = {
  tisort: {
    body: 'M210 250 Q300 310 390 250 L500 305 L460 420 L415 400 L420 680 Q300 700 180 680 L185 400 L140 420 L100 305 Z',
    lines: 'M210 250 Q300 330 390 250 M185 400 L188 335 M415 400 L412 335 M182 662 Q300 682 418 662',
  },
  sweatshirt: {
    body: 'M215 245 Q300 195 385 245 L475 300 L520 610 L455 625 L418 430 L420 690 Q300 706 180 690 L182 430 L145 625 L80 610 L125 300 Z',
    lines: 'M215 245 Q300 350 385 245 M232 250 Q300 215 368 250 M285 305 L280 385 M315 305 L320 385 M215 530 L250 480 L350 480 L385 530 L385 590 L215 590 Z M181 665 Q300 682 419 665',
  },
  gomlek: {
    body: 'M225 235 L300 275 L375 235 L470 290 L515 610 L455 622 L418 420 L425 700 Q300 725 175 700 L182 420 L145 622 L85 610 L130 290 Z',
    lines: 'M225 235 L260 320 L300 275 L340 320 L375 235 M300 275 L300 712 M335 390 L390 390 L390 455 L362 468 L335 455 Z M300 340 h.1 M300 420 h.1 M300 500 h.1 M300 580 h.1 M300 660 h.1',
  },
  elbise: {
    body: 'M235 215 Q300 275 365 215 L410 245 L395 420 L380 455 L490 760 Q300 805 110 760 L220 455 L205 420 L190 245 Z',
    lines: 'M235 215 Q300 290 365 215 M221 455 Q300 475 379 455 M260 470 L215 772 M300 472 L300 782 M340 470 L385 772',
  },
  tunik: {
    body: 'M230 205 Q300 245 370 205 L455 260 L500 590 L440 602 L405 400 L445 780 Q300 805 155 780 L195 400 L160 602 L100 590 L145 260 Z',
    lines: 'M230 205 Q300 265 370 205 M300 240 L300 792 M196 470 Q300 492 404 470 M196 495 Q300 517 404 495 M300 300 h.1 M300 370 h.1 M300 440 h.1',
  },
  mont: {
    body: 'M225 225 Q300 190 375 225 L475 285 L525 630 L455 645 L425 430 L430 690 Q300 710 170 690 L175 430 L145 645 L75 630 L125 285 Z',
    lines: 'M225 225 L245 290 L355 290 L375 225 M300 290 L300 703 M175 370 Q240 390 300 375 M300 375 Q360 390 425 370 M173 460 Q240 480 300 465 M300 465 Q360 480 427 460 M172 550 Q240 570 300 555 M300 555 Q360 570 428 550 M171 635 Q240 655 300 640 M300 640 Q360 655 429 635',
  },
  jean: {
    body: 'M190 190 L410 190 L425 330 L450 790 L335 800 L303 420 L297 420 L265 800 L150 790 L175 330 Z',
    lines: 'M188 225 L412 225 M300 225 L300 420 M300 225 Q325 330 300 355 M192 235 Q205 300 255 300 L262 227 M408 235 Q395 300 345 300 L338 227 M153 765 L267 775 M333 775 L448 765',
  },
  esofman: {
    body: 'M195 190 L405 190 L425 340 L430 750 Q428 792 400 795 L345 795 Q335 780 332 750 L303 430 L297 430 L268 750 Q265 780 255 795 L200 795 Q172 792 170 750 L175 340 Z',
    lines: 'M192 222 L408 222 M285 222 L278 300 M315 222 L322 300 M190 250 Q200 330 185 370 M410 250 Q400 330 415 370 M170 745 L268 745 M332 745 L430 745',
  },
  tulum: {
    body: 'M235 225 Q300 270 365 225 L450 280 L490 470 L430 485 L405 400 L415 560 L440 740 Q400 775 345 750 L300 620 L255 750 Q200 775 160 740 L185 560 L195 400 L170 485 L110 470 L150 280 Z',
    lines: 'M235 225 Q300 295 365 225 M300 262 L300 620 M300 320 h.1 M300 380 h.1 M300 440 h.1 M300 500 h.1 M300 560 h.1 M165 700 L268 712 M332 712 L435 700',
  },
}

/** Koyu renkte açık, açık renkte koyu dikiş çizgisi. */
function lineColor(hex: string): string {
  const n = Number.parseInt(hex.slice(1), 16)
  const light = ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11
  return light < 90 ? 'rgba(255,255,255,.45)' : 'rgba(20,33,61,.4)'
}

export function drawingSvg(file: string): string | null {
  const [, kind = '', code = '', view = '1'] = /^([a-z]+)-([a-z]+)-([12])\.svg$/.exec(file) ?? []
  const shape = SHAPES[kind]
  const color = PALETTE.find((c) => c.code === code)
  if (!shape || !color) return null
  const box = view === '2' ? '150 190 300 450' : '0 0 600 900'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="${box}">
  <rect x="0" y="0" width="600" height="900" fill="#eef1f6"/>
  <path d="M0 640 Q150 590 300 640 T600 640 V900 H0 Z" fill="${color.hex}" opacity=".14"/>
  <path d="M0 720 Q150 670 300 720 T600 720 V900 H0 Z" fill="${color.hex}" opacity=".14"/>
  <ellipse cx="300" cy="822" rx="170" ry="14" fill="#14213d" opacity=".1"/>
  <path d="${shape.body}" fill="${color.hex}" stroke="rgba(20,33,61,.25)" stroke-width="3" stroke-linejoin="round"/>
  <path d="${shape.lines}" fill="none" stroke="${lineColor(color.hex)}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
}
