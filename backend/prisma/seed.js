const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Clearing database...');
  await prisma.review.deleteMany({});
  await prisma.enrollment.deleteMany({});
  await prisma.lessonProgress.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.quiz.deleteMany({});
  await prisma.course.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('Seeding users...');
  const instructor = await prisma.user.create({
    data: {
      name: 'Dr. Jane Smith',
      email: 'jane@kodlearn.com',
      password: 'hashedpassword',
      role: 'instructor'
    }
  });

  const student = await prisma.user.create({
    data: {
      name: 'Alex Johnson',
      email: 'alex@example.com',
      password: 'hashedpassword',
      role: 'student'
    }
  });

  const categories = ['Development', 'Design', 'Data Science', 'AI', 'Business', 'Marketing'];
  const titles = [
    'Next.js 14 Mastery', 'Premium UI Design', 'Data Science with Python', 'Generative AI Fundamentals',
    'Advanced React Patterns', 'Modern CSS with Tailwind', 'Node.js Backend Pro', 'Figma for Engineers',
    'Machine Learning A-Z', 'Business Strategy 101', 'Digital Marketing Masterclass', 'Cybersecurity Basics',
    'Rust Programming for Beginners', 'Go for Scalable Systems', 'Docker & Kubernetes', 'Cloud Computing with AWS',
    'Vue.js 3 Composition API', 'Mobile App Development with Expo', 'Unity Game Dev', 'SQL & Database Design',
    'Project Management Hero', 'Soft Skills for Developers', 'Technical Writing Guide', 'Freelancing Blueprint', 'UI Animation with Framer'
  ];

  const thumbnails = [
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee',
    'https://images.unsplash.com/photo-1561070791-2526d30994b5',
    'https://images.unsplash.com/photo-1551288049-bbda48658a7d',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159'
  ];

  console.log('Seeding courses...');
  for (let i = 0; i < titles.length; i++) {
    const course = await prisma.course.create({
      data: {
        title: titles[i],
        description: `This is a comprehensive course on ${titles[i]}. Learn from the best and master these skills to advance your career in ${categories[i % categories.length]}.`,
        price: Math.floor(Math.random() * 4500) + 499,
        category: categories[i % categories.length],
        thumbnail: `${thumbnails[i % thumbnails.length]}?w=800&q=80`,
        instructorId: instructor.id,
        rating: 4 + Math.random(),
        numReviews: Math.floor(Math.random() * 500) + 50,
        lessons: {
          create: [
            { title: 'Introduction & Overview', videoUrl: 'https://www.youtube.com/watch?v=wm5gMKuwSYk', duration: '10:00' },
            { title: 'Setting Up the Environment', videoUrl: 'https://www.youtube.com/watch?v=NgayZAuTiiM', duration: '15:20' },
            { title: 'Core Concepts Part 1', videoUrl: 'https://www.youtube.com/watch?v=FMnnp76u9y8', duration: '20:15' },
            { title: 'Core Concepts Part 2', videoUrl: 'https://www.youtube.com/watch?v=c9Wg6A_9f4U', duration: '18:45' }
          ]
        }
      }
    });

    if (i % 5 === 0) {
      // Enroll some courses for the demo student
      await prisma.enrollment.create({
        data: {
          userId: student.id,
          courseId: course.id,
          progress: Math.floor(Math.random() * 100)
        }
      });
    }

    // Add some mock reviews
    await prisma.review.create({
      data: {
        rating: 5,
        comment: 'Absolutely amazing course!',
        userId: student.id,
        courseId: course.id
      }
    });
  }

  console.log('Database seeded with 25 courses successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
