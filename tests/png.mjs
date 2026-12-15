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

export function trimPng(buf, pad = 4) {
  let off = 8,
    w = 0,
    h = 0
  const idat = []
  while (off < buf.length) {
    const len = buf.readUInt32BE(off),
      type = buf.toString('ascii', off + 4, off + 8),
      data = buf.subarray(off + 8, off + 8 + len)
    if (type === 'IHDR') {
      w = data.readUInt32BE(0)
      h = data.readUInt32BE(4)
      if (data[8] !== 8 || data[9] !== 6) throw Error('PNG must be RGBA8')
    }
    if (type === 'IDAT') idat.push(data)
    if (type === 'IEND') break
    off += 12 + len
  }
  const raw = zlib.inflateSync(Buffer.concat(idat))
  const px = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++) {
    if (raw[y * (w * 4 + 1)] !== 0) throw Error('PNG filter unsupported')
    raw.copy(px, y * w * 4, y * (w * 4 + 1) + 1, (y + 1) * (w * 4 + 1))
  }
  let minX = w,
    minY = h,
    maxX = -1,
    maxY = -1
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (px[(y * w + x) * 4 + 3] > 8) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
  if (maxX < 0) throw Error('empty signature')
  minX = Math.max(0, minX - pad)
  minY = Math.max(0, minY - pad)
  maxX = Math.min(w - 1, maxX + pad)
  maxY = Math.min(h - 1, maxY + pad)
  const cw = maxX - minX + 1,
    ch = maxY - minY + 1
  const out = Buffer.alloc(cw * ch * 4)
  for (let y = 0; y < ch; y++)
    px.copy(
      out,
      y * cw * 4,
      ((minY + y) * w + minX) * 4,
      ((minY + y) * w + minX + cw) * 4,
    )
  const rawOut = Buffer.alloc((cw * 4 + 1) * ch)
  for (let y = 0; y < ch; y++) {
    rawOut[y * (cw * 4 + 1)] = 0
    out.copy(rawOut, y * (cw * 4 + 1) + 1, y * cw * 4, (y + 1) * cw * 4)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(cw, 0)
  ihdr.writeUInt32BE(ch, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  return {
    bytes: Buffer.concat([
      Buffer.from('89504e470d0a1a0a', 'hex'),
      chunk('IHDR', ihdr),
      chunk('IDAT', zlib.deflateSync(rawOut)),
      chunk('IEND', Buffer.alloc(0)),
    ]),
    width: cw,
    height: ch,
  }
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
