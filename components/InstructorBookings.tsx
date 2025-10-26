'use client'

import { useState, useEffect } from 'react'
import styles from './InstructorBookings.module.css'

interface Booking {
  id: string
  date: string
  status: string
  student: {
    name: string
    phone: string | null
    email: string
  }
  duration: number
  suburb: string
  transmission: string
  notes: string | null
}

interface InstructorBookingsProps {
  instructorId: string
}

export default function InstructorBookings({ instructorId }: InstructorBookingsProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all')

  useEffect(() => {
    fetchBookings()
  }, [instructorId])

  const fetchBookings = async () => {
    try {
      const response = await fetch(`/api/bookings?instructorId=${instructorId}`)
      const data = await response.json()
      setBookings(data)
    } catch (err) {
      console.error('Error fetching bookings:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async (bookingId: string, status: string) => {
    try {
      const response = await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, status })
      })

      if (response.ok) {
        fetchBookings() // Refresh the list
      }
    } catch (err) {
      console.error('Error updating booking:', err)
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
        <p>Loading schedule...</p>
      </div>
    )
  }

  const pendingCount = bookings.filter(b => b.status === 'pending').length
  const upcomingCount = bookings.filter(b => {
    const bookingDate = new Date(b.date)
    return b.status === 'confirmed' && bookingDate > new Date()
  }).length

  return (
    <div className={styles.container}>
      {/* Stats */}
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{pendingCount}</div>
          <div className={styles.statLabel}>Pending Requests</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{upcomingCount}</div>
          <div className={styles.statLabel}>Upcoming Lessons</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{bookings.length}</div>
          <div className={styles.statLabel}>Total Bookings</div>
        </div>
      </div>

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
          <span>Your schedule will appear here</span>
        </div>
      ) : (
        <div className={styles.bookingsList}>
          {filteredBookings.map((booking) => (
            <div key={booking.id} className={styles.bookingCard}>
              <div className={styles.bookingHeader}>
                <div className={styles.dateTime}>
                  <h4 className={styles.date}>{formatDate(booking.date)}</h4>
                  <p className={styles.time}>{formatTime(booking.date)} • {booking.duration}h</p>
                </div>
                <span
                  className={styles.status}
                  style={{ backgroundColor: getStatusColor(booking.status) }}
                >
                  {booking.status}
                </span>
              </div>

              <div className={styles.bookingDetails}>
                <div className={styles.student}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="7" r="4" strokeWidth="2"/>
                  </svg>
                  <div>
                    <p className={styles.studentName}>{booking.student.name}</p>
                    <p className={styles.studentInfo}>
                      {booking.suburb} • {booking.transmission}
                    </p>
                  </div>
                </div>

                <div className={styles.contact}>
                  {booking.student.phone && (
                    <a href={`tel:${booking.student.phone}`} className={styles.contactLink}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2"/>
                      </svg>
                      {booking.student.phone}
                    </a>
                  )}
                  <a href={`mailto:${booking.student.email}`} className={styles.contactLink}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2"/>
                      <polyline points="22,6 12,13 2,6" strokeWidth="2"/>
                    </svg>
                    Email
                  </a>
                </div>

                {booking.notes && (
                  <div className={styles.notes}>
                    <p><strong>Notes:</strong> {booking.notes}</p>
                  </div>
                )}
              </div>

              {booking.status === 'pending' && (
                <div className={styles.actions}>
                  <button
                    onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                    className={styles.confirmButton}
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                    className={styles.rejectButton}
                  >
                    Decline
                  </button>
                </div>
              )}

              {booking.status === 'confirmed' && (
                <div className={styles.actions}>
                  <button
                    onClick={() => handleUpdateStatus(booking.id, 'completed')}
                    className={styles.completeButton}
                  >
                    Mark as Completed
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                    className={styles.cancelButton}
                  >
                    Cancel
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
