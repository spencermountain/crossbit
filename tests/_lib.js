// tests run against ./src by default,
// or against the build when TESTENV=prod  (npm run testb)
const path = process.env.TESTENV === 'prod' ? '../builds/crossbit.mjs' : '../src/index.js'
const mod = await import(path)

export default mod.default
