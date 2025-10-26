'use client'

import { useState } from 'react'
import styles from './AIChatbot.module.css'

interface Message {
  text: string
  isBot: boolean
}

type ConversationState = 'initial' | 'asking_suburb' | 'asking_transmission' | 'asking_date' | 'confirming'

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hi! I'm here to help you find driving instructors and book lessons. What would you like to do?", isBot: true }
  ])
  const [input, setInput] = useState('')
  const [conversationState, setConversationState] = useState<ConversationState>('initial')
  const [bookingData, setBookingData] = useState({
    suburb: '',
    transmission: '',
    testDate: ''
  })

  const quickActions = [
    "Find an instructor",
    "Book a lesson",
    "Check prices",
    "Test preparation"
  ]

  const BRISBANE_SUBURBS = [
    'Albion', 'Annerley', 'Ascot', 'Ashgrove', 'Brisbane City', 'Bulimba', 'Calamvale',
    'Carindale', 'Chermside', 'Clayfield', 'Coorparoo', 'East Brisbane', 'Fortitude Valley',
    'Indooroopilly', 'Kangaroo Point', 'New Farm', 'South Brisbane', 'Sunnybank', 'West End'
  ]

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase().trim()

    // Handle conversation flow states
    if (conversationState === 'asking_suburb') {
      // Check if message contains a suburb
      const foundSuburb = BRISBANE_SUBURBS.find(suburb =>
        msg.includes(suburb.toLowerCase())
      )

      if (foundSuburb || msg.length > 2) {
        setBookingData(prev => ({ ...prev, suburb: foundSuburb || userMessage }))
        setConversationState('asking_transmission')
        return `Great! I found instructors in ${foundSuburb || userMessage}. Do you prefer learning in an automatic or manual transmission vehicle?`
      } else {
        return "I didn't catch that. Could you tell me which Brisbane suburb you're in? For example: Brisbane City, Sunnybank, or Chermside."
      }
    }

    if (conversationState === 'asking_transmission') {
      if (msg.includes('auto') || msg.includes('automatic')) {
        setBookingData(prev => ({ ...prev, transmission: 'Automatic' }))
        setConversationState('asking_date')
        return "Automatic transmission - good choice! Have you already booked your driving test? If yes, what's the date?"
      } else if (msg.includes('manual')) {
        setBookingData(prev => ({ ...prev, transmission: 'Manual' }))
        setConversationState('asking_date')
        return "Manual transmission - excellent! Have you already booked your driving test? If yes, what's the date?"
      } else {
        return "Please choose either 'automatic' or 'manual' transmission."
      }
    }

    if (conversationState === 'asking_date') {
      if (msg.includes('no') || msg.includes('not yet') || msg.includes('haven\'t')) {
        setConversationState('confirming')
        return `Perfect! I can help you find an instructor in ${bookingData.suburb} for ${bookingData.transmission} lessons. You can book your test date later. Would you like me to show you available instructors now?`
      } else {
        setBookingData(prev => ({ ...prev, testDate: userMessage }))
        setConversationState('confirming')
        return `Excellent! I'll find instructors in ${bookingData.suburb} who can prepare you for your ${bookingData.transmission} test on ${userMessage}. Ready to see available instructors?`
      }
    }

    if (conversationState === 'confirming') {
      if (msg.includes('yes') || msg.includes('sure') || msg.includes('ok')) {
        setConversationState('initial')
        return "Great! Based on your preferences, here are some available instructors. You can use the search form above to see more details and book your first lesson. Is there anything else I can help with?"
      } else {
        setConversationState('initial')
        return "No problem! Feel free to use the search form above to find instructors, or ask me if you need any other help."
      }
    }

    // Initial state - handle different intents
    if (msg.includes('find') && msg.includes('instructor')) {
      setConversationState('asking_suburb')
      return "I'd be happy to help you find an instructor! Which suburb in Brisbane are you located in?"
    }

    if (msg.includes('book') && (msg.includes('lesson') || msg.includes('class'))) {
      setConversationState('asking_suburb')
      return "Great! Let's get you booked for a lesson. Which suburb are you in?"
    }

    if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
      return "Our driving lessons start from $60 per hour. We also offer package deals:\n• 5 lessons: $280 (save $20)\n• 10 lessons: $540 (save $60)\n• 20 lessons: $1,000 (save $200)\n\nWould you like to book a lesson?"
    }

    if (msg.includes('test') && (msg.includes('prep') || msg.includes('preparation'))) {
      return "We offer specialized test preparation lessons! These focus on:\n• Queensland road test requirements\n• Practice in the test area\n• Mock tests\n• Last-minute tips\n\nWould you like to find an instructor for test prep?"
    }

    if (msg.includes('auto') || msg.includes('automatic')) {
      setConversationState('asking_suburb')
      return "You're interested in automatic transmission lessons. Which suburb are you in?"
    }

    if (msg.includes('manual')) {
      setConversationState('asking_suburb')
      return "You'd like to learn manual transmission. Which suburb are you in?"
    }

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! I can help you find driving instructors, book lessons, or answer questions about our services. What would you like to know?"
    }

    if (msg.includes('thank')) {
      return "You're welcome! Feel free to ask if you need anything else."
    }

    // Default response
    return "I can help you with:\n• Finding driving instructors in Brisbane\n• Booking lessons\n• Checking prices\n• Test preparation\n\nWhat would you like to do?"
  }

  const handleSend = (messageText?: string) => {
    const textToSend = messageText || input
    if (!textToSend.trim()) return

    // Add user message
    setMessages(prev => [...prev, { text: textToSend, isBot: false }])
    setInput('')

    // Simulate bot response with delay
    setTimeout(() => {
      const botResponse = getBotResponse(textToSend)
      setMessages(prev => [...prev, { text: botResponse, isBot: true }])
    }, 800)
  }

  const handleQuickAction = (action: string) => {
    handleSend(action)
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        className={`${styles.toggleButton} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chat"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={styles.badge}>AI</span>
          </>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.chatHeader}>
            <div className={styles.botAvatar}>
              <span>🤖</span>
            </div>
            <div>
              <h3>Booking Assistant</h3>
              <p className={styles.status}>
                <span className={styles.statusDot}></span>
                Online
              </p>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`${styles.message} ${msg.isBot ? styles.botMessage : styles.userMessage}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className={styles.quickActions}>
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  className={styles.quickAction}
                  onClick={() => handleQuickAction(action)}
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          <div className={styles.inputArea}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className={styles.input}
            />
            <button onClick={() => handleSend()} className={styles.sendButton}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M18 2L9 11M18 2l-7 16-2-7-7-2 16-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
