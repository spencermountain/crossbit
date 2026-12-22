// pull every word out of floornet (wordnet), normalize it, and write a plain word-list
// run with `pnpm floor:build`
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import floornet from 'floornet'

const dir = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(dir, 'words.txt')

const wn = floornet()
const rows = await wn.query({ columns: ['word'] })
await wn.close()

// lowercase, drop spaces, dedupe
const words = new Set()
rows.forEach(r => {
  const w = r.word.toLowerCase().replace(/\s+/g, '')
  if (w) {
    words.add(w)
  }
})
const list = Array.from(words).sort()
fs.writeFileSync(out, list.join('\n') + '\n')
console.log(`${rows.length} senses → ${list.length} words → ${path.relative(process.cwd(), out)}`)
