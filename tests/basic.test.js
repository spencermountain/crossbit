import test from 'tape'
import cruciverb from '../src/index.js'

test('exports a function', function (t) {
  t.equal(typeof cruciverb, 'function', 'default export is a function')
  t.equal(typeof cruciverb.version, 'string', 'has a version')
  t.end()
})
