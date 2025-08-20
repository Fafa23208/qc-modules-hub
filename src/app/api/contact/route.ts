import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { contactSchema } from '@/lib/validations'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    const contact = await prisma.contact.create({
      data,
    })

    // TODO: Send email notification to admin
    // You can implement email sending here using nodemailer or similar

    return NextResponse.json(
      { message: 'Message sent successfully', id: contact.id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating contact message:', error)
    
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
