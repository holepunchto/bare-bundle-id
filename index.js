const crypto = require('crypto')

const delim = Buffer.alloc(1)
const tmp = Buffer.allocUnsafe(4)

module.exports = function id(bundle) {
  const hash = crypto.createHash('sha256')

  const files = [...bundle].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))

  for (const [key, data, mode] of files) {
    const buf = Buffer.from(key)

    hash
      .update(tmp.subarray(0, tmp.writeUInt32LE(buf.byteLength)))
      .update(buf)
      .update(tmp.subarray(0, tmp.writeUInt32LE(data.byteLength)))
      .update(data)
      .update(tmp.subarray(0, tmp.writeUInt16LE(mode)))
      .update(delim)
  }

  return hash.digest()
}
