// interactive shell - re-matches on every keystroke
import readline from 'node:readline'

const dim = str => `\x1b[2m${str}\x1b[0m`
const bold = str => `\x1b[1m${str}\x1b[0m`
const cyan = str => `\x1b[36m${str}\x1b[0m`
const clear = '\x1b[2J\x1b[H'

// lay words out in columns that fit the terminal
const columns = (words, width) => {
  if (words.length === 0) {
    return { lines: [], perRow: 1 }
  }
  const colWidth = Math.max(...words.map(w => w.length)) + 2
  const perRow = Math.max(1, Math.floor(width / colWidth))
  const lines = []
  for (let i = 0; i < words.length; i += perRow) {
    lines.push(words.slice(i, i + perRow).map(w => w.padEnd(colWidth)).join(''))
  }
  return { lines, perRow }
}

const shell = bit => {
  const out = process.stdout
  let pattern = ''

  const render = () => {
    const rows = out.rows || 24
    const width = out.columns || 80
    const found = pattern ? bit.matchFrom(pattern) : []
    const room = Math.max(1, rows - 4)
    let { lines, perRow } = columns(found, width)
    lines = lines.slice(0, room)
    let header = dim(`type a pattern ('.' is any letter) · esc to quit`)
    if (pattern) {
      header = dim(`${found.length} matches · ${bit.size} words`)
    }
    const shown = lines.length * perRow
    let footer = ''
    if (found.length > shown) {
      footer = dim(`… ${found.length - shown} more`)
    }
    out.write(clear + `${cyan('floor')} ${bold(pattern)}${dim('▏')}\n${header}\n\n${lines.join('\n')}\n${footer}`)
  }

  const quit = () => {
    out.write(clear)
    process.exit(0)
  }

  readline.emitKeypressEvents(process.stdin)
  process.stdin.setRawMode(true)
  process.stdin.resume()
  process.stdin.on('keypress', (str, key) => {
    if (key.name === 'escape' || (key.ctrl && (key.name === 'c' || key.name === 'd'))) {
      quit()
    } else if (key.name === 'backspace') {
      pattern = pattern.slice(0, -1)
    } else if (key.ctrl && key.name === 'u') {
      pattern = ''
    } else if (str && !key.ctrl && !key.meta && str >= ' ') {
      pattern += str
    }
    render()
  })
  out.on('resize', render)
  render()
}

export default shell
