import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM_EMAIL = process.env.FROM_EMAIL || 'onboarding@resend.dev'

// Email template for instructor when new booking is created
export async function sendBookingNotificationToInstructor({
  instructorEmail,
  instructorName,
  studentName,
  studentEmail,
  studentPhone,
  date,
  time,
  suburb,
  transmission,
  notes
}: {
  instructorEmail: string
  instructorName: string
  studentName: string
  studentEmail: string
  studentPhone: string | null
  date: string
  time: string
  suburb: string
  transmission: string
  notes: string | null
}) {
  const subject = `New Booking Request from ${studentName}`

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1D1D1F; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #007AFF; color: white; padding: 30px 20px; border-radius: 8px 8px 0 0; }
          .content { background: #F5F5F7; padding: 30px 20px; }
          .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .detail-row { display: flex; padding: 10px 0; border-bottom: 1px solid #D2D2D7; }
          .detail-label { font-weight: 600; min-width: 120px; color: #86868B; }
          .detail-value { color: #1D1D1F; }
          .footer { text-align: center; padding: 20px; color: #86868B; font-size: 14px; }
          .button { background: #007AFF; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">New Booking Request</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">You have received a new driving lesson booking</p>
          </div>

          <div class="content">
            <p>Hi ${instructorName},</p>
            <p>A student has requested to book a driving lesson with you. Please review the details below:</p>

            <div class="booking-details">
              <h3 style="margin-top: 0; color: #007AFF;">Student Information</h3>
              <div class="detail-row">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${studentName}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${studentEmail}</span>
              </div>
              ${studentPhone ? `
              <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${studentPhone}</span>
              </div>
              ` : ''}

              <h3 style="margin-top: 20px; color: #007AFF;">Lesson Details</h3>
              <div class="detail-row">
                <span class="detail-label">Date & Time:</span>
                <span class="detail-value">${date} at ${time}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Location:</span>
                <span class="detail-value">${suburb}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Transmission:</span>
                <span class="detail-value">${transmission}</span>
              </div>
              ${notes ? `
              <div class="detail-row">
                <span class="detail-label">Notes:</span>
                <span class="detail-value">${notes}</span>
              </div>
              ` : ''}
            </div>

            <p>Please log in to your dashboard to accept or decline this booking request.</p>
          </div>

          <div class="footer">
            <p>Brisbane Driving School</p>
            <p style="font-size: 12px; margin-top: 10px;">This is an automated notification. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: instructorEmail,
      subject,
      html
    })

    console.log('✅ Booking notification sent to instructor:', instructorEmail)
    return data
  } catch (error) {
    console.error('❌ Failed to send email to instructor:', error)
    // Don't throw error - we don't want to fail the booking if email fails
    return null
  }
}

// Email template for driver when booking is confirmed
export async function sendBookingConfirmationToDriver({
  driverEmail,
  driverName,
  instructorName,
  instructorPhone,
  instructorEmail,
  date,
  time,
  suburb,
  transmission,
  hourlyRate
}: {
  driverEmail: string
  driverName: string
  instructorName: string
  instructorPhone: string | null
  instructorEmail: string
  date: string
  time: string
  suburb: string
  transmission: string
  hourlyRate: number
}) {
  const subject = `Booking Confirmed - Lesson with ${instructorName}`

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1D1D1F; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10B981; color: white; padding: 30px 20px; border-radius: 8px 8px 0 0; }
          .content { background: #F5F5F7; padding: 30px 20px; }
          .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .detail-row { display: flex; padding: 10px 0; border-bottom: 1px solid #D2D2D7; }
          .detail-label { font-weight: 600; min-width: 120px; color: #86868B; }
          .detail-value { color: #1D1D1F; }
          .footer { text-align: center; padding: 20px; color: #86868B; font-size: 14px; }
          .success-badge { background: #10B981; color: white; padding: 6px 12px; border-radius: 20px; font-size: 14px; display: inline-block; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">✓ Booking Confirmed!</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Your driving lesson has been confirmed</p>
          </div>

          <div class="content">
            <p>Hi ${driverName},</p>
            <p>Great news! Your instructor has confirmed your driving lesson booking.</p>

            <div class="booking-details">
              <h3 style="margin-top: 0; color: #10B981;">Lesson Details</h3>
              <div class="detail-row">
                <span class="detail-label">Date & Time:</span>
                <span class="detail-value">${date} at ${time}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Location:</span>
                <span class="detail-value">${suburb}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Transmission:</span>
                <span class="detail-value">${transmission}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Rate:</span>
                <span class="detail-value">$${hourlyRate.toFixed(2)}/hour</span>
              </div>

              <h3 style="margin-top: 20px; color: #10B981;">Instructor Contact</h3>
              <div class="detail-row">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${instructorName}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${instructorEmail}</span>
              </div>
              ${instructorPhone ? `
              <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${instructorPhone}</span>
              </div>
              ` : ''}
            </div>

            <p><strong>Important:</strong> Please arrive 5 minutes early and bring your learner's permit.</p>
            <p>If you need to reschedule or cancel, please log in to your dashboard or contact your instructor directly.</p>
          </div>

          <div class="footer">
            <p>Brisbane Driving School</p>
            <p style="font-size: 12px; margin-top: 10px;">This is an automated notification. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: driverEmail,
      subject,
      html
    })

    console.log('✅ Confirmation email sent to driver:', driverEmail)
    return data
  } catch (error) {
    console.error('❌ Failed to send confirmation email to driver:', error)
    return null
  }
}
