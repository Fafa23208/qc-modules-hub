import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const channel = searchParams.get('channel') || 'stable'

    const release = await prisma.release.findFirst({
      where: {
        channel: channel.toUpperCase() === 'PRE' ? 'PRE' : 'STABLE',
      },
      orderBy: { date: 'desc' },
    })

    if (!release) {
      return NextResponse.json(
        { error: 'No releases found' },
        { status: 404 }
      )
    }

    return NextResponse.json(release)
  } catch (error) {
    console.error('Error fetching latest release:', error)
    return NextResponse.json(
      { error: 'Failed to fetch latest release' },
      { status: 500 }
    )
  }
}
