'use client'

import { useState } from 'react'
import styles from './InteractiveMap.module.css'

interface InstructorLocation {
  id: number
  name: string
  area: string
  rating: number
  lessons: number
  transmission: string[]
  x: number
  y: number
}

const INSTRUCTORS: InstructorLocation[] = [
  { id: 1, name: "Sarah Johnson", area: "Brisbane City", rating: 4.9, lessons: 850, transmission: ["Auto", "Manual"], x: 50, y: 45 },
  { id: 2, name: "Mike Chen", area: "Fortitude Valley", rating: 4.8, lessons: 720, transmission: ["Auto"], x: 55, y: 42 },
  { id: 3, name: "Emma Wilson", area: "West End", rating: 5.0, lessons: 950, transmission: ["Auto", "Manual"], x: 45, y: 50 },
  { id: 4, name: "James Brown", area: "South Brisbane", rating: 4.7, lessons: 680, transmission: ["Manual"], x: 52, y: 48 },
  { id: 5, name: "Lisa Martinez", area: "Chermside", rating: 4.9, lessons: 830, transmission: ["Auto"], x: 52, y: 30 },
  { id: 6, name: "David Lee", area: "Indooroopilly", rating: 4.8, lessons: 760, transmission: ["Auto", "Manual"], x: 35, y: 48 },
  { id: 7, name: "Rachel Green", area: "Sunnybank", rating: 4.9, lessons: 890, transmission: ["Auto"], x: 48, y: 60 },
  { id: 8, name: "Tom Anderson", area: "Carindale", rating: 4.7, lessons: 700, transmission: ["Auto", "Manual"], x: 62, y: 52 },
]

export default function InteractiveMap() {
  const [selectedInstructor, setSelectedInstructor] = useState<InstructorLocation | null>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Find Instructors Near You</h3>
        <p className={styles.subtitle}>Click on a pin to view instructor details</p>
      </div>

      <div className={styles.mapWrapper}>
        <div className={styles.map}>
          {/* Map Background */}
          <div className={styles.mapGrid}>
            <div className={styles.gridLine} style={{top: '33%'}}></div>
            <div className={styles.gridLine} style={{top: '66%'}}></div>
            <div className={styles.gridLine} style={{left: '33%', width: '1px', height: '100%'}}></div>
            <div className={styles.gridLine} style={{left: '66%', width: '1px', height: '100%'}}></div>
          </div>

          {/* Area Labels */}
          <div className={styles.areaLabel} style={{top: '20%', left: '50%'}}>North Brisbane</div>
          <div className={styles.areaLabel} style={{top: '45%', left: '30%'}}>West</div>
          <div className={styles.areaLabel} style={{top: '45%', left: '50%'}}>CBD</div>
          <div className={styles.areaLabel} style={{top: '45%', left: '70%'}}>East</div>
          <div className={styles.areaLabel} style={{top: '70%', left: '50%'}}>South Brisbane</div>

          {/* Instructor Pins */}
          {INSTRUCTORS.map((instructor) => (
            <button
              key={instructor.id}
              className={`${styles.pin} ${hoveredId === instructor.id ? styles.pinHovered : ''} ${selectedInstructor?.id === instructor.id ? styles.pinActive : ''}`}
              style={{ top: `${instructor.y}%`, left: `${instructor.x}%` }}
              onClick={() => setSelectedInstructor(instructor)}
              onMouseEnter={() => setHoveredId(instructor.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className={styles.pinIcon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 2C10.477 2 6 6.477 6 12c0 7 10 18 10 18s10-11 10-18c0-5.523-4.477-10-10-10z"
                    fill="currentColor"
                  />
                  <circle cx="16" cy="12" r="3" fill="white" />
                </svg>
              </div>
              <div className={styles.pinLabel}>{instructor.area}</div>
            </button>
          ))}
        </div>

        {/* Instructor Card */}
        {selectedInstructor && (
          <div className={styles.instructorCard}>
            <button
              className={styles.closeCard}
              onClick={() => setSelectedInstructor(null)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <div className={styles.cardHeader}>
              <div className={styles.avatar}>
                {selectedInstructor.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 className={styles.instructorName}>{selectedInstructor.name}</h4>
                <p className={styles.instructorArea}>{selectedInstructor.area}</p>
              </div>
            </div>

            <div className={styles.cardStats}>
              <div className={styles.stat}>
                <div className={styles.statIcon}>⭐</div>
                <div>
                  <div className={styles.statValue}>{selectedInstructor.rating}</div>
                  <div className={styles.statLabel}>Rating</div>
                </div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statIcon}>🎓</div>
                <div>
                  <div className={styles.statValue}>{selectedInstructor.lessons}</div>
                  <div className={styles.statLabel}>Lessons</div>
                </div>
              </div>
            </div>

            <div className={styles.transmission}>
              <span className={styles.transmissionLabel}>Available:</span>
              {selectedInstructor.transmission.map((t, idx) => (
                <span key={idx} className={styles.badge}>{t}</span>
              ))}
            </div>

            <button className={styles.bookButton}>
              Book Lesson
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={styles.legendPin} style={{background: 'var(--primary-gradient)'}}>📍</div>
          <span>Available Instructors</span>
        </div>
        <div className={styles.legendItem}>
          <div className={styles.legendPin} style={{background: 'var(--success-gradient)'}}>⭐</div>
          <span>Top Rated (4.9+)</span>
        </div>
      </div>
    </div>
  )
}
