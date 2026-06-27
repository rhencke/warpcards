// Generates placeholder PWA icons (no external deps — encodes PNGs by hand).
// A simple "stack of cards" glyph on gray. Replace with real art whenever.
//
//   npm run icons
//
// Emits public/icons/icon-192.png, icon-512.png, icon-maskable-512.png

import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'

// --- PNG encoding -----------------------------------------------------------

const crcTable = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([len, body, crc])
}

function pngFromRGBA(width, height, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type: RGBA
  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0 // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride)
  }
  const idat = deflateSync(raw, { level: 9 })
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))])
}

// --- drawing ----------------------------------------------------------------

function setPx(buf, w, x, y, [r, g, b, a]) {
  if (x < 0 || y < 0 || x >= w) return
  const i = (y * w + x) * 4
  buf[i] = r
  buf[i + 1] = g
  buf[i + 2] = b
  buf[i + 3] = a
}

function fillRoundRect(buf, w, x0, y0, rw, rh, radius, color) {
  const xL = x0 + radius
  const xR = x0 + rw - 1 - radius
  const yT = y0 + radius
  const yB = y0 + rh - 1 - radius
  const r2 = radius * radius
  for (let y = y0; y < y0 + rh; y++) {
    for (let x = x0; x < x0 + rw; x++) {
      let inside = true
      if (x < xL && y < yT) inside = (xL - x) ** 2 + (yT - y) ** 2 <= r2
      else if (x > xR && y < yT) inside = (x - xR) ** 2 + (yT - y) ** 2 <= r2
      else if (x < xL && y > yB) inside = (xL - x) ** 2 + (y - yB) ** 2 <= r2
      else if (x > xR && y > yB) inside = (x - xR) ** 2 + (y - yB) ** 2 <= r2
      if (inside) setPx(buf, w, x, y, color)
    }
  }
}

function makeIcon(size, { maskable = false } = {}) {
  const w = size
  const h = size
  const buf = Buffer.alloc(w * h * 4)
  const bg = [0x6b, 0x6b, 0x6b, 0xff] // a touch darker than the app's #808080, for contrast
  for (let i = 0; i < w * h; i++) {
    buf[i * 4] = bg[0]
    buf[i * 4 + 1] = bg[1]
    buf[i * 4 + 2] = bg[2]
    buf[i * 4 + 3] = bg[3]
  }
  // Keep content inside the maskable safe zone (~80% center).
  const inset = Math.round(size * (maskable ? 0.2 : 0.16))
  const radius = Math.round(size * 0.06)
  const off = Math.round(size * 0.07)
  const cw = size - inset * 2 - off
  const ch = size - inset * 2 - off
  // Back card (offset down-right), then front card on top — a little stack.
  fillRoundRect(buf, w, inset + off, inset + off, cw, ch, radius, [0xcf, 0xcf, 0xcf, 0xff])
  fillRoundRect(buf, w, inset, inset, cw, ch, radius, [0xff, 0xff, 0xff, 0xff])
  return pngFromRGBA(w, h, buf)
}

// --- emit -------------------------------------------------------------------

mkdirSync('public/icons', { recursive: true })
writeFileSync('public/icons/icon-192.png', makeIcon(192))
writeFileSync('public/icons/icon-512.png', makeIcon(512))
writeFileSync('public/icons/icon-maskable-512.png', makeIcon(512, { maskable: true }))
console.log('Wrote public/icons/{icon-192,icon-512,icon-maskable-512}.png')
