import crossbit from './src/index.js'

const bit = crossbit(['foo', 'bar', 'baz', 'bark'])
console.log(bit.matchFrom('.ar.'))
console.log(JSON.stringify(bit.json(), null, 2))
