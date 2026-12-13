export function getImageMimeType(contents: Buffer) {
  if (contents.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png'
  if (contents.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return 'image/jpeg'
  const header = contents.toString('ascii', 0, 12)
  if (header.startsWith('GIF87a') || header.startsWith('GIF89a')) return 'image/gif'
  if (header.startsWith('RIFF') && header.endsWith('WEBP')) return 'image/webp'
  return null
}
