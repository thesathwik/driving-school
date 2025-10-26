import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendBookingNotificationToInstructor, sendBookingConfirmationToDriver } from '@/lib/email'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentId, instructorId, date, time, duration, testDate, notes } = body

    // Validate required fields
    if (!studentId || !instructorId || !date || !time) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get instructor details for suburb and transmission
    const instructor = await prisma.instructor.findUnique({
      where: { id: instructorId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        }
      }
    })

    if (!instructor) {
      return NextResponse.json(
        { error: 'Instructor not found' },
        { status: 404 }
      )
    }

    // Get student details
    const student = await prisma.user.findUnique({
      where: { id: studentId },
      select: {
        name: true,
        email: true,
        phone: true
      }
    })

    if (!student) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      )
    }

    // Combine date and time into a DateTime
    const dateTimeString = `${date}T${time}:00.000Z`

    // Create the booking
    const booking = await prisma.booking.create({
      data: {
        studentId,
        instructorId,
        date: new Date(dateTimeString),
        duration: duration || 1, // Default to 1 hour
        suburb: instructor.suburb,
        transmission: instructor.transmission,
        testDate,
        notes,
        status: 'pending'
      },
      include: {
        student: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        },
        instructor: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
                phone: true
              }
            }
          }
        }
      }
    })

    // Send email notification to instructor
    await sendBookingNotificationToInstructor({
      instructorEmail: instructor.user.email,
      instructorName: instructor.user.name,
      studentName: student.name,
      studentEmail: student.email,
      studentPhone: student.phone,
      date,
      time,
      suburb: instructor.suburb,
      transmission: instructor.transmission,
      notes: notes || null
    })

    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const instructorId = searchParams.get('instructorId')

    const where: any = {}

    if (studentId) {
      where.studentId = studentId
    }

    if (instructorId) {
      where.instructorId = instructorId
    }

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        student: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        },
        instructor: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
                phone: true
              }
            }
          }
        }
      },
      orderBy: {
        date: 'desc'
      }
    })

    return NextResponse.json(bookings)
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { bookingId, status } = body

    // Validate required fields
    if (!bookingId || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled']
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      )
    }

    // Update the booking
    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status },
      include: {
        student: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        },
        instructor: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
                phone: true
              }
            }
          }
        }
      }
    })

    // Send confirmation email to driver if booking is confirmed
    if (status === 'confirmed') {
      const bookingDate = new Date(booking.date)
      const dateStr = bookingDate.toLocaleDateString('en-AU', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      const timeStr = bookingDate.toLocaleTimeString('en-AU', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })

      await sendBookingConfirmationToDriver({
        driverEmail: booking.student.email,
        driverName: booking.student.name,
        instructorName: booking.instructor.user.name,
        instructorPhone: booking.instructor.user.phone,
        instructorEmail: booking.instructor.user.email,
        date: dateStr,
        time: timeStr,
        suburb: booking.suburb,
        transmission: booking.transmission,
        hourlyRate: booking.instructor.hourlyRate
      })
    }

    return NextResponse.json(booking)
  } catch (error) {
    console.error('Error updating booking:', error)
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    )
  }
}
