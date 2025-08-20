import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(
  request: NextRequest,
  { params }: { params: { version: string } }
) {
  try {
    const release = await prisma.release.findUnique({
      where: { version: params.version },
    })

    if (!release) {
      return NextResponse.json(
        { error: 'Release not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(release)
  } catch (error) {
    console.error('Error fetching release:', error)
    return NextResponse.json(
      { error: 'Failed to fetch release' },
      { status: 500 }
    )
  }
}
