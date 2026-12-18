<div align="center">
  <div><b>crossbit</b></div>
  <div>crossword-style word indexer</div>
  <div><code>npm install crossbit</code></div>
  <div align="center">
    <sub>
      by
      <a href="https://github.com/spencermountain">Spencer Kelly</a>
    </sub>
  </div>
  <img height="25px" src="https://user-images.githubusercontent.com/399657/68221824-09809d80-ffb8-11e9-9ef0-6ed3574b0ce8.png"/>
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
<img height="20px" src="https://user-images.githubusercontent.com/399657/68221862-17ceb980-ffb8-11e9-87d4-7b30b6488f16.png"/>

a in-memory index scheme for 'crossword-style' dictionary lookups, like `"4th-letter is 'O' and 5th is 'G'"`

uses [bitsets](https://alexharri.com/blog/bit-sets) for fast/optimized lookup. Stores the strings only once.

```
import crossbit from 'crossbit'
```

## See Also

- [wildcard-tree](https://github.com/eouw0o83hf/wildcard-tree) - by Nathan Landis
- [FastBitSet](https://github.com/lemire/FastBitSet.js) - by Daniel Lemire

Thank you to Alex Harri for his glorious [blog post](https://alexharri.com/blog/bit-sets) on this.
