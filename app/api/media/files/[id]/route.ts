import { prisma } from '@/lib/prisma'
import { getImageMimeType } from '@/lib/media'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const asset = await prisma.mediaAsset.findUnique({
    where: { id },
    select: { contents: true },
  })
  const mimeType = asset?.contents && getImageMimeType(asset.contents)
  if (!asset?.contents || !mimeType) return new Response(null, { status: 404 })

  return new Response(new Uint8Array(asset.contents), {
    headers: {
      'Content-Type': mimeType,
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
