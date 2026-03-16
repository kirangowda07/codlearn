const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getCourses = async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      include: {
        instructor: {
          select: { name: true }
        }
      }
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        lessons: true,
        instructor: {
          select: { name: true, email: true }
        }
      }
    });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createCourse = async (req, res) => {
  try {
    const { title, description, price, category, thumbnail, instructorId } = req.body;
    const course = await prisma.course.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        category,
        thumbnail,
        instructorId
      }
    });
    res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const addLesson = async (req, res) => {
  try {
    const { title, videoUrl, duration, courseId } = req.body;
    const lesson = await prisma.lesson.create({
      data: {
        title,
        videoUrl,
        duration,
        courseId
      }
    });
    res.status(201).json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const enrollCourse = async (req, res) => {
  try {
    const { userId, courseId } = req.body;
    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId
      }
    });
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateProgress = async (req, res) => {
  try {
    const { userId, lessonId, isCompleted, lastWatchedTime } = req.body;
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId }
      },
      update: {
        isCompleted,
        lastWatchedTime
      },
      create: {
        userId,
        lessonId,
        isCompleted,
        lastWatchedTime
      }
    });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  addLesson,
  enrollCourse,
  updateProgress
};
