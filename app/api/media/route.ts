import { NextResponse } from 'next/server'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { prisma } from '@/lib/prisma'
import { getCurrentAdmin } from '@/lib/auth'
import { getImageMimeType } from '@/lib/media'

export const dynamic = 'force-dynamic'

const mimeByExtension: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
}
const maxFileSizeMb = process.env.VERCEL ? 4 : 10
const assetFields = {
  id: true, fileName: true, fileUrl: true, mimeType: true,
  sizeBytes: true, altText: true, createdAt: true,
} as const

export async function GET() {
  if (!await getCurrentAdmin()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    return NextResponse.json(await prisma.mediaAsset.findMany({
      select: assetFields,
      orderBy: { createdAt: 'desc' },
    }))
  } catch (error) {
    console.error('Error fetching media assets:', error)
    return NextResponse.json({ error: 'Failed to fetch media assets' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  if (!await getCurrentAdmin()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    if (req.headers.get('content-type')?.includes('multipart/form-data')) {
      const form = await req.formData()
      const file = form.get('file')
      const altText = form.get('altText')
      if (!(file instanceof File) || !file.size || file.size > maxFileSizeMb * 1024 * 1024) {
        return NextResponse.json({ error: 'Choose an image up to ' + maxFileSizeMb + ' MB' }, { status: 400 })
      }

      const ext = path.extname(file.name).toLowerCase()
      const contents = Buffer.from(await file.arrayBuffer())
      const mimeType = getImageMimeType(contents)
      if (!mimeType || mimeByExtension[ext] !== mimeType || (file.type && file.type !== mimeType)) {
        return NextResponse.json({ error: 'Upload a valid JPEG, PNG, WebP, or GIF file' }, { status: 400 })
      }

      const id = randomUUID()
      const fileName = (path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100) || 'image') + ext
      const asset = await prisma.mediaAsset.create({
        data: {
          id, fileName, fileUrl: '/api/media/files/' + id, mimeType, contents,
          sizeBytes: contents.length,
          altText: typeof altText === 'string' && altText.trim() ? altText.trim().slice(0, 200) : fileName,
        },
        select: assetFields,
      })
      return NextResponse.json({ success: true, asset }, { status: 201 })
    }

    const body = await req.json().catch(() => null)
    const { fileName, fileUrl, mimeType, sizeBytes, altText } = body ?? {}
    if (typeof fileName !== 'string' || !fileName.trim() || typeof fileUrl !== 'string'
      || !/^(https:\/\/[^\s]+|\/(?![\/\\])[^\s\\]+)$/.test(fileUrl.trim())) {
      return NextResponse.json({ error: 'A filename and a local or HTTPS image URL are required' }, { status: 400 })
    }

    const asset = await prisma.mediaAsset.create({
      data: {
        fileName: fileName.trim(),
        fileUrl: fileUrl.trim(),
        mimeType: typeof mimeType === 'string' ? mimeType : 'image/jpeg',
        sizeBytes: Number.isInteger(sizeBytes) && sizeBytes >= 0 && sizeBytes <= 2147483647 ? sizeBytes : 0,
        altText: typeof altText === 'string' ? altText : fileName,
      },
      select: assetFields,
    })
    return NextResponse.json({ success: true, asset }, { status: 201 })
  } catch (error) {
    console.error('Error uploading media:', error)
    return NextResponse.json({ error: 'Failed to upload media' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  if (!await getCurrentAdmin()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const id = new URL(req.url).searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Media ID is required' }, { status: 400 })

  try {
    const { count } = await prisma.mediaAsset.deleteMany({ where: { id } })
    if (!count) return NextResponse.json({ error: 'Media asset not found' }, { status: 404 })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting media:', error)
    return NextResponse.json({ error: 'Failed to delete media' }, { status: 500 })
  }
}
