import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { StorageService } from '@/lib/storage'

const prisma = new PrismaClient()
const storage = StorageService.fromEnv()

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string; version: string } }
) {
  try {
    // Find the module and version
    const moduleVersion = await prisma.moduleVersion.findFirst({
      where: {
        version: params.version,
        isApproved: true,
        module: {
          slug: params.slug,
          isPublic: true,
        },
      },
      include: {
        module: true,
      },
    })

    if (!moduleVersion || !moduleVersion.fileUrl) {
      return NextResponse.json(
        { error: 'Module version not found or no file available' },
        { status: 404 }
      )
    }

    // Increment download count
    await prisma.module.update({
      where: { id: moduleVersion.moduleId },
      data: {
        totalDownloads: {
          increment: 1,
        },
      },
    })

    // Extract the storage key from the URL
    const url = new URL(moduleVersion.fileUrl)
    const key = url.pathname.split('/').slice(2).join('/') // Remove bucket name

    // Generate signed download URL
    const signedUrl = await storage.getSignedDownloadUrl(key, 3600) // 1 hour

    // Redirect to the signed URL
    return NextResponse.redirect(signedUrl)
  } catch (error) {
    console.error('Error downloading module:', error)
    return NextResponse.json(
      { error: 'Failed to download module' },
      { status: 500 }
    )
  }
}
