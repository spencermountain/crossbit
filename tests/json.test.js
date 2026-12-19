import test from 'tape'
import crossbit from './_lib.js'

test('json format', function (t) {
  const bit = crossbit(['foo', 'bar', 'baz', 'bark'])
  // foo=1, bar=2, baz=4, bark=8
  const expected = {
    words: ['foo', 'bar', 'baz', 'bark'],
    letters: {
      a: [null, [14]],
      b: [[14]],
      f: [[1]],
      k: [null, null, null, [8]],
      o: [null, [1], [1]],
      r: [null, null, [10]],
      z: [null, null, [4]]
    },
    lengths: {
      3: [7],
      4: [8]
    }
  }
  t.deepEqual(bit.json(), expected, 'json matches')
  t.end()
})

test('json is serializable', function (t) {
  const bit = crossbit(['foo', 'bar', 'baz', 'bark'])
  const str = JSON.stringify(bit.json())
  const back = JSON.parse(str)
  t.deepEqual(back, bit.json(), 'round-trips through JSON')
  t.end()
})

test('json spans chunks', function (t) {
  const words = []
  for (let i = 0; i < 70; i += 1) {
    words.push('a' + String(i).padStart(3, '0'))
  }
  const bit = crossbit(words)
  const json = bit.json()
  t.equal(json.lengths[4].length, 3, 'three chunks for 70 words')
  t.deepEqual(json.lengths[4], [0xffffffff, 0xffffffff, 0x3f], 'all 70 bits set')
  t.deepEqual(json.letters.a[0], [0xffffffff, 0xffffffff, 0x3f], 'every word starts with a')
  t.end()
})
