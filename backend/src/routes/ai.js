const express = require('express');
const router = express.Router();
const { generateCourseOutline, askAssistant, generateQuiz, recommendCourses } = require('../controllers/aiController');

router.post('/course-generator', generateCourseOutline);
router.post('/chat', askAssistant);
router.post('/quiz-generator', generateQuiz);
router.post('/recommend', recommendCourses);

module.exports = router;
