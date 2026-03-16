const OpenAI = require('openai');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateCourseOutline = async (req, res) => {
  try {
    const { topic } = req.body;

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your_openai_api_key')) {
      return res.json({
        title: `${topic} Masterclass`,
        description: `This is a comprehensive course covering the fundamentals and advanced topics of ${topic}.`,
        lessons: [
          'Introduction to ' + topic,
          'Core Concepts Overview',
          'Practical Implementations',
          'Advanced Techniques',
          'Final Project & Wrap-up'
        ]
      });
    }

    const prompt = `Generate a course title, description, and detailed lesson outline for a course on: ${topic}. Format as JSON with keys: title, description, lessons (array of strings).`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    const parseAIResponse = (content) => {
      try {
        const cleanContent = content.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanContent);
      } catch (e) {
        return null;
      }
    };

    const parsedData = parseAIResponse(response.choices[0].message.content);
    if (parsedData) {
      res.json(parsedData);
    } else {
      res.json({ title: topic, description: "Detailed outline unavailable", lessons: [topic + " Basics"] });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'AI Generation failed' });
  }
};

const askAssistant = async (req, res) => {
  try {
    const { question, lessonTitle, context } = req.body;

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your_openai_api_key')) {
      return res.json({ answer: "I'm currently in basic mode. GPT services are unavailable, but I can tell you that " + question + " is a great localized query!" });
    }

    const prompt = `You are an AI learning assistant for KODLEARN. A student is asking a question about the lesson "${lessonTitle}". Context: ${context}. Question: ${question}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({ answer: response.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ message: 'AI failed to respond' });
  }
};

const generateQuiz = async (req, res) => {
  try {
    const { courseId, lessonId, content } = req.body;

    let quizData;
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your_openai_api_key')) {
      quizData = {
        questions: [
          { question: "What is the main topic of this lesson?", options: ["Option A", "Option B", "Option C", "Option D"], answer: 0 },
          { question: "Which concept was emphasized the most?", options: ["Concept X", "Concept Y", "Concept Z", "None"], answer: 1 }
        ]
      };
    } else {
      const prompt = `Generate 5 multiple choice questions based on this content: ${content}. Format as JSON with key "questions" which is an array of objects {question, options (array of 4), answer (index)}.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      try {
        const cleanContent = content.replace(/```json|```/g, '').trim();
        quizData = JSON.parse(cleanContent);
      } catch (parseError) {
        console.error('Quiz Parse Error:', parseError);
        quizData = { questions: [] };
      }
    }
    
    const quiz = await prisma.quiz.create({
      data: {
        courseId,
        lessonId,
        questions: quizData.questions
      }
    });

    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Quiz generation failed' });
  }
};

const recommendCourses = async (req, res) => {
  try {
    const { userId, interests } = req.body;
    
    // Fetch all available courses
    const allCourses = await prisma.course.findMany({
      include: {
        instructor: { select: { name: true } }
      }
    });

    if (allCourses.length === 0) return res.json([]);

    // Check if API key is provided
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes('your_openai_api_key')) {
      console.warn('OpenAI API Key is missing. Falling back to simple category matching.');
      const searchTerms = interests.toLowerCase().split(/[\s,]+/);
      const matched = allCourses.filter(c => 
        searchTerms.some(term => 
          c.title.toLowerCase().includes(term) || 
          c.category.toLowerCase().includes(term)
        )
      ).slice(0, 3);
      
      return res.json(matched.length > 0 ? matched : allCourses.slice(0, 3));
    }

    try {
      if (!allCourses || allCourses.length === 0) {
        return res.json([]);
      }

      const coursesContext = allCourses.map(c => `ID: ${c.id}, Title: ${c.title}, Category: ${c.category}`).join('\n');
      
      const prompt = `Based on the user's interests: "${interests}", recommend the top 3 courses from this list:\n${coursesContext}\n\nFormat your response as a JSON array of strings containing only the IDs of the recommended courses. Example: ["id1", "id2", "id3"]`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }).catch(err => {
        console.error('OpenAI Request Failed:', err.message);
        return null;
      });

      if (!response) {
        return res.json(allCourses.slice(0, 3));
      }

      const content = response.choices[0].message.content;
      const match = content.match(/\[.*\]/s);
      
      if (match) {
        const recommendedIds = JSON.parse(match[0]);
        const recommendations = await prisma.course.findMany({
          where: { id: { in: recommendedIds } },
          include: {
            instructor: { select: { name: true } }
          }
        });
        return res.json(recommendations.length > 0 ? recommendations : allCourses.slice(0, 3));
      } else {
        return res.json(allCourses.slice(0, 3));
      }
    } catch (aiError) {
      console.error('Inner AI Recommendation Error:', aiError);
      return res.json(allCourses.slice(0, 3));
    }
  } catch (error) {
    console.error('Fatal Controller Error:', error);
    // Even in fatal error, try to return some courses if possible
    try {
      const fallback = await prisma.course.findMany({ take: 3, include: { instructor: { select: { name: true } } } });
      return res.json(fallback);
    } catch (dbError) {
      return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  }
};

module.exports = {
  generateCourseOutline,
  askAssistant,
  generateQuiz,
  recommendCourses
};
