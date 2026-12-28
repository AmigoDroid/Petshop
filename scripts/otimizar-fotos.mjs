// Gera versões leves (WebP) de cada foto de fotos-originais/ em public/fotos/.
import { mkdir, readdir, stat } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const ORIGEM = 'fotos-originais'
const DESTINO = 'public/fotos'
const LARGURAS = [480, 1000]

const alteradoEm = (arquivo) => stat(arquivo).then((s) => s.mtimeMs, () => 0)

await mkdir(DESTINO, { recursive: true })
const arquivos = (await readdir(ORIGEM)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
await Promise.all(
  arquivos.flatMap((f) =>
    LARGURAS.map(async (largura) => {
      const entrada = join(ORIGEM, f)
      const saida = join(DESTINO, `${parse(f).name}-${largura}.webp`)
      if ((await alteradoEm(saida)) > (await alteradoEm(entrada))) return
      await sharp(entrada).rotate().resize({ width: largura, withoutEnlargement: true }).webp({ quality: 78 }).toFile(saida)
    }),
  ),
)
console.log(`${arquivos.length} fotos prontas em ${DESTINO}/`)
