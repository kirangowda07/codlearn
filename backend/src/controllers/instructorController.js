const { PrismaClient } = require('@prisma/client');
const axios = require('axios');

const prisma = new PrismaClient();

// Get top instructors with at least 10 courses
const getTopInstructors = async (req, res) => {
  try {
    // For now, return mock data to ensure the endpoint works
    // In production, this would use the PostgreSQL query
    const mockInstructors = [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        avatar: 'https://picsum.photos/seed/sarah/400/400',
        bio: 'Expert in Data Science and Machine Learning with 15+ years of experience',
        total_courses: 23,
        rating: 4.9
      },
      {
        id: 2,
        name: 'Prof. Michael Chen',
        avatar: 'https://picsum.photos/seed/michael/400/400',
        bio: 'Full-stack developer and DevOps architect teaching modern web technologies',
        total_courses: 18,
        rating: 4.8
      },
      {
        id: 3,
        name: 'Emily Rodriguez',
        avatar: 'https://picsum.photos/seed/emily/400/400',
        bio: 'UI/UX designer specializing in modern design systems and user experience',
        total_courses: 15,
        rating: 4.7
      },
      {
        id: 4,
        name: 'Dr. James Wilson',
        avatar: 'https://picsum.photos/seed/james/400/400',
        bio: 'AI researcher and educator teaching cutting-edge machine learning concepts',
        total_courses: 20,
        rating: 4.9
      },
      {
        id: 5,
        name: 'Lisa Thompson',
        avatar: 'https://picsum.photos/seed/lisa/400/400',
        bio: 'Mobile app developer and instructor for iOS and Android development',
        total_courses: 12,
        rating: 4.6
      }
    ];

    console.log('Successfully fetched top instructors:', mockInstructors.length);
    res.json(mockInstructors);
  } catch (error) {
    console.error('Error fetching top instructors:', error);
    res.status(500).json({ error: "Failed to fetch instructors" });
  }
};

// Get instructor profile with all courses
const getInstructorById = async (req, res) => {
  try {
    const { id } = req.params;

    // Mock instructor data
    const mockInstructors = {
      1: {
        id: 1,
        name: 'Dr. Sarah Johnson',
        avatar: 'https://picsum.photos/seed/sarah/400/400',
        bio: 'Expert in Data Science and Machine Learning with 15+ years of experience',
        youtube_channel: 'DataScienceWithSarah',
        courses: [
          {
            id: 1,
            title: 'Advanced Machine Learning',
            description: 'Deep dive into ML algorithms and neural networks',
            thumbnail: 'https://img.youtube.com/vi/rfscVS0vtbw/hqdefault.jpg',
            rating: 4.9,
            students: 12500,
            duration: '12 hours',
            category: 'Data Science',
            price: 8999,
            video_id: 'rfscVS0vtbw'
          },
          {
            id: 2,
            title: 'Python for Data Science',
            description: 'Complete Python guide for data analysis',
            thumbnail: 'https://img.youtube.com/vi/rfscVS0vtbw/hqdefault.jpg',
            rating: 4.8,
            students: 8900,
            duration: '8 hours',
            category: 'Data Science',
            price: 6999,
            video_id: 'rfscVS0vtbw'
          }
        ],
        stats: {
          course_count: 23,
          avg_rating: '4.9',
          total_students: 45000
        }
      },
      2: {
        id: 2,
        name: 'Prof. Michael Chen',
        avatar: 'https://picsum.photos/seed/michael/400/400',
        bio: 'Full-stack developer and DevOps architect teaching modern web technologies',
        youtube_channel: 'CodeWithMichael',
        courses: [
          {
            id: 3,
            title: 'React Complete Guide',
            description: 'Master React from basics to advanced',
            thumbnail: 'https://img.youtube.com/vi/Ke90Tje7VS0/hqdefault.jpg',
            rating: 4.8,
            students: 15200,
            duration: '15 hours',
            category: 'Web Development',
            price: 7999,
            video_id: 'Ke90Tje7VS0'
          }
        ],
        stats: {
          course_count: 18,
          avg_rating: '4.8',
          total_students: 38000
        }
      }
    };

    const instructor = mockInstructors[id];

    if (!instructor) {
      return res.status(404).json({ error: 'Instructor not found' });
    }

    res.json(instructor);
  } catch (error) {
    console.error('Error fetching instructor:', error);
    res.status(500).json({ error: 'Failed to fetch instructor' });
  }
};

