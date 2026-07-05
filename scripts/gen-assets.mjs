// One-off asset pipeline: turns the real ECONEX logo (a JPG on white) into a
// trimmed, transparent PNG for the UI, plus favicons, apple-touch / PWA icons
// and a social-share (Open Graph) image.
//
// Run with:  node scripts/gen-assets.mjs
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const pub = resolve(root, 'public')
const assets = resolve(pub, 'assets')

const SAND = { r: 0xf6, g: 0xf4, b: 0xee, alpha: 1 } // brand page background
const SOURCE = resolve(assets, 'econex-logo.jpg')

// Turn near-white pixels transparent so the logo sits on any background.
async function transparentLogo() {
  const trimmed = sharp(SOURCE).trim({ threshold: 12 })
  const { data, info } = await trimmed
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    // Feather the alpha near the white threshold to avoid a hard halo.
    const min = Math.min(r, g, b)
    if (r > 236 && g > 236 && b > 236) {
      data[i + 3] = 0
    } else if (min > 205) {
      data[i + 3] = Math.round(((235 - min) / 30) * 255)
    }
  }
  return { buffer: data, width, height, channels }
}

// Fit a logo buffer onto a solid square/rect canvas with padding.
async function iconFromLogo(logoPng, size, background, padRatio = 0.16) {
  const pad = Math.round(size * padRatio)
  const inner = size - pad * 2
  const scaled = await sharp(logoPng)
    .resize({ width: inner, height: inner, fit: 'inside', withoutEnlargement: false })
    .toBuffer()
  return sharp({
    create: { width: size, height: size, channels: 4, background },
  })
    .composite([{ input: scaled, gravity: 'center' }])
    .png()
    .toBuffer()
}

async function main() {
  const { buffer, width, height, channels } = await transparentLogo()
  const logoPng = await sharp(buffer, { raw: { width, height, channels } })
    .png()
    .toBuffer()

  // 1) Transparent logo for the site UI (navy wordmark + teal leaf).
  await sharp(logoPng).toFile(resolve(assets, 'econex-logo.png'))

  // 1b) Light variant for dark backgrounds: recolour the navy wordmark to sand
  //     while keeping the teal leaf (teal has a high green channel; navy doesn't).
  {
    const light = Buffer.from(buffer)
    for (let i = 0; i < light.length; i += channels) {
      if (light[i + 3] === 0) continue
      const g = light[i + 1]
      const b = light[i + 2]
      const isTeal = g > 105 && b > 100 // teal leaf — leave as-is
      if (!isTeal) {
        light[i] = SAND.r
        light[i + 1] = SAND.g
        light[i + 2] = SAND.b
      }
    }
    await sharp(light, { raw: { width, height, channels } })
      .png()
      .toFile(resolve(assets, 'econex-logo-light.png'))
  }

  // 2) Icons (sand background so the navy wordmark reads on it).
  for (const [name, size] of [
    ['favicon-32.png', 32],
    ['favicon-192.png', 192],
    ['favicon-512.png', 512],
    ['apple-touch-icon.png', 180],
  ]) {
    const buf = await iconFromLogo(logoPng, size, SAND, name.startsWith('favicon-3') ? 0.08 : 0.16)
    await sharp(buf).toFile(resolve(pub, name))
  }

  // 3) Open Graph / social share image (1200x630) — logo centered on sand.
  const ogW = 1200
  const ogH = 630
  const logoOnOg = await sharp(logoPng)
    .resize({ width: Math.round(ogW * 0.62), fit: 'inside' })
    .toBuffer()
  await sharp({
    create: { width: ogW, height: ogH, channels: 4, background: SAND },
  })
    .composite([{ input: logoOnOg, gravity: 'center' }])
    .jpeg({ quality: 90 })
    .toFile(resolve(pub, 'og-image.jpg'))

  console.log('Assets generated:', [
    'assets/econex-logo.png',
    'favicon-32.png',
    'favicon-192.png',
    'favicon-512.png',
    'apple-touch-icon.png',
    'og-image.jpg',
  ].join(', '))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
