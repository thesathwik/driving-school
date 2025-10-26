'use client'

import styles from './GamificationPanel.module.css'

interface Achievement {
  id: number
  name: string
  icon: string
  description: string
  unlocked: boolean
  progress: number
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 1, name: "First Lesson", icon: "🎯", description: "Complete your first driving lesson", unlocked: false, progress: 0 },
  { id: 2, name: "Quick Learner", icon: "⚡", description: "Book within 24 hours", unlocked: false, progress: 0 },
  { id: 3, name: "Perfect Score", icon: "💯", description: "Pass your test on first try", unlocked: false, progress: 0 },
  { id: 4, name: "Road Master", icon: "🏆", description: "Complete 10 lessons", unlocked: false, progress: 40 },
]

export default function GamificationPanel() {
  const currentXP = 0
  const level = 1
  const nextLevelXP = 100

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Your Learning Journey</h3>
        <p className={styles.subtitle}>Track your progress and unlock achievements</p>
      </div>

      <div className={styles.grid}>
        {/* XP Progress Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>⚡</span>
            </div>
            <div>
              <h4 className={styles.cardTitle}>Level {level}</h4>
              <p className={styles.cardSubtitle}>Experience Points</p>
            </div>
          </div>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${(currentXP / nextLevelXP) * 100}%` }}
            >
              <div className={styles.progressGlow}></div>
            </div>
          </div>
          <div className={styles.xpLabel}>
            {currentXP} / {nextLevelXP} XP
          </div>
          <div className={styles.earnXp}>
            <span>Earn XP by:</span>
            <div className={styles.xpMethods}>
              <div className={styles.xpMethod}>
                <span>📚</span> Booking lessons
              </div>
              <div className={styles.xpMethod}>
                <span>✅</span> Completing lessons
              </div>
              <div className={styles.xpMethod}>
                <span>🎓</span> Passing tests
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>🏅</span>
            </div>
            <div>
              <h4 className={styles.cardTitle}>Achievements</h4>
              <p className={styles.cardSubtitle}>
                {ACHIEVEMENTS.filter(a => a.unlocked).length} / {ACHIEVEMENTS.length} Unlocked
              </p>
            </div>
          </div>
          <div className={styles.achievements}>
            {ACHIEVEMENTS.map((achievement) => (
              <div
                key={achievement.id}
                className={`${styles.achievement} ${achievement.unlocked ? styles.achievementUnlocked : ''}`}
              >
                <div className={styles.achievementIcon}>
                  {achievement.icon}
                  {achievement.unlocked && (
                    <div className={styles.checkmark}>✓</div>
                  )}
                </div>
                <div className={styles.achievementInfo}>
                  <div className={styles.achievementName}>{achievement.name}</div>
                  <div className={styles.achievementDesc}>{achievement.description}</div>
                  {!achievement.unlocked && achievement.progress > 0 && (
                    <div className={styles.miniProgress}>
                      <div
                        className={styles.miniProgressFill}
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>📊</span>
            </div>
            <div>
              <h4 className={styles.cardTitle}>Your Stats</h4>
              <p className={styles.cardSubtitle}>Performance overview</p>
            </div>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.statValue}>0</div>
              <div className={styles.statLabel}>Lessons Booked</div>
              <div className={styles.statBadge}>+5 XP each</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>0</div>
              <div className={styles.statLabel}>Lessons Completed</div>
              <div className={styles.statBadge}>+10 XP each</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>0</div>
              <div className={styles.statLabel}>Practice Hours</div>
              <div className={styles.statBadge}>+2 XP/hour</div>
            </div>
          </div>
        </div>

        {/* Leaderboard Preview */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>🎖️</span>
            </div>
            <div>
              <h4 className={styles.cardTitle}>This Month's Top Learners</h4>
              <p className={styles.cardSubtitle}>See where you rank</p>
            </div>
          </div>
          <div className={styles.leaderboard}>
            {[
              { rank: 1, name: "Alex M.", xp: 850, lessons: 12 },
              { rank: 2, name: "Sarah K.", xp: 720, lessons: 10 },
              { rank: 3, name: "John D.", xp: 680, lessons: 9 },
            ].map((entry) => (
              <div key={entry.rank} className={styles.leaderboardEntry}>
                <div className={styles.rank}>
                  {entry.rank === 1 ? "🥇" : entry.rank === 2 ? "🥈" : "🥉"}
                </div>
                <div className={styles.leaderboardInfo}>
                  <div className={styles.leaderboardName}>{entry.name}</div>
                  <div className={styles.leaderboardStats}>
                    {entry.lessons} lessons • {entry.xp} XP
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
