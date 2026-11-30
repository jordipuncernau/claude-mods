import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const percent = atom({ plugin: 'context-meter', key: 'percent' } as const, null)

const ORANGE = '#FF8C00'
const RED = '#E53935'
const WARN_AT = 50
const ALERT_AT = 75
const WIDTH = 20

const bar = (p: number) => {
  const full = Math.round((Math.min(p, 100) / 100) * WIDTH)
  return '█'.repeat(full) + '░'.repeat(WIDTH - full)
}

export const register: Register = on => {
  // Lectura inicial (sessió represa, recàrrega del mod)
  on('session.start', async ($, e, next) => {
    const { context } = await $.session.usage()
    await update($, percent, () => context.percent ?? null)
    return next(e)
  })

  // Cada cop que l'engine torna a mesurar el context
  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('context')) {
      await update($, percent, () => e.context.percent ?? null)
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const p = await read($, percent)
    if (p === null) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const color = p >= ALERT_AT ? RED : p >= WARN_AT ? ORANGE : 'success'

    return (
      <Box>
        <Text color={color}>
          Context {bar(p)} {p} %
        </Text>
        {p >= ALERT_AT ? (
          <Text color={RED} bold>
            {'  '}⚠ Fes /compact o obre sessió nova
          </Text>
        ) : null}
      </Box>
    )
  })
}
