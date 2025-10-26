import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getNearbySuburbs } from '@/lib/suburbs'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const suburb = searchParams.get('suburb')
    const transmission = searchParams.get('transmission')

    // Build where clause based on filters
    const where: any = {}

    if (suburb) {
      // Get nearby suburbs to show instructors from surrounding areas
      const nearbySuburbs = getNearbySuburbs(suburb)
      where.suburb = {
        in: nearbySuburbs
      }
    }

    if (transmission && transmission !== 'Both') {
      where.OR = [
        { transmission: transmission },
        { transmission: 'Both' }
      ]
    }

    const instructors = await prisma.instructor.findMany({
      where,
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          }
        },
        reviews: {
          select: {
            rating: true,
            comment: true,
            createdAt: true,
            student: {
              select: {
                name: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: 5
        }
      },
      orderBy: {
        rating: 'desc'
      }
    })

    return NextResponse.json(instructors)
  } catch (error) {
    console.error('Error fetching instructors:', error)
    return NextResponse.json(
      { error: 'Failed to fetch instructors' },
      { status: 500 }
    )
  }
}
