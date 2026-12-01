import { readdir, mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const base = 'https://lbl-bm.github.io/lbl-bm/'
const moved = new Map([
  ['about/index.html', 'about/'],
  ['posts/markdown/index.html', 'posts/markdown/'],
  ['posts/markdown-extended/index.html', 'posts/markdown-extended/'],
])
const publicPages = (await readdir('dist', { recursive: true }))
  .map(file => file.replaceAll('\\', '/'))
  .filter(file => file === 'index.html' || file.endsWith('/index.html'))

for (const file of [...publicPages, '404.html']) {
  const target = new URL(moved.get(file) || 'blog/', base).href
  const body = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Byron</title><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0;url=${target}"><a href="${target}">前往 Byron 的新站</a></html>\n`
  const output = join('migration-pages', file)
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, body)
}

