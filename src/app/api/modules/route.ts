import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, ModuleKind } from '@prisma/client'
import { moduleListQuerySchema, moduleSchema } from '@/lib/validations'
import { requireContributor } from '@/lib/auth'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // 转换null值为undefined以匹配Zod schema
    const queryParams = {
      kind: searchParams.get('kind') || undefined,
      query: searchParams.get('query') || undefined,
      tags: searchParams.get('tags') || undefined,
      engine: searchParams.get('engine') || undefined,
      language: searchParams.get('language') || undefined,
      sort: searchParams.get('sort') || 'downloads',
      order: searchParams.get('order') || 'desc',
      page: searchParams.get('page') || '1',
      pageSize: searchParams.get('pageSize') || '20',
    }
    
    const query = moduleListQuerySchema.parse(queryParams)

    // Build where clause
    const where: any = {
      isPublic: true,
    }

    if (query.kind) {
      where.kind = query.kind.toUpperCase() as ModuleKind
    }

    if (query.query) {
      where.OR = [
        { name: { contains: query.query, mode: 'insensitive' } },
        { shortDesc: { contains: query.query, mode: 'insensitive' } },
        { tags: { hasSome: [query.query] } },
      ]
    }

    if (query.tags) {
      const tags = query.tags.split(',').map(tag => tag.trim())
      where.tags = { hasSome: tags }
    }

    if (query.engine) {
      where.supportedEngines = { hasSome: [query.engine] }
    }

    if (query.language) {
      where.language = { equals: query.language, mode: 'insensitive' }
    }

    // Build order by
    const orderBy: any = {}
    switch (query.sort) {
      case 'downloads':
        orderBy.totalDownloads = query.order
        break
      case 'rating':
        orderBy.avgRating = query.order
        break
      case 'updated':
        orderBy.updatedAt = query.order
        break
      case 'name':
        orderBy.name = query.order
        break
      default:
        orderBy.totalDownloads = 'desc'
    }

    const [modules, totalCount] = await Promise.all([
      prisma.module.findMany({
        where,
        include: {
          owner: {
            select: {
              id: true,
              displayName: true,
              email: true,
            },
          },
          versions: {
            where: { isApproved: true },
            orderBy: { publishedAt: 'desc' },
            take: 1,
            select: {
              version: true,
              publishedAt: true,
            },
          },
          _count: {
            select: {
              reviews: true,
              versions: true,
            },
          },
        },
        orderBy,
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
      prisma.module.count({ where }),
    ])

    return NextResponse.json({
      modules,
      pagination: {
        page: query.page,
        pageSize: query.pageSize,
        totalCount,
        totalPages: Math.ceil(totalCount / query.pageSize),
      },
    })
  } catch (error) {
    console.error('Error fetching modules:', error)
    return NextResponse.json(
      { error: 'Failed to fetch modules' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Require contributor role
    const user = await requireContributor(request)

    const body = await request.json()
    const data = moduleSchema.parse(body)

    // Generate slug from name
    const slug = data.name.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')

    // Check if slug already exists
    const existingModule = await prisma.module.findUnique({
      where: { slug },
    })

    if (existingModule) {
      return NextResponse.json(
        { error: 'Module with this name already exists' },
        { status: 409 }
      )
    }

    const module = await prisma.module.create({
      data: {
        ...data,
        slug,
        kind: data.kind as ModuleKind,
        ownerId: user.id,
        isPublic: false, // Modules start as private until first version is approved
      },
      include: {
        owner: {
          select: {
            id: true,
            displayName: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(module, { status: 201 })
  } catch (error) {
    console.error('Error creating module:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create module' },
      { status: 500 }
    )
  }
}
