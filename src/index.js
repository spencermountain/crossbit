import { version } from './_version.js'
import Crossbit from './Crossbit.js'

// factory
const crossbit = function (words = [], opts = {}) {
  return new Crossbit(words, opts)
}
crossbit.version = version
crossbit.Crossbit = Crossbit

export default crossbit
