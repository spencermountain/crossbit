/* crossbit 0.0.1 MIT */
'use strict';

const version = '0.0.1';

/* eslint-disable no-bitwise */
// helpers for packed Uint32Array bitsets
// bit i lives in chunk (i >>> 5), at position (i & 31)

const chunksFor = (n) => (n + 31) >>> 5;

const setBit = (arr, i) => {
  arr[i >>> 5] |= 1 << (i & 31);
};

// a &= b, in place
const andInto = (acc, b) => {
  for (let i = 0; i < acc.length; i += 1) {
    acc[i] &= b[i];
  }
  return acc
};

// list the indexes of every set bit
const indices = (arr) => {
  const out = [];
  for (let c = 0; c < arr.length; c += 1) {
    let n = arr[c];
    const base = c * 32;
    while (n) {
      const low = n & -n; // isolate lowest set bit
      out.push(base + (31 - Math.clz32(low)));
      n &= n - 1; // clear it
    }
  }
  return out
};

const defaults = {
  caseSensitive: false,
  wildcard: '.'
};

// split a word into letters (code points, not utf-16 units)
const split = (str) => Array.from(str);

class Crossbit {
  constructor(words = [], opts = {}) {
    this.opts = Object.assign({}, defaults, opts);
    this.words = Array.from(words);
    this.chunks = chunksFor(this.words.length);
    // letter -> array (by position) of Uint32Array | undefined
    this.letters = Object.create(null);
    // length -> Uint32Array
    this.lengths = Object.create(null);
    this.maxLength = 0;
    this.#build();
  }

  get size() {
    return this.words.length
  }

  #norm(str) {
    return this.opts.caseSensitive ? str : str.toLowerCase()
  }

  #build() {
    const { words, chunks } = this;
    for (let i = 0; i < words.length; i += 1) {
      const chars = split(this.#norm(words[i]));
      const len = chars.length;
      if (len > this.maxLength) {
        this.maxLength = len;
      }
      // length index
      if (!this.lengths[len]) {
        this.lengths[len] = new Uint32Array(chunks);
      }
      setBit(this.lengths[len], i);
      // letter-at-position index
      for (let pos = 0; pos < len; pos += 1) {
        const ch = chars[pos];
        if (!this.letters[ch]) {
          this.letters[ch] = [];
        }
        const col = this.letters[ch];
        if (!col[pos]) {
          col[pos] = new Uint32Array(chunks);
        }
        setBit(col[pos], i);
      }
    }
  }

  // the raw bitset for a letter at a position, or null
  #letterBits(ch, pos) {
    const col = this.letters[this.#norm(ch)];
    return (col && col[pos]) || null
  }

  // AND together a set of constraints, return the resulting Uint32Array (or null for no-match)
  bits(letters = {}, length) {
    const sets = [];
    if (length !== undefined && length !== null) {
      const s = this.lengths[length];
      if (!s) {
        return null
      }
      sets.push(s);
    }
    const positions = Object.keys(letters);
    for (let i = 0; i < positions.length; i += 1) {
      const pos = Number(positions[i]);
      const s = this.#letterBits(letters[positions[i]], pos);
      if (!s) {
        return null
      }
      sets.push(s);
    }
    if (sets.length === 0) {
      return null
    }
    const acc = Uint32Array.from(sets[0]);
    for (let i = 1; i < sets.length; i += 1) {
      andInto(acc, sets[i]);
    }
    return acc
  }

  // letters: { 0: 'b', 2: 'r' } (zero-indexed positions)
  // length: optional exact word length
  match(letters = {}, length) {
    const hasLetters = Object.keys(letters).length > 0;
    const hasLength = length !== undefined && length !== null;
    if (!hasLetters && !hasLength) {
      return this.words.slice()
    }
    const acc = this.bits(letters, length);
    if (!acc) {
      return []
    }
    return indices(acc).map((i) => this.words[i])
  }

  // '.ar.' -> words of length 4 with 'a' at 1 and 'r' at 2
  matchFrom(pattern = '') {
    const { wildcard } = this.opts;
    const chars = split(pattern);
    const letters = {};
    for (let i = 0; i < chars.length; i += 1) {
      if (chars[i] !== wildcard) {
        letters[i] = chars[i];
      }
    }
    return this.match(letters, chars.length)
  }

  // plain-object view, with bitsets as number arrays
  json() {
    const letters = {};
    Object.keys(this.letters)
      .sort()
      .forEach((ch) => {
        letters[ch] = Array.from(this.letters[ch], (s) => (s ? Array.from(s) : null));
      });
    const lengths = {};
    Object.keys(this.lengths).forEach((k) => {
      lengths[k] = Array.from(this.lengths[k]);
    });
    return { words: this.words.slice(), letters, lengths }
  }
}

// factory
const crossbit = function (words = [], opts = {}) {
  return new Crossbit(words, opts)
};
crossbit.version = version;
crossbit.Crossbit = Crossbit;

module.exports = crossbit;
