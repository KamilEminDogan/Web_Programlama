// Atomic Design katman kurallarını denetler. Çalıştırma: npm run lint:layers
// - Atom: başka bileşen (Atom/Molecule/Organism) kullanamaz; store, $api, composable kullanamaz.
// - Molecule: Molecule/Organism kullanamaz; store ve $api kullanamaz.
// - Organism: serbest (atom, molecule, store, composable).
// - Layout: veri çekemez ($api, useAsyncData, useFetch).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const rules = [
  {
    dir: 'components/atoms',
    forbidden: [
      [/<(Atom|Molecule|Organism)[A-Z]/, 'başka bir bileşen kullanıyor'],
      [/use[A-Z]\w*Store\b|from ['"]~\/stores/, 'store kullanıyor'],
      [/\$api|useFetch|useAsyncData/, 'veri çekiyor'],
      [/\buse(Cart|Toast|Auth|MediaUrl|Products|Favorites)\(/, 'iş mantığı composable’ı kullanıyor'],
    ],
  },
  {
    dir: 'components/molecules',
    forbidden: [
      [/<(Molecule|Organism)[A-Z]/, 'molecule/organism kullanıyor'],
      [/use[A-Z]\w*Store\b|from ['"]~\/stores/, 'store kullanıyor'],
      [/\$api|useFetch|useAsyncData/, 'veri çekiyor'],
      [/\buse(Cart|Toast|Auth|MediaUrl|Products|Favorites)\(/, 'iş mantığı composable’ı kullanıyor'],
    ],
  },
  {
    dir: 'layouts',
    forbidden: [[/\$api|useFetch|useAsyncData/, 'layout veri çekiyor']],
  },
]

let errors = 0
const counts = {}
for (const { dir, forbidden } of rules) {
  const files = readdirSync(join(root, dir)).filter((f) => f.endsWith('.vue'))
  counts[dir] = files.length
  for (const file of files) {
    // Yorumlar (// …, /* … */, <!-- … -->) denetim dışı: örnek kullanım içerebilirler
    const src = readFileSync(join(root, dir, file), 'utf8')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
    for (const [re, msg] of forbidden) {
      if (re.test(src)) {
        console.error(`✗ ${dir}/${file}: ${msg}`)
        errors++
      }
    }
  }
}
counts['components/organisms'] = readdirSync(join(root, 'components/organisms')).filter((f) => f.endsWith('.vue')).length

console.log('Bileşen sayıları:', counts)
if (errors) {
  console.error(`\n${errors} katman ihlali bulundu.`)
  process.exit(1)
}
console.log('✓ Katman kuralları sağlanıyor.')
