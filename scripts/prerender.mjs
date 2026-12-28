// Transforma cada página em HTML pronto (melhor para o Google) e gera sitemap.xml e robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { dominioConfigurado, gerarHead, paginaNaoEncontrada, paginas, renderizar } from '../.ssr/entry-server.js'

const { URL: netlify, VERCEL_PROJECT_PRODUCTION_URL: vercel } = process.env
const dominio = (dominioConfigurado || netlify || (vercel && `https://${vercel}`) || '').replace(/\/+$/, '')

const modelo = await readFile('dist/index.html', 'utf8')
const montar = (p) =>
  modelo.replace('<!--head-->', () => gerarHead(p, dominio)).replace('<!--app-->', () => renderizar(p.caminho))

for (const p of paginas) {
  const arquivo = join('dist', p.caminho, 'index.html')
  await mkdir(dirname(arquivo), { recursive: true })
  await writeFile(arquivo, montar(p))
}
await writeFile('dist/404.html', montar(paginaNaoEncontrada))

if (dominio) {
  const urls = paginas.filter((p) => p.indexar !== false).map((p) => `  <url><loc>${dominio}${p.caminho}</loc></url>`)
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${dominio ? `\nSitemap: ${dominio}/sitemap.xml\n` : ''}`)
await rm('.ssr', { recursive: true })

console.log(`${paginas.length} páginas geradas em dist/`)
if (!dominio)
  console.warn('\nATENÇÃO: preencha "dominio" em src/config/empresa.ts. Sem ele, o sitemap.xml e as tags canonical não são gerados.\n')
