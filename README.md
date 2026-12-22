<div align="center">
  <div><b>crossbit</b></div>
  <div>crossword-style word indexer</div>
  <div><code>npm install crossbit</code></div>
  <a href="javascript:void(0);">
    <img width="400" height="8" alt="image" src="https://github.com/user-attachments/assets/639e7150-fd1c-4358-a5f2-8d1499631a6a" />
  </a>
</div>
<!--2nd row-->
<div align="center">
  <div>
    <a href="https://npmjs.org/package/crossbit">
    <img src="https://img.shields.io/npm/v/crossbit.svg?style=flat-square" />
  </a>
  <a href="https://bundlephobia.com/result?p=crossbit">
    <img src="https://badgen.net/bundlejs/min/crossbit" />
  </a>
  </div>
</div>
<!-- spacer -->
<a href="javascript:void(0);">
  <img height="20px" src="https://user-images.githubusercontent.com/399657/68221862-17ceb980-ffb8-11e9-87d4-7b30b6488f16.png"/>
</a>
a in-memory index scheme for 'crossword-style' dictionary lookups, like `"4th-letter is 'O' and 5th is 'G'"`

uses [bitsets](https://alexharri.com/blog/bit-sets) for fast/optimized lookup. Stores the strings only once.

```js
import crossbit from 'crossbit'

const bit = crossbit(['foo', 'bar', 'baz', 'bark'])

// '.' matches any one letter. pattern length is the word length
bit.matchFrom('.ar.')
// ['bark']   ("bar" is not long enough)

// or by position (zero-indexed), with an optional length
bit.match({ 1: 'a', 2: 'r' })
// ['bar', 'bark']
bit.match({ 1: 'a', 2: 'r' }, 3)
// ['bar']
```

### How it works

Each word gets one bit. For every letter, at every position, there is a `Uint32Array` with that bit set for each word that has that letter there. There is another set of `Uint32Array`s for word-length. A query is just a bitwise `AND` across the relevant arrays, and then a walk of the set bits back to the words.

```js
bit.json()
// {
//   words: ['foo', 'bar', 'baz', 'bark'],
//   letters: {
//     a: [null, [14]],          // 'a' in 2nd position: bar, baz, bark  (0b1110)
//     b: [[14]],
//     f: [[1]],
//     k: [null, null, null, [8]],
//     o: [null, [1], [1]],
//     r: [null, null, [10]],
//     z: [null, null, [4]]
//   },
//   lengths: {
//     3: [7],                   // foo, bar, baz
//     4: [8]                    // bark
//   }
// }
```

`json()` returns plain arrays so it can be serialized. The raw `Uint32Array`s are available on `bit.letters` and `bit.lengths`, and `bit.bits(letters, length)` returns the ANDed `Uint32Array` for a query (or `null`), if you want to compose your own.

<br/>

## API

- `crossbit(words, options)` - factory, returns a `Crossbit` instance
- `bit.matchFrom(pattern)` - words matching a wildcard pattern of exact length
- `bit.match(letters, length)` - words with the given `{ position: letter }` constraints, and optional length
- `bit.bits(letters, length)` - the raw result bitset, or `null`
- `bit.json()` - plain-object view of the index
- `bit.words`, `bit.size`, `bit.maxLength`

### Options

```js
crossbit(words, {
  caseSensitive: false, // index + match in lowercase (default)
  wildcard: '.' // the any-one-letter character for matchFrom()
})
```

### Example

[examples/floor](./examples/floor) indexes every word in [floornet](https://github.com/spencermountain/floornet) (wordnet) for crossword lookups:

```sh
pnpm floor:build   # pull + normalize ~126k words into examples/floor/words.txt
pnpm floor ..r.    # acre, airy, aura, bard ...
pnpm floor         # interactive shell, matches as you type
```

<br/>
<div align="center"> 
  <a href="javascript:void(0);">
    <img width="400" height="8" alt="image" src="https://github.com/user-attachments/assets/639e7150-fd1c-4358-a5f2-8d1499631a6a" />
  </a>
</div>

## See Also

- [wildcard-tree](https://github.com/eouw0o83hf/wildcard-tree) - by Nathan Landis
- [FastBitSet](https://github.com/lemire/FastBitSet.js) - by Daniel Lemire

Thank you to Alex Harri for his glorious [blog post](https://alexharri.com/blog/bit-sets) on this.

<br/>
<br/>

MIT PRs welcome
