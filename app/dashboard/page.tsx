'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import BookingForm from '@/components/BookingForm'
import MyBookings from '@/components/MyBookings'
import InstructorBookings from '@/components/InstructorBookings'
import InstructorProfile from '@/components/InstructorProfile'
import styles from './page.module.css'

export default function Dashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [driverTab, setDriverTab] = useState<'book' | 'mybookings'>('book')
  const [instructorTab, setInstructorTab] = useState<'bookings' | 'profile'>('bookings')
  const [instructorId, setInstructorId] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
    }

    // Fetch instructor ID if user is an instructor
    if (user && user.role === 'instructor') {
      fetchInstructorId()
    }
  }, [user, loading, router])

  const fetchInstructorId = async () => {
    if (!user) return
    try {
      const response = await fetch(`/api/instructors/profile?userId=${user.id}`)
      const data = await response.json()
      if (data && data.id) {
        setInstructorId(data.id)
      }
    } catch (err) {
      console.error('Error fetching instructor ID:', err)
    }
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo} onClick={() => router.push('/')}>
            <div className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className={styles.logoText}>
              <h1>Driving School</h1>
              <p>Dashboard</p>
            </div>
          </div>

          <div className={styles.userInfo}>
            <span className={styles.userName}>{user.name}</span>
            <span className={styles.userRole}>({user.role})</span>
            <button
              onClick={() => router.push('/')}
              className={styles.homeButton}
            >
              Home
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.container}>
          <h2 className={styles.title}>
            {user.role === 'driver' ? 'Book Your Lesson' : 'Instructor Dashboard'}
          </h2>

          {user.role === 'driver' && (
            <>
              <div className={styles.tabs}>
                <button
                  className={`${styles.tab} ${driverTab === 'book' ? styles.activeTab : ''}`}
                  onClick={() => setDriverTab('book')}
                >
                  Book Lesson
                </button>
                <button
                  className={`${styles.tab} ${driverTab === 'mybookings' ? styles.activeTab : ''}`}
                  onClick={() => setDriverTab('mybookings')}
                >
                  My Bookings
                </button>
              </div>

              <div className={styles.content}>
                {driverTab === 'book' ? (
                  <BookingForm userId={user.id} />
                ) : (
                  <MyBookings userId={user.id} />
                )}
              </div>
            </>
          )}

          {user.role === 'instructor' && (
            <>
              <div className={styles.tabs}>
                <button
                  className={`${styles.tab} ${instructorTab === 'bookings' ? styles.activeTab : ''}`}
                  onClick={() => setInstructorTab('bookings')}
                >
                  Bookings
                </button>
                <button
                  className={`${styles.tab} ${instructorTab === 'profile' ? styles.activeTab : ''}`}
                  onClick={() => setInstructorTab('profile')}
                >
                  Profile
                </button>
              </div>

              <div className={styles.content}>
                {instructorTab === 'bookings' ? (
                  instructorId ? (
                    <InstructorBookings instructorId={instructorId} />
                  ) : (
                    <div className={styles.message}>
                      Loading instructor data...
                    </div>
                  )
                ) : (
                  <InstructorProfile userId={user.id} />
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
