'use client'

import { useState, useEffect } from 'react'
import styles from './InstructorProfile.module.css'

const BRISBANE_SUBURBS = [
  'Sunnybank', 'Calamvale', 'Eight Mile Plains', 'Runcorn', 'Macgregor',
  'Robertson', 'Kuraby', 'Stretton', 'Parkinson', 'Algester'
]

interface InstructorData {
  id: string
  suburb: string
  transmission: string
  hourlyRate: number
  bio: string | null
  yearsExperience: number
  rating: number
  totalLessons: number
}

interface InstructorProfileProps {
  userId: string
}

export default function InstructorProfile({ userId }: InstructorProfileProps) {
  const [profile, setProfile] = useState<InstructorData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    suburb: '',
    transmission: '',
    hourlyRate: 60,
    bio: '',
    yearsExperience: 0
  })

  useEffect(() => {
    fetchProfile()
  }, [userId])

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/instructors/profile?userId=${userId}`)
      const data = await response.json()

      if (data) {
        setProfile(data)
        setFormData({
          suburb: data.suburb,
          transmission: data.transmission,
          hourlyRate: data.hourlyRate,
          bio: data.bio || '',
          yearsExperience: data.yearsExperience
        })
      }
    } catch (err) {
      console.error('Error fetching profile:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const response = await fetch('/api/instructors/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          ...formData
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update profile')
      }

      setSuccess('Profile updated successfully!')
      fetchProfile()
    } catch (err: any) {
      setError(err.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading profile...</p>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Instructor Profile</h3>
        {profile && (
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>⭐ {profile.rating.toFixed(1)}</span>
              <span className={styles.statLabel}>Rating</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{profile.totalLessons}</span>
              <span className={styles.statLabel}>Total Lessons</span>
            </div>
          </div>
        )}
      </div>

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

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="suburb" className={styles.label}>
              Suburb
            </label>
            <select
              id="suburb"
              value={formData.suburb}
              onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
              className={styles.select}
              required
            >
              <option value="">Select suburb</option>
              {BRISBANE_SUBURBS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="transmission" className={styles.label}>
              Transmission
            </label>
            <select
              id="transmission"
              value={formData.transmission}
              onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
              className={styles.select}
              required
            >
              <option value="">Select type</option>
              <option value="Auto">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Both">Both</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="hourlyRate" className={styles.label}>
              Hourly Rate ($)
            </label>
            <input
              type="number"
              id="hourlyRate"
              value={formData.hourlyRate}
              onChange={(e) => setFormData({ ...formData, hourlyRate: parseFloat(e.target.value) })}
              className={styles.input}
              min="40"
              max="200"
              step="5"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="yearsExperience" className={styles.label}>
              Years of Experience
            </label>
            <input
              type="number"
              id="yearsExperience"
              value={formData.yearsExperience}
              onChange={(e) => setFormData({ ...formData, yearsExperience: parseInt(e.target.value) })}
              className={styles.input}
              min="0"
              max="50"
              required
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="bio" className={styles.label}>
            Bio
          </label>
          <textarea
            id="bio"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className={styles.textarea}
            rows={4}
            placeholder="Tell students about yourself, your teaching style, and experience..."
          />
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
