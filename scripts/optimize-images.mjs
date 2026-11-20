// Script de uso unico para otimizar as imagens dos projetos.
// Redimensiona para largura maxima e recomprime, sobrescrevendo os arquivos.
// Uso: node scripts/optimize-images.mjs
import sharp from 'sharp'
import { readdir, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dir = join(__dirname, '..', 'src', 'assets', 'projects')

const MAX_WIDTH = 1000

const files = (await readdir(dir)).filter((f) => /\.png$/i.test(f))

for (const file of files) {
  const path = join(dir, file)
  const img = sharp(path)
  const meta = await img.metadata()

  const buffer = await img
    .resize({ width: Math.min(meta.width, MAX_WIDTH), withoutEnlargement: true })
    .png({ quality: 80, compressionLevel: 9, palette: true, effort: 10 })
    .toBuffer()

  // Grava o buffer ja otimizado direto no arquivo (sem re-encodar)
  await writeFile(path, buffer)

  console.log(
    `${file}: ${meta.width}x${meta.height} -> largura <= ${MAX_WIDTH}px | ${Math.round(
      buffer.length / 1024,
    )} KB`,
  )
}

console.log('Otimizacao concluida.')
