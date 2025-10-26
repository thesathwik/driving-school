'use client'

import { useState, useEffect } from 'react'
import styles from './BookingForm.module.css'

const BRISBANE_SUBURBS = [
  'Sunnybank', 'Calamvale', 'Eight Mile Plains', 'Runcorn', 'Macgregor',
  'Robertson', 'Kuraby', 'Stretton', 'Parkinson', 'Algester'
]

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00', '18:00'
]

interface Instructor {
  id: string
  userId: string
  suburb: string
  transmission: string
  rating: number
  totalLessons: number
  hourlyRate: number
  user: {
    name: string
    email: string
    phone: string | null
  }
}

interface BookingFormProps {
  userId: string
}

export default function BookingForm({ userId }: BookingFormProps) {
  const [suburb, setSuburb] = useState('')
  const [transmission, setTransmission] = useState<'Auto' | 'Manual' | ''>('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [selectedInstructor, setSelectedInstructor] = useState('')
  const [instructors, setInstructors] = useState<Instructor[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Fetch instructors when suburb or transmission changes
  useEffect(() => {
    if (suburb || transmission) {
      fetchInstructors()
    }
  }, [suburb, transmission])

  const fetchInstructors = async () => {
    try {
      const params = new URLSearchParams()
      if (suburb) params.append('suburb', suburb)
      if (transmission) params.append('transmission', transmission)

      const response = await fetch(`/api/instructors?${params}`)
      const data = await response.json()
      setInstructors(data)
    } catch (err) {
      console.error('Error fetching instructors:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!suburb || !transmission || !date || !time || !selectedInstructor) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: userId,
          instructorId: selectedInstructor,
          date,
          time,
          status: 'pending'
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create booking')
      }

      setSuccess('Booking request submitted successfully!')

      // Reset form
      setSuburb('')
      setTransmission('')
      setDate('')
      setTime('')
      setSelectedInstructor('')
      setInstructors([])
    } catch (err: any) {
      setError(err.message || 'Failed to create booking')
    } finally {
      setLoading(false)
    }
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {error && (
        <div className={styles.alert} style={{ background: '#FEE2E2', borderColor: '#EF4444', color: '#B91C1C' }}>
          {error}
        </div>
      )}

      {success && (
        <div className={styles.alert} style={{ background: '#D1FAE5', borderColor: '#10B981', color: '#065F46' }}>
          {success}
        </div>
      )}

      <div className={styles.formGrid}>
        {/* Suburb Selection */}
        <div className={styles.formGroup}>
          <label htmlFor="suburb" className={styles.label}>
            Suburb
          </label>
          <select
            id="suburb"
            value={suburb}
            onChange={(e) => setSuburb(e.target.value)}
            className={styles.select}
            required
          >
            <option value="">Select suburb</option>
            {BRISBANE_SUBURBS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Transmission Type */}
        <div className={styles.formGroup}>
          <label htmlFor="transmission" className={styles.label}>
            Transmission
          </label>
          <select
            id="transmission"
            value={transmission}
            onChange={(e) => setTransmission(e.target.value as 'Auto' | 'Manual')}
            className={styles.select}
            required
          >
            <option value="">Select type</option>
            <option value="Auto">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
        </div>

        {/* Date */}
        <div className={styles.formGroup}>
          <label htmlFor="date" className={styles.label}>
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={today}
            className={styles.input}
            required
          />
        </div>

        {/* Time */}
        <div className={styles.formGroup}>
          <label htmlFor="time" className={styles.label}>
            Time
          </label>
          <select
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={styles.select}
            required
          >
            <option value="">Select time</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Instructor Selection */}
      {instructors.length > 0 && (
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Select Instructor ({instructors.length} available)
          </label>
          <div className={styles.instructorList}>
            {instructors.map((instructor) => (
              <div
                key={instructor.id}
                className={`${styles.instructorCard} ${selectedInstructor === instructor.id ? styles.selected : ''}`}
                onClick={() => setSelectedInstructor(instructor.id)}
              >
                <div className={styles.instructorInfo}>
                  <h4 className={styles.instructorName}>{instructor.user.name}</h4>
                  <p className={styles.instructorDetails}>
                    {instructor.suburb} • {instructor.transmission}
                  </p>
                  <div className={styles.instructorMeta}>
                    <span className={styles.rating}>
                      ⭐ {instructor.rating.toFixed(1)}
                    </span>
                    <span className={styles.lessons}>
                      {instructor.totalLessons} lessons
                    </span>
                  </div>
                </div>
                <div className={styles.instructorRate}>
                  ${instructor.hourlyRate}/hr
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {instructors.length === 0 && (suburb || transmission) && (
        <p className={styles.noResults}>
          No instructors found for the selected criteria. Try different options.
        </p>
      )}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={loading || !selectedInstructor}
      >
        {loading ? 'Booking...' : 'Book Lesson'}
      </button>
    </form>
  )
}
