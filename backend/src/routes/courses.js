const express = require('express');
const router = express.Router();
const { 
  getCourses, 
  getCourseById, 
  createCourse, 
  addLesson,
  enrollCourse,
  updateProgress
} = require('../controllers/courseController');

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/', createCourse);
router.post('/lesson', addLesson);
router.post('/enroll', enrollCourse);
router.post('/progress', updateProgress);

module.exports = router;
