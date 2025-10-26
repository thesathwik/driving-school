# Email Notifications Setup

This guide explains how to set up email notifications for your driving school booking system.

## Email Flow

1. **When a driver books a lesson** → Instructor receives an email with booking details
2. **When instructor confirms** → Driver receives a confirmation email with details

## Setup Instructions

### 1. Sign up for Resend

1. Go to [resend.com](https://resend.com)
2. Create a free account
3. Verify your email address

### 2. Get Your API Key

1. Log in to your Resend dashboard
2. Go to **API Keys** section
3. Click **Create API Key**
4. Give it a name (e.g., "Driving School Production")
5. Copy the API key (starts with `re_`)

### 3. Add API Key to .env

Update your `.env` file:

```bash
# Replace with your actual Resend API key
RESEND_API_KEY="re_your_actual_api_key_here"

# For testing, use Resend's test email
FROM_EMAIL="onboarding@resend.dev"

# For production, verify your domain and use your email
# FROM_EMAIL="notifications@yourdrivingschool.com"
```

### 4. Verify Your Domain (Production)

For production use with your own domain:

1. Go to **Domains** in Resend dashboard
2. Click **Add Domain**
3. Enter your domain (e.g., `yourdrivingschool.com`)
4. Follow the DNS setup instructions
5. Once verified, update `FROM_EMAIL` in `.env` to your domain email

### 5. Test the System

#### Test Booking Email (to Instructor):
1. Login as a driver
2. Go to Dashboard → Book Lesson
3. Fill in the form and submit
4. Check the instructor's email inbox

#### Test Confirmation Email (to Driver):
1. Login as an instructor
2. Go to Dashboard → Bookings
3. Click "Accept" on a pending booking
4. Check the driver's email inbox

## Email Templates

### Booking Notification (to Instructor)
- Subject: "New Booking Request from [Student Name]"
- Contains: Student details, lesson date/time, location, transmission type, notes
- Color scheme: Blue header (#007AFF)

### Booking Confirmation (to Driver)
- Subject: "Booking Confirmed - Lesson with [Instructor Name]"
- Contains: Lesson details, instructor contact info, rate, important reminders
- Color scheme: Green header (#10B981)

## Resend Free Tier

- **100 emails/day** (free tier)
- **3,000 emails/month** (free tier)
- Upgrade to paid plan if you need more

## Troubleshooting

### Emails not sending?

1. **Check API Key**: Make sure `RESEND_API_KEY` in `.env` is correct
2. **Check Console**: Look for error messages in terminal
3. **Check Spam**: Emails might be in spam folder
4. **Verify Email**: Make sure recipient email addresses are valid

### Email logs show errors?

```bash
# In terminal, you'll see:
✅ Booking notification sent to instructor: instructor@email.com
✅ Confirmation email sent to driver: driver@email.com

# Or errors:
❌ Failed to send email to instructor: [error message]
```

### Want to use a different email service?

You can replace Resend with:
- SendGrid
- AWS SES
- Mailgun
- Postmark

Just update `lib/email.ts` with the new service's SDK.

## Cost Estimate

Based on typical usage:
- 50 bookings/day = ~100 emails/day (1 to instructor + 1 to driver)
- Monthly: ~3,000 emails = **FREE** on Resend
- If you grow beyond that: Resend paid plans start at $20/month for 50k emails

## Security Notes

- ✅ API keys stored in `.env` (not committed to git)
- ✅ `.env` is in `.gitignore`
- ✅ Emails sent from server-side only (secure)
- ✅ No user credentials exposed in emails
- ⚠️ Never commit your `.env` file to version control!

## Support

For issues with:
- **Resend**: Check [Resend Docs](https://resend.com/docs)
- **Email templates**: Edit `lib/email.ts`
- **Booking flow**: Check `app/api/bookings/route.ts`
