import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const binary = new URL(process.platform === 'win32' ? '../node_modules/.bin/nuxt.CMD' : '../node_modules/.bin/nuxt', import.meta.url)
if (!existsSync(binary)) {
  const args = ['install', '--frozen-lockfile']
  const manager = process.env.npm_execpath
  const options = { cwd: fileURLToPath(new URL('../', import.meta.url)), stdio: 'inherit' }
  const result = manager && /\.[cm]?js$/i.test(manager)
    ? spawnSync(process.execPath, [manager, ...args], options)
    : process.platform === 'win32'
      ? spawnSync('cmd.exe', ['/d', '/s', '/c', 'pnpm install --frozen-lockfile'], options)
      : spawnSync('pnpm', args, options)
  if (result.error) console.error(result.error.message)
  if (result.status !== 0) process.exit(result.status ?? 1)
}
