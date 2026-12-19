import test from 'tape'
import crossbit from './_lib.js'

const words = ['foo', 'bar', 'baz', 'bark']

test('matchFrom', function (t) {
  const bit = crossbit(words)
  t.deepEqual(bit.matchFrom('.ar.'), ['bark'], 'bar is not long enough')
  t.deepEqual(bit.matchFrom('.a.'), ['bar', 'baz'], 'three-letter a')
  t.deepEqual(bit.matchFrom('...'), ['foo', 'bar', 'baz'], 'only wildcards = length filter')
  t.deepEqual(bit.matchFrom('....'), ['bark'], 'four wildcards')
  t.deepEqual(bit.matchFrom('bar'), ['bar'], 'exact word')
  t.deepEqual(bit.matchFrom('bark'), ['bark'], 'exact longer word')
  t.deepEqual(bit.matchFrom('.o.'), ['foo'], 'second letter o')
  t.deepEqual(bit.matchFrom('..z'), ['baz'], 'last letter')
  t.deepEqual(bit.matchFrom('x..'), [], 'unknown letter')
  t.deepEqual(bit.matchFrom('.....'), [], 'no words that long')
  t.deepEqual(bit.matchFrom('.r.'), [], 'letter exists, wrong position')
  t.deepEqual(bit.matchFrom(''), [], 'empty pattern')
  t.end()
})

test('match', function (t) {
  const bit = crossbit(words)
  t.deepEqual(bit.match({ 1: 'a', 2: 'r' }), ['bar', 'bark'], 'any length')
  t.deepEqual(bit.match({ 1: 'a', 2: 'r' }, 4), ['bark'], 'with length')
  t.deepEqual(bit.match({ 1: 'a', 2: 'r' }, 3), ['bar'], 'with other length')
  t.deepEqual(bit.match({}, 3), ['foo', 'bar', 'baz'], 'length only')
  t.deepEqual(bit.match({}, 9), [], 'missing length')
  t.deepEqual(bit.match(), ['foo', 'bar', 'baz', 'bark'], 'no constraints returns all')
  t.deepEqual(bit.match({ 0: 'b', 2: 'z' }), ['baz'], 'two constraints')
  t.deepEqual(bit.match({ 0: 'f', 1: 'a' }), [], 'contradiction')
  t.end()
})

test('preserves input order and duplicates', function (t) {
  const bit = crossbit(['bark', 'bar', 'bar'])
  t.deepEqual(bit.match({ 0: 'b' }), ['bark', 'bar', 'bar'], 'in order, with duplicates')
  t.end()
})

test('case-insensitive by default', function (t) {
  const bit = crossbit(['Foo', 'BAR', 'baz'])
  t.deepEqual(bit.matchFrom('f..'), ['Foo'], 'lowercase pattern matches uppercase word')
  t.deepEqual(bit.matchFrom('B..'), ['BAR', 'baz'], 'uppercase pattern matches lowercase word')
  t.deepEqual(bit.json().letters.f, [[1]], 'json keys are lowercased')
  t.end()
})

test('caseSensitive option', function (t) {
  const bit = crossbit(['Foo', 'BAR', 'baz'], { caseSensitive: true })
  t.deepEqual(bit.matchFrom('f..'), [], 'no lowercase f')
  t.deepEqual(bit.matchFrom('F..'), ['Foo'], 'uppercase F')
  t.deepEqual(bit.matchFrom('b..'), ['baz'], 'only lowercase b')
  t.end()
})

test('wildcard option', function (t) {
  const bit = crossbit(['a.c', 'abc'], { wildcard: '?' })
  t.deepEqual(bit.matchFrom('a?c'), ['a.c', 'abc'], 'custom wildcard')
  t.deepEqual(bit.matchFrom('a.c'), ['a.c'], 'dot is now literal')
  t.end()
})

test('matches across chunk boundaries', function (t) {
  // 100 words; pick a few at interesting bit positions
  const list = []
  for (let i = 0; i < 100; i += 1) {
    list.push('w' + String(i).padStart(2, '0'))
  }
  list[0] = 'zip'
  list[31] = 'zap'
  list[32] = 'zop'
  list[63] = 'zup'
  list[64] = 'zep'
  list[99] = 'zyp'
  const bit = crossbit(list)
  t.deepEqual(bit.matchFrom('z.p'), ['zip', 'zap', 'zop', 'zup', 'zep', 'zyp'], 'bits 0,31,32,63,64,99')
  t.deepEqual(bit.matchFrom('za.'), ['zap'], 'bit 31 alone')
  t.deepEqual(bit.matchFrom('zo.'), ['zop'], 'bit 32 alone')
  t.deepEqual(bit.matchFrom('zy.'), ['zyp'], 'bit 99 alone')
  t.equal(bit.matchFrom('w..').length, 94, 'the rest')
  t.end()
})

test('unicode letters are one position', function (t) {
  const bit = crossbit(['café', 'cafe', '😀ab'])
  t.deepEqual(bit.matchFrom('caf.'), ['café', 'cafe'], 'accented letter')
  t.deepEqual(bit.matchFrom('...'), ['😀ab'], 'emoji is one letter')
  t.deepEqual(bit.matchFrom('😀..'), ['😀ab'], 'emoji in pattern')
  t.end()
})
