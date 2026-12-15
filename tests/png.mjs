import zlib from 'node:zlib'

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc32 = (buf) => {
  let c = 0xffffffff
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const head = Buffer.alloc(4)
  head.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([head, body, crc])
}

export function signaturePng(w = 480, h = 160) {
  const px = Buffer.alloc(w * h * 4)
  const plot = (x, y, r = 17) => {
    for (let dy = -r; dy <= r; dy++)
      for (let dx = -r; dx <= r; dx++) {
        const xx = Math.round(x + dx),
          yy = Math.round(y + dy)
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue
        const d = Math.hypot(dx, dy)
        if (d > r) continue
        const a = Math.round(255 * Math.min(1, (r - d) / 2))
        const i = (yy * w + xx) * 4
        px[i] = px[i + 1] = px[i + 2] = 20
        px[i + 3] = Math.max(px[i + 3], a)
      }
  }
  const n = w - 80
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = 40 + i
    const y = 88 - Math.sin(t * Math.PI * 3) * 34 - t * 18
    plot(x, y, 7)
    plot(x, y - 34 + t * 10, 3)
  }
  const raw = Buffer.alloc((w * 4 + 1) * h)
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0
    px.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
