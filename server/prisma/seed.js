import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10)

  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: adminPassword,
    },
  })

  const eventsData = [
    {
      title: 'Web Development Bootcamp',
      description:
        'Learn HTML, CSS, JavaScript, and React basics to build modern responsive websites from scratch. Hands-on project at the end.',
      date: new Date('2026-01-10'),
      time: '10:00 AM - 4:00 PM',
      venue: 'IIIT Kottayam, Seminar Hall',
    },
    {
      title: 'AI & Machine Learning Workshop',
      description:
        'Introduction to machine learning models, Python libraries (NumPy, Pandas, Scikit-learn), and building a classification model live in class.',
      date: new Date('2026-02-15'),
      time: '9:30 AM - 1:00 PM',
      venue: 'Amrita Vishwa Vidyapeetham, Amritapuri Innovation Center',
    },
    {
      title: 'Cyber Security Awareness Program',
      description:
        'Learn about ethical hacking, phishing attacks, password security, and network protection.',
      date: new Date('2026-03-22'),
      time: '11:00 AM - 3:00 PM',
      venue: 'NIT Trichy, Central Computing Lab',
    },
    {
      title: 'DSA Problem Solving Contest',
      description:
        'Solve coding and data structures problems in C++ or Python. Structure includes stacks, queues, trees, dynamic programming. Prizes for top 3.',
      date: new Date('2026-04-05'),
      time: '10:00 AM - 1:00 PM',
      venue: 'IIIT Kottayam, CSE Dept',
    },
    {
      title: 'Cloud Computing with AWS',
      description:
        'Introduction to EC2, S3, IAM, server deployment, and cloud architecture examples for beginners.',
      date: new Date('2026-04-18'),
      time: '2:00 PM - 6:00 PM',
      venue: 'Online (Google Meet)',
    },
  ]

  // Clear existing events and create fresh ones
  await prisma.event.deleteMany({})

  await prisma.event.createMany({
    data: eventsData,
  })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

