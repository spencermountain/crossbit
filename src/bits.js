/* eslint-disable no-bitwise */
// helpers for packed Uint32Array bitsets
// bit i lives in chunk (i >>> 5), at position (i & 31)

export const chunksFor = (n) => (n + 31) >>> 5

export const setBit = (arr, i) => {
  arr[i >>> 5] |= 1 << (i & 31)
}

export const hasBit = (arr, i) => (arr[i >>> 5] & (1 << (i & 31))) !== 0

// a &= b, in place
export const andInto = (acc, b) => {
  for (let i = 0; i < acc.length; i += 1) {
    acc[i] &= b[i]
  }
  return acc
}

// list the indexes of every set bit
export const indices = (arr) => {
  const out = []
  for (let c = 0; c < arr.length; c += 1) {
    let n = arr[c]
    const base = c * 32
    while (n) {
      const low = n & -n // isolate lowest set bit
      out.push(base + (31 - Math.clz32(low)))
      n &= n - 1 // clear it
    }
  }
  return out
}
