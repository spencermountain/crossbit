import terser from '@rollup/plugin-terser'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync('./package.json', 'utf8'))
const banner = `/* ${pkg.name} ${pkg.version} MIT */`

export default [
  // ESM + CJS, unminified, for node / bundlers
  {
    input: 'src/index.js',
    output: [
      { file: 'builds/crossbit.mjs', format: 'esm', banner },
      { file: 'builds/crossbit.cjs', format: 'cjs', banner, exports: 'default' }
    ]
  },
  // minified UMD, for <script> / unpkg
  {
    input: 'src/index.js',
    output: {
      file: 'builds/crossbit.min.js',
      format: 'umd',
      name: 'crossbit',
      banner,
      sourcemap: false
    },
    plugins: [
      terser({
        compress: { passes: 2 },
        mangle: true
      })
    ]
  }
]
