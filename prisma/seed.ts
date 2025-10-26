import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create sample users and instructors
  const instructorsData = [
    {
      email: 'sarah.johnson@example.com',
      name: 'Sarah Johnson',
      phone: '0412345678',
      password: 'password123', // In production, this should be hashed!
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Experienced driving instructor with 10+ years in Brisbane.',
          suburb: 'Brisbane City',
          transmission: 'Both',
          rating: 4.9,
          totalLessons: 850,
          yearsExperience: 10,
          hourlyRate: 65,
        }
      }
    },
    {
      email: 'mike.chen@example.com',
      name: 'Mike Chen',
      phone: '0423456789',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Patient and friendly instructor specializing in nervous learners.',
          suburb: 'Fortitude Valley',
          transmission: 'Auto',
          rating: 4.8,
          totalLessons: 720,
          yearsExperience: 8,
          hourlyRate: 60,
        }
      }
    },
    {
      email: 'emma.wilson@example.com',
      name: 'Emma Wilson',
      phone: '0434567890',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Professional driving instructor with excellent pass rates.',
          suburb: 'West End',
          transmission: 'Both',
          rating: 5.0,
          totalLessons: 950,
          yearsExperience: 12,
          hourlyRate: 70,
        }
      }
    },
    {
      email: 'james.brown@example.com',
      name: 'James Brown',
      phone: '0445678901',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Specializing in manual transmission and test preparation.',
          suburb: 'South Brisbane',
          transmission: 'Manual',
          rating: 4.7,
          totalLessons: 680,
          yearsExperience: 7,
          hourlyRate: 60,
        }
      }
    },
    {
      email: 'lisa.martinez@example.com',
      name: 'Lisa Martinez',
      phone: '0456789012',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Friendly instructor with a focus on building confidence.',
          suburb: 'Chermside',
          transmission: 'Auto',
          rating: 4.9,
          totalLessons: 830,
          yearsExperience: 9,
          hourlyRate: 65,
        }
      }
    },
    {
      email: 'david.lee@example.com',
      name: 'David Lee',
      phone: '0467890123',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Experienced in teaching both automatic and manual transmission.',
          suburb: 'Indooroopilly',
          transmission: 'Both',
          rating: 4.8,
          totalLessons: 760,
          yearsExperience: 10,
          hourlyRate: 65,
        }
      }
    },
    {
      email: 'rachel.green@example.com',
      name: 'Rachel Green',
      phone: '0478901234',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Patient and understanding instructor perfect for beginners.',
          suburb: 'Sunnybank',
          transmission: 'Auto',
          rating: 4.9,
          totalLessons: 890,
          yearsExperience: 11,
          hourlyRate: 60,
        }
      }
    },
    {
      email: 'tom.anderson@example.com',
      name: 'Tom Anderson',
      phone: '0489012345',
      password: 'password123',
      role: 'instructor',
      instructor: {
        create: {
          bio: 'Qualified instructor with expertise in both transmission types.',
          suburb: 'Carindale',
          transmission: 'Both',
          rating: 4.7,
          totalLessons: 700,
          yearsExperience: 8,
          hourlyRate: 62,
        }
      }
    },
  ]

  // Create all instructors
  for (const instructorData of instructorsData) {
    await prisma.user.create({
      data: instructorData
    })
  }

  // Create a sample driver
  await prisma.user.create({
    data: {
      email: 'john.driver@example.com',
      name: 'John Driver',
      phone: '0498765432',
      password: 'password123',
      role: 'driver',
    }
  })

  console.log('✅ Database seeded successfully!')
  console.log(`Created ${instructorsData.length} instructors`)
  console.log('Created 1 driver account')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
