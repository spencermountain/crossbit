// crossword-style lookup over the wordnet word-list
// usage: `pnpm floor ..r.`   ('.' is any one letter)
//        `pnpm floor`        interactive shell
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import crossbit from '../../src/index.js'
import shell from './shell.js'

const dir = path.dirname(fileURLToPath(import.meta.url))
const file = path.join(dir, 'words.txt')

if (!fs.existsSync(file)) {
  console.error('no word-list found - run `pnpm floor:build` first')
  process.exit(1)
}

const words = fs.readFileSync(file, 'utf8').trim().split('\n')
const bit = crossbit(words)

const pattern = process.argv[2]
if (!pattern) {
  if (!process.stdin.isTTY) {
    console.error('usage: pnpm floor <pattern>   eg. pnpm floor ..r.')
    process.exit(1)
  }
  shell(bit)
} else {
  const found = bit.matchFrom(pattern)
  found.forEach(w => console.log(w))
  console.error(`\x1b[2m${found.length} matches for '${pattern}' (of ${bit.size} words)\x1b[0m`)
}