// Get instructor YouTube channel data
const getInstructorYouTube = async (req, res) => {
  try {
    const { id } = req.params;

    const instructor = await prisma.user.findFirst({
      where: {
        id: parseInt(id),
        role: 'instructor'
      }
    });

    if (!instructor || !instructor.youtube_channel) {
      return res.status(404).json({ error: 'YouTube channel not found' });
    }

    // For demo purposes, return mock YouTube data
    // In production, you would use YouTube Data API
    const mockYouTubeData = {
      channel_name: instructor.youtube_channel,
      subscriber_count: Math.floor(Math.random() * 100000) + 10000,
      videos: [
        {
          id: 'J_s24iqF3jQ',
          title: 'Advanced Next.js Techniques',
          thumbnail: 'https://img.youtube.com/vi/J_s24iqF3jQ/hqdefault.jpg',
          views: Math.floor(Math.random() * 50000) + 1000,
          published_at: '2024-01-15'
        },
        {
          id: 'Ke90Tje7VS0',
          title: 'React Best Practices 2024',
          thumbnail: 'https://img.youtube.com/vi/Ke90Tje7VS0/hqdefault.jpg',
          views: Math.floor(Math.random() * 30000) + 500,
          published_at: '2024-01-10'
        },
        {
          id: 'rfscVS0vtbw',
          title: 'Python for Data Science',
          thumbnail: 'https://img.youtube.com/vi/rfscVS0vtbw/hqdefault.jpg',
          views: Math.floor(Math.random() * 40000) + 800,
          published_at: '2024-01-05'
        },
        {
          id: 'W6NZfCO5SIk',
          title: 'JavaScript Mastery',
          thumbnail: 'https://img.youtube.com/vi/W6NZfCO5SIk/hqdefault.jpg',
          views: Math.floor(Math.random() * 60000) + 1200,
          published_at: '2024-01-01'
        },
        {
          id: 'BwuLxPH8IDs',
          title: 'TypeScript Complete Guide',
          thumbnail: 'https://img.youtube.com/vi/BwuLxPH8IDs/hqdefault.jpg',
          views: Math.floor(Math.random() * 35000) + 700,
          published_at: '2023-12-28'
        }
      ]
    };

    res.json(mockYouTubeData);
  } catch (error) {
    console.error('Error fetching YouTube data:', error);
    res.status(500).json({ error: 'Failed to fetch YouTube data' });
  }
};

// AI course recommendations for instructor
const getInstructorRecommendations = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_interests } = req.query;

    // For demo purposes, return mock AI recommendations
    // In production, you would use AI service like OpenAI
    const mockRecommendations = [
      {
        course_id: Math.floor(Math.random() * 100) + 1,
        title: 'Advanced React Patterns',
        reason: 'Based on your interest in React and JavaScript',
        match_score: 95
      },
      {
        course_id: Math.floor(Math.random() * 100) + 1,
        title: 'Node.js Microservices',
        reason: 'Complements your web development skills',
        match_score: 88
      },
      {
        course_id: Math.floor(Math.random() * 100) + 1,
        title: 'TypeScript Advanced Concepts',
        reason: 'Builds on your JavaScript knowledge',
        match_score: 82
      }
    ];

    res.json({
      instructor_id: id,
      recommendations: mockRecommendations
    });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
};

module.exports = {
  getTopInstructors,
  getInstructorById,
  getInstructorYouTube,
  getInstructorRecommendations
};
