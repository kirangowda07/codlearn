const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Check if courses table exists and has data
    const courseCount = await prisma.course.count();
    console.log(`📚 Found ${courseCount} courses in the database`);
    
    if (courseCount > 0) {
      const courses = await prisma.course.findMany({
        take: 3,
        include: {
          instructor: {
            select: { name: true }
          }
        }
      });
      console.log('Sample courses:', courses);
    } else {
      console.log('⚠️ No courses found. You may need to seed the database.');
    }
    
  } catch (error) {
    console.error('❌ Database error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
