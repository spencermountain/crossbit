import test from 'tape'
import crossbit from './_lib.js'

test('exports a factory', function (t) {
  t.equal(typeof crossbit, 'function', 'default export is a function')
  t.equal(typeof crossbit.version, 'string', 'has a version')
  t.equal(typeof crossbit.Crossbit, 'function', 'exposes the class')
  t.end()
})

test('factory returns a class instance', function (t) {
  const bit = crossbit(['foo', 'bar'])
  t.ok(bit instanceof crossbit.Crossbit, 'instanceof Crossbit')
  t.equal(bit.size, 2, 'size')
  t.deepEqual(bit.words, ['foo', 'bar'], 'keeps words')
  t.end()
})

test('empty input', function (t) {
  const bit = crossbit()
  t.equal(bit.size, 0, 'no words')
  t.deepEqual(bit.matchFrom('...'), [], 'no match')
  t.deepEqual(bit.json(), { words: [], letters: {}, lengths: {} }, 'empty json')
  t.end()
})

test('stores bitsets as Uint32Array', function (t) {
  const bit = crossbit(['foo', 'bar', 'baz', 'bark'])
  t.ok(bit.letters.a[1] instanceof Uint32Array, 'letters are Uint32Array')
  t.ok(bit.lengths[3] instanceof Uint32Array, 'lengths are Uint32Array')
  t.equal(bit.letters.a[1].length, 1, 'one chunk for 4 words')
  t.ok(bit.bits({ 1: 'a' }) instanceof Uint32Array, 'bits() returns a Uint32Array')
  t.equal(bit.bits({ 0: 'q' }), null, 'bits() returns null for no-match')
  t.end()
})
