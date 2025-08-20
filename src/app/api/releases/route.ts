import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { releaseListQuerySchema, releaseSchema } from '@/lib/validations'
import { requireAdmin } from '@/lib/auth'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = releaseListQuerySchema.parse({
      channel: searchParams.get('channel') || 'all',
      page: searchParams.get('page') || '1',
      pageSize: searchParams.get('pageSize') || '10',
    })

    const where = query.channel === 'all' ? {} : { channel: query.channel.toUpperCase() as 'STABLE' | 'PRE' }
    
    const [releases, totalCount] = await Promise.all([
      prisma.release.findMany({
        where,
        orderBy: { date: 'desc' },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      prisma.release.count({ where }),
    ])

    return NextResponse.json({
      releases,
      pagination: {
        page: query.page,
        pageSize: query.pageSize,
        totalCount,
        totalPages: Math.ceil(totalCount / query.pageSize),
      },
    })
  } catch (error) {
    console.error('Error fetching releases:', error)
    return NextResponse.json(
      { error: 'Failed to fetch releases' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Require admin role
    await requireAdmin(request)

    const body = await request.json()
    const data = releaseSchema.parse(body)

    const release = await prisma.release.create({
      data: {
        ...data,
        date: new Date(data.date),
        channel: data.channel || 'STABLE',
      },
    })

    return NextResponse.json(release, { status: 201 })
  } catch (error) {
    console.error('Error creating release:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create release' },
      { status: 500 }
    )
  }
}
