import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { requireAdmin } from '@/lib/auth'

const prisma = new PrismaClient()

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string; version: string } }
) {
  try {
    // Require admin role
    const user = await requireAdmin(request)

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
        { error: 'Version is already approved' },
        { status: 400 }
      )
    }

    // Approve the version
    const updatedVersion = await prisma.moduleVersion.update({
      where: { id: moduleVersion.id },
      data: {
        isApproved: true,
        reviewerId: user.id,
        publishedAt: new Date(),
      },
    })

    // Make the module public if this is the first approved version
    const approvedVersionsCount = await prisma.moduleVersion.count({
      where: {
        moduleId: moduleVersion.moduleId,
        isApproved: true,
      },
    })

    if (approvedVersionsCount === 1) {
      await prisma.module.update({
        where: { id: moduleVersion.moduleId },
        data: { isPublic: true },
      })
    }

    return NextResponse.json({
      message: 'Version approved successfully',
      version: updatedVersion,
    })
  } catch (error) {
    console.error('Error approving module version:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to approve module version' },
      { status: 500 }
    )
  }
}
