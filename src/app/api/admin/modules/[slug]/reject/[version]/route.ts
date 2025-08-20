import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { requireAdmin } from '@/lib/auth'
import { z } from 'zod'

const prisma = new PrismaClient()

const rejectSchema = z.object({
  reason: z.string().min(1, 'Rejection reason is required'),
})

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string; version: string } }
) {
  try {
    // Require admin role
    const user = await requireAdmin(request)

    const body = await request.json()
    const { reason } = rejectSchema.parse(body)

    const moduleVersion = await prisma.moduleVersion.findFirst({
      where: {
        version: params.version,
        module: {
          slug: params.slug,
        },
      },
      include: {
        module: true,
      },
    })

    if (!moduleVersion) {
      return NextResponse.json(
        { error: 'Module version not found' },
        { status: 404 }
      )
    }

    if (moduleVersion.isApproved) {
      return NextResponse.json(
        { error: 'Cannot reject an approved version' },
        { status: 400 }
      )
    }

    // Delete the version and its files
    await prisma.moduleVersion.delete({
      where: { id: moduleVersion.id },
    })

    // TODO: Delete the file from storage
    // await storage.deleteFile(extractKeyFromUrl(moduleVersion.fileUrl))

    // TODO: Send notification to module owner about rejection
    // You can implement email notification here

    return NextResponse.json({
      message: 'Version rejected and deleted successfully',
      reason,
    })
  } catch (error) {
    console.error('Error rejecting module version:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to reject module version' },
      { status: 500 }
    )
  }
}
