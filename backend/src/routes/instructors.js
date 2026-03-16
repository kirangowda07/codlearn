const express = require('express');
const router = express.Router();
const {
  getTopInstructors,
  getInstructorById,
  getInstructorYouTube,
  getInstructorRecommendations
} = require('../controllers/instructorController');

// GET /api/instructors/top - Get top 10 instructors
router.get('/top', getTopInstructors);

// GET /api/instructors/:id - Get instructor profile with courses
router.get('/:id', getInstructorById);

// GET /api/instructors/:id/youtube - Get instructor YouTube data
router.get('/:id/youtube', getInstructorYouTube);

// GET /api/instructors/:id/recommendations - Get AI recommendations
router.get('/:id/recommendations', getInstructorRecommendations);

module.exports = router;
