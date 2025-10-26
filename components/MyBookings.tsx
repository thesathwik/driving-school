'use client'

import { useState, useEffect } from 'react'
import styles from './MyBookings.module.css'

interface Booking {
  id: string
  date: string
  status: string
  instructor: {
    user: {
      name: string
      phone: string | null
      email: string
    }
    suburb: string
    transmission: string
    hourlyRate: number
  }
}

interface MyBookingsProps {
  userId: string
}

export default function MyBookings({ userId }: MyBookingsProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all')

  useEffect(() => {
    fetchBookings()
  }, [userId])

  const fetchBookings = async () => {
    try {
      const response = await fetch(`/api/bookings?studentId=${userId}`)
      const data = await response.json()
      setBookings(data)
    } catch (err) {
      console.error('Error fetching bookings:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) {
      return
    }

    try {
      const response = await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId,
          status: 'cancelled'
        })
      })

      if (response.ok) {
        fetchBookings() // Refresh the list
      }
    } catch (err) {
      console.error('Error cancelling booking:', err)
    }
  }

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#F59E0B'
      case 'confirmed': return '#10B981'
      case 'completed': return '#6B7280'
      case 'cancelled': return '#EF4444'
      default: return '#6B7280'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-AU', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-AU', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading bookings...</p>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      {/* Filter Tabs */}
      <div className={styles.filters}>
        {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((status) => (
          <button
            key={status}
            className={`${styles.filterButton} ${filter === status ? styles.active : ''}`}
            onClick={() => setFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            <span className={styles.count}>
              {status === 'all' ? bookings.length : bookings.filter(b => b.status === status).length}
            </span>
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className={styles.empty}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
            <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2"/>
            <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2"/>
            <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/>
          </svg>
          <p>No bookings found</p>
          <span>Book your first lesson to get started</span>
        </div>
      ) : (
        <div className={styles.bookingsList}>
          {filteredBookings.map((booking) => (
            <div key={booking.id} className={styles.bookingCard}>
              <div className={styles.bookingHeader}>
                <div className={styles.dateTime}>
                  <h4 className={styles.date}>{formatDate(booking.date)}</h4>
                  <p className={styles.time}>{formatTime(booking.date)}</p>
                </div>
                <span
                  className={styles.status}
                  style={{ backgroundColor: getStatusColor(booking.status) }}
                >
                  {booking.status}
                </span>
              </div>

              <div className={styles.bookingDetails}>
                <div className={styles.instructor}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="7" r="4" strokeWidth="2"/>
                  </svg>
                  <div>
                    <p className={styles.instructorName}>{booking.instructor.user.name}</p>
                    <p className={styles.instructorInfo}>
                      {booking.instructor.suburb} • {booking.instructor.transmission}
                    </p>
                  </div>
                </div>

                <div className={styles.contact}>
                  {booking.instructor.user.phone && (
                    <a href={`tel:${booking.instructor.user.phone}`} className={styles.contactLink}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2"/>
                      </svg>
                      {booking.instructor.user.phone}
                    </a>
                  )}
                </div>

                <div className={styles.rate}>
                  ${booking.instructor.hourlyRate}/hr
                </div>
              </div>

              {booking.status === 'pending' && (
                <div className={styles.actions}>
                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    className={styles.cancelButton}
                  >
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
