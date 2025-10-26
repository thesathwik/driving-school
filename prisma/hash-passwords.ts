import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🔒 Hashing existing passwords...')

  // Get all users
  const users = await prisma.user.findMany()

  for (const user of users) {
    // Check if password is already hashed (bcrypt hashes start with $2a$ or $2b$)
    if (user.password.startsWith('$2')) {
      console.log(`✓ Password already hashed for ${user.email}`)
      continue
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(user.password, 10)

    // Update the user
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    })

    console.log(`✓ Hashed password for ${user.email}`)
  }

  console.log('✅ All passwords hashed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error hashing passwords:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
