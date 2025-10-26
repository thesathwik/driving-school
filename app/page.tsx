'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import AvailabilityChecker from '@/components/AvailabilityChecker'
import LoginModal from '@/components/LoginModal'
// import AIChatbot from '@/components/AIChatbot'
// import InteractiveMap from '@/components/InteractiveMap'
// import GamificationPanel from '@/components/GamificationPanel'
import styles from './page.module.css'

export default function Home() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isDriverLoginOpen, setIsDriverLoginOpen] = useState(false)
  const [isInstructorLoginOpen, setIsInstructorLoginOpen] = useState(false)

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className={styles.logoText}>
              <h1>Driving School</h1>
              <p>Brisbane</p>
            </div>
          </div>

          <nav className={styles.nav}>
            {user ? (
              <>
                <div className={styles.userInfo}>
                  <span className={styles.userName}>{user.name}</span>
                  <span className={styles.userRole}>({user.role})</span>
                </div>
                <button
                  onClick={() => router.push('/dashboard')}
                  className={styles.dashboardButton}
                >
                  Dashboard
                </button>
                <button
                  onClick={logout}
                  className={styles.logoutButton}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsDriverLoginOpen(true)}
                  className={styles.loginButton}
                >
                  Driver Login
                </button>
                <button
                  onClick={() => setIsInstructorLoginOpen(true)}
                  className={`${styles.loginButton} ${styles.instructorButton}`}
                >
                  Instructor Login
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>
            Learn to Drive
          </h2>
          <p className={styles.heroSubtitle}>
            Find experienced driving instructors in Brisbane
          </p>
        </div>
      </section>

      {/* Availability Checker Section */}
      <section className={styles.section}>
        <div className={styles.sectionContent}>
          <AvailabilityChecker />
        </div>
      </section>

      {/* Interactive Map Section - Commented out for now */}
      {/* <section className={styles.section}>
        <div className={styles.sectionContent}>
          <InteractiveMap />
        </div>
      </section> */}

      {/* Gamification Section - Commented out for now */}
      {/* <section className={styles.section}>
        <div className={styles.sectionContent}>
          <GamificationPanel />
        </div>
      </section> */}

      {/* Features Section */}
      <section className={styles.section}>
        <div className={styles.sectionContent}>
          <div className={styles.features}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 28c6.627 0 12-5.373 12-12S22.627 4 16 4 4 9.373 4 16s5.373 12 12 12z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 8v8l4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h4 className={styles.featureTitle}>Flexible Scheduling</h4>
              <p className={styles.featureDesc}>
                Book lessons at times that suit your schedule
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 20a6 6 0 100-12 6 6 0 000 12zM5 28a11 11 0 0122 0"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h4 className={styles.featureTitle}>Experienced Instructors</h4>
              <p className={styles.featureDesc}>
                Learn from qualified professionals
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="10" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M11 10V8a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h4 className={styles.featureTitle}>Auto & Manual</h4>
              <p className={styles.featureDesc}>
                Choose between automatic or manual transmission
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2025 Brisbane Driving School. All rights reserved.</p>
          <div className={styles.footerLinks}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>

      {/* Login Modals */}
      <LoginModal
        isOpen={isDriverLoginOpen}
        onClose={() => setIsDriverLoginOpen(false)}
        userType="driver"
      />
      <LoginModal
        isOpen={isInstructorLoginOpen}
        onClose={() => setIsInstructorLoginOpen(false)}
        userType="instructor"
      />

      {/* AI Chatbot - Commented out for now */}
      {/* <AIChatbot /> */}
    </div>
  )
}
