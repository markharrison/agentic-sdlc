import type { SlidevPluginOptions } from '@slidev/types'
import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function git(command: string) {
  return execSync(`git ${command}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
}

// Last commit date, or today when there are uncommitted changes (or git is unavailable).
function deckUpdatedDate() {
  let date = new Date()
  try {
    if (!git('status --porcelain'))
      date = new Date(git('log -1 --format=%cI'))
  }
  catch {}
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(date).map(part => [part.type, part.value]))
  return `${parts.day} ${months[Number(parts.month) - 1]} ${parts.year}`
}

const slidev: SlidevPluginOptions = {
  icons: {
    customCollections: {
      'uix-solid': async (name: string) => {
        const response = await fetch(`https://api.iconify.design/uix-solid/${name}.svg`, {
          signal: AbortSignal.timeout(15000),
        })
        if (!response.ok)
          throw new Error(`Could not import Iconify uix-solid:${name}: HTTP ${response.status}`)
        return response.text()
      },
    },
  },
}

export default defineConfig({
  slidev,
  define: {
    __DECK_UPDATED__: JSON.stringify(deckUpdatedDate()),
  },
})
