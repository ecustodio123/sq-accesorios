import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { STORE_URL } from '../src/content.js'

// Provide a directory index on static hosts without SPA rewrites.
const html = await readFile('dist/index.html', 'utf8')
const directory = `dist${STORE_URL}`
await mkdir(directory, { recursive: true })
await writeFile(`${directory}/index.html`, html.replace(/<title>.*?<\/title>/, '<title>Tienda | S.Q. Accesorios</title>'))
