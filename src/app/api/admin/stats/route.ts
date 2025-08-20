import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { requireAdmin } from '@/lib/auth'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    // Require admin role
    await requireAdmin(request)

    // Get basic counts
    const [
      totalModules,
      totalUsers,
      totalDownloads,
      pendingReviews,
      totalReleases,
    ] = await Promise.all([
      prisma.module.count({ where: { isPublic: true } }),
      prisma.user.count(),
      prisma.module.aggregate({
        _sum: { totalDownloads: true },
      }),
      prisma.moduleVersion.count({ where: { isApproved: false } }),
      prisma.release.count(),
    ])

    // Get top modules by downloads
    const topModulesByDownloads = await prisma.module.findMany({
      where: { isPublic: true },
      select: {
        id: true,
        name: true,
        slug: true,
        totalDownloads: true,
        kind: true,
      },
      orderBy: { totalDownloads: 'desc' },
      take: 10,
    })

    // Get recent activity
    const recentVersions = await prisma.moduleVersion.findMany({
      where: { isApproved: true },
      include: {
        module: {
          select: {
            name: true,
            slug: true,
            kind: true,
          },
        },
      },
      orderBy: { publishedAt: 'desc' },
      take: 10,
    })

    // Get modules by kind
    const modulesByKind = await prisma.module.groupBy({
      by: ['kind'],
      where: { isPublic: true },
      _count: { kind: true },
    })

    // Get user roles distribution
    const usersByRole = await prisma.user.groupBy({
      by: ['role'],
      _count: { role: true },
    })

    const stats = {
      overview: {
        totalModules,
        totalUsers,
        totalDownloads: totalDownloads._sum.totalDownloads || 0,
        pendingReviews,
        totalReleases,
      },
      topModules: topModulesByDownloads,
      recentActivity: recentVersions,
      modulesByKind: modulesByKind.map(item => ({
        kind: item.kind,
        count: item._count.kind,
      })),
      usersByRole: usersByRole.map(item => ({
        role: item.role,
        count: item._count.role,
      })),
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
