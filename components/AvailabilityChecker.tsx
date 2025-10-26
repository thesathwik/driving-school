'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { BRISBANE_SUBURBS, getProximity } from '@/lib/suburbs'
import styles from './AvailabilityChecker.module.css'

interface Instructor {
  id: string
  userId: string
  suburb: string
  transmission: string
  rating: number
  totalLessons: number
  hourlyRate: number
  yearsExperience: number
  user: {
    name: string
    email: string
  }
}

type SortOption = 'rating' | 'price-low' | 'price-high' | 'experience'

export default function AvailabilityChecker() {
  const { user } = useAuth()
  const router = useRouter()
  const [location, setLocation] = useState('')
  const [transmission, setTransmission] = useState('Auto')
  const [testDate, setTestDate] = useState('')
  const [instructors, setInstructors] = useState<Instructor[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('rating')

  const handleSearch = async () => {
    if (!location || !transmission) {
      alert('Please select location and transmission type')
      return
    }

    setLoading(true)
    setSearched(true)

    try {
      const params = new URLSearchParams()
      params.append('suburb', location)
      params.append('transmission', transmission)

      const response = await fetch(`/api/instructors?${params}`)
      const data = await response.json()
      setInstructors(data)
    } catch (err) {
      console.error('Error fetching instructors:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleBookNow = (instructorId: string) => {
    if (!user) {
      alert('Please login as a driver to book lessons')
      return
    }

    if (user.role !== 'driver') {
      alert('Only drivers can book lessons')
      return
    }

    router.push('/dashboard')
  }

  const sortedInstructors = [...instructors].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating
      case 'price-low':
        return a.hourlyRate - b.hourlyRate
      case 'price-high':
        return b.hourlyRate - a.hourlyRate
      case 'experience':
        return b.totalLessons - a.totalLessons
      default:
        return 0
    }
  })

  const minPrice = instructors.length > 0
    ? Math.min(...instructors.map(i => i.hourlyRate))
    : 0

  return (
    <div className={styles.wrapper}>
      {/* Search Form */}
      <div className={styles.container}>
        <div className={styles.formGroup}>
          <label htmlFor="location" className={styles.label}>
            Pick-up Location <span className={styles.required}>*</span>
          </label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={styles.select}
          >
            <option value="">Enter your suburb</option>
            {BRISBANE_SUBURBS.map((suburb) => (
              <option key={suburb} value={suburb}>
                {suburb}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="transmission" className={styles.label}>
            Transmission <span className={styles.required}>*</span>
          </label>
          <select
            id="transmission"
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            className={styles.select}
          >
            <option value="Auto">Auto</option>
            <option value="Manual">Manual</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="testDate" className={styles.label}>
            Test pre-booked?
          </label>
          <input
            type="date"
            id="testDate"
            value={testDate}
            onChange={(e) => setTestDate(e.target.value)}
            className={styles.dateInput}
            placeholder="Select date"
          />
        </div>

        <button onClick={handleSearch} className={styles.searchButton} disabled={loading}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Results Section */}
      {searched && (
        <div className={styles.results}>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Finding instructors...</p>
            </div>
          ) : (
            <>
              {/* Results Header */}
              {instructors.length > 0 && (
                <div className={styles.resultsHeader}>
                  <div className={styles.resultsInfo}>
                    <h3 className={styles.resultsTitle}>
                      {instructors.length} {transmission} Instructor{instructors.length !== 1 ? 's' : ''} Available
                    </h3>
                    <p className={styles.resultsSubtitle}>
                      from ${minPrice.toFixed(2)}/hr
                    </p>
                  </div>

                  {/* Sort Options */}
                  <div className={styles.sortButtons}>
                    <button
                      className={`${styles.sortButton} ${sortBy === 'rating' ? styles.active : ''}`}
                      onClick={() => setSortBy('rating')}
                    >
                      ⭐ Highest Rated
                    </button>
                    <button
                      className={`${styles.sortButton} ${sortBy === 'price-low' ? styles.active : ''}`}
                      onClick={() => setSortBy('price-low')}
                    >
                      💰 Lowest Price
                    </button>
                    <button
                      className={`${styles.sortButton} ${sortBy === 'experience' ? styles.active : ''}`}
                      onClick={() => setSortBy('experience')}
                    >
                      📚 Most Experience
                    </button>
                  </div>
                </div>
              )}

              {/* Instructor Cards */}
              {instructors.length === 0 ? (
                <div className={styles.noResults}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" strokeWidth="2"/>
                    <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <h4>No instructors found</h4>
                  <p>Try searching in a different suburb or with different preferences</p>
                </div>
              ) : (
                <div className={styles.instructorGrid}>
                  {sortedInstructors.map((instructor) => (
                    <div key={instructor.id} className={styles.instructorCard}>
                      <div className={styles.cardHeader}>
                        <div className={styles.instructorAvatar}>
                          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round"/>
                            <circle cx="12" cy="7" r="4" strokeWidth="2"/>
                          </svg>
                        </div>
                        <div className={styles.carBadge}>
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M5 17h14v2H5v-2zm14-9H5a2 2 0 0 0-2 2v4h18v-4a2 2 0 0 0-2-2z" strokeWidth="2"/>
                            <circle cx="7" cy="19" r="2" strokeWidth="2"/>
                            <circle cx="17" cy="19" r="2" strokeWidth="2"/>
                          </svg>
                          <span>{instructor.transmission}</span>
                        </div>
                      </div>

                      <h4 className={styles.instructorName}>{instructor.user.name}</h4>

                      <div className={styles.instructorRating}>
                        <span className={styles.stars}>⭐ {instructor.rating.toFixed(1)}</span>
                        <span className={styles.ratingCount}>
                          · {instructor.totalLessons} Lessons
                        </span>
                      </div>

                      <div className={styles.instructorDetails}>
                        <span className={styles.suburbBadge}>
                          {getProximity(location, instructor.suburb) === 'exact' ? (
                            <span className={styles.exactMatch}>📍 {instructor.suburb}</span>
                          ) : (
                            <span className={styles.nearby}>{instructor.suburb}</span>
                          )}
                        </span>
                        <span>•</span>
                        <span>{instructor.yearsExperience} years exp</span>
                      </div>

                      <div className={styles.instructorPrice}>
                        ${instructor.hourlyRate.toFixed(2)}/hr
                      </div>

                      <button
                        onClick={() => handleBookNow(instructor.id)}
                        className={styles.bookButton}
                      >
                        Book Online Now
                      </button>

                      <div className={styles.cardActions}>
                        <button className={styles.actionButton}>View Profile</button>
                        <button className={styles.actionButton}>Availability</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
