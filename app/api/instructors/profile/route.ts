import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const instructor = await prisma.instructor.findUnique({
      where: { userId }
    })

    if (!instructor) {
      return NextResponse.json(
        { error: 'Instructor not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(instructor)
  } catch (error) {
    console.error('Error fetching instructor profile:', error)
    return NextResponse.json(
      { error: 'Failed to fetch instructor profile' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { userId, suburb, transmission, hourlyRate, bio, yearsExperience } = body

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    // Check if instructor profile exists
    const existingInstructor = await prisma.instructor.findUnique({
      where: { userId }
    })

    if (!existingInstructor) {
      // Create instructor profile if it doesn't exist
      const instructor = await prisma.instructor.create({
        data: {
          userId,
          suburb: suburb || 'Sunnybank',
          transmission: transmission || 'Auto',
          hourlyRate: hourlyRate || 60,
          bio: bio || null,
          yearsExperience: yearsExperience || 0
        }
      })

      return NextResponse.json(instructor)
    }

    // Update existing instructor profile
    const instructor = await prisma.instructor.update({
      where: { userId },
      data: {
        ...(suburb && { suburb }),
        ...(transmission && { transmission }),
        ...(hourlyRate && { hourlyRate }),
        ...(bio !== undefined && { bio }),
        ...(yearsExperience !== undefined && { yearsExperience })
      }
    })

    return NextResponse.json(instructor)
  } catch (error) {
    console.error('Error updating instructor profile:', error)
    return NextResponse.json(
      { error: 'Failed to update instructor profile' },
      { status: 500 }
    )
  }
}
