# KODLEARN - Modern Course Discovery Platform

A comprehensive course discovery platform similar to Udemy with instructor profiles, YouTube integration, and AI-powered recommendations.

## 🚀 Features

### 🎓 Top Instructors Section
- **Instructor Ranking Logic**: Only shows instructors with 10+ courses
- **Smart Sorting**: By average rating, total students, and course count
- **Top 10 Display**: Elite instructors featured on homepage
- **Horizontal Scroll**: Udemy-style card carousel

### 👨‍🏫 Instructor Profiles
- **Complete Profile**: Avatar, bio, stats, and YouTube channel
- **Course Portfolio**: All instructor courses with detailed info
- **YouTube Integration**: Channel data and latest videos
- **AI Recommendations**: Personalized course suggestions

### 📺 YouTube Integration
- **Channel Data**: Subscriber count and video information
- **Latest Videos**: 5 most recent videos with thumbnails
- **Embedded Player**: Full video viewing experience
- **API Integration**: YouTube Data API connectivity

### 🤖 AI Features
- **Smart Recommendations**: "Other courses you may like"
- **Interest-Based**: Tailored to user preferences
- **Match Scoring**: Percentage match indicators
- **Learning Paths**: Suggested course progression

### 🛒 E-commerce
- **Course Purchase**: Full checkout system
- **Free Demos**: 3-minute trial videos
- **Authentication**: Signup → Login → Demo flow
- **Payment Processing**: Secure checkout experience

## 🛠 Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **TailwindCSS**: Modern styling
- **Framer Motion**: Smooth animations
- **Lucide React**: Beautiful icons

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **PostgreSQL**: Robust database
- **Prisma ORM**: Type-safe database access
- **JWT**: Authentication tokens

### Infrastructure
- **Docker**: Containerized deployment
- **Docker Compose**: Multi-container orchestration
- **YouTube API**: Video content integration
- **RESTful APIs**: Clean architecture

## 📊 Database Schema

### Tables
- **users**: Instructor profiles and authentication
- **courses**: Course information and metadata
- **ratings**: Course reviews and ratings
- **enrollments**: Student course enrollments

### Key Relationships
- Instructors can have multiple courses
- Courses belong to one instructor
- Users can rate multiple courses
- Students can enroll in multiple courses

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose

### Local Development

1. **Clone the repository**
```bash
git clone <repository-url>
cd kodlearn
```

2. **Set up environment variables**
```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your database credentials

# Frontend  
cd ../frontend
cp .env.example .env.local
# Edit .env.local with API URLs
```

3. **Install dependencies**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

4. **Set up database**
```bash
cd backend
# Apply database schema
psql -U postgres -d kodlearn -f database-schema.sql
# Generate Prisma client
npx prisma generate
# Run migrations
npx prisma migrate dev
```

5. **Start development servers**
```bash
# Backend (Terminal 1)
cd backend
npm run dev

# Frontend (Terminal 2)
cd frontend
npm run dev
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: localhost:5432

### Docker Deployment

1. **Build and run with Docker Compose**
```bash
docker-compose up --build
```

2. **Access the application**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

3. **Stop containers**
```bash
docker-compose down
```

## 📡 API Endpoints

### Instructors
- `GET /api/instructors/top` - Get top 10 instructors
- `GET /api/instructors/:id` - Get instructor profile
- `GET /api/instructors/:id/youtube` - Get YouTube data
- `GET /api/instructors/:id/recommendations` - AI recommendations

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course
- `PUT /api/courses/:id` - Update course

### Authentication
- `POST /api/auth/register` - User signup
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - User profile

## 🎯 Key Features Explained

### Instructor Ranking Algorithm
```sql
SELECT 
  u.*,
  COUNT(c.id) as course_count,
  AVG(c.rating) as avg_rating,
  SUM(c.students) as total_students
FROM users u
LEFT JOIN courses c ON u.id = c.instructor_id
WHERE u.role = 'instructor'
GROUP BY u.id
HAVING COUNT(c.id) >= 10
ORDER BY avg_rating DESC, total_students DESC, course_count DESC
LIMIT 10
```

### AI Recommendation Logic
- Analyzes user's course history
- Matches with instructor's course catalog
- Calculates compatibility scores
- Suggests relevant learning paths

### YouTube Integration Flow
1. Extract channel ID from instructor profile
2. Fetch channel data via YouTube API
3. Retrieve latest 5 videos
4. Display embedded video player
5. Track engagement metrics

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```
DATABASE_URL="postgresql://username:password@localhost:5432/kodlearn"
JWT_SECRET="your-jwt-secret"
YOUTUBE_API_KEY="your-youtube-api-key"
NODE_ENV="development"
PORT=5000
```

#### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
NEXT_PUBLIC_YOUTUBE_API_KEY="your-youtube-api-key"
```

## 🎨 UI/UX Features

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Smooth animations

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation
- Screen reader support

### Performance
- Lazy loading for images
- Code splitting
- Optimized bundle size
- CDN integration ready

## 📈 Analytics & Monitoring

### Key Metrics
- Course enrollment rates
- Instructor performance
- User engagement
- Video completion rates

### Monitoring Tools
- Application performance monitoring
- Error tracking
- User behavior analytics
- Conversion funnels

## 🚀 Production Deployment

### Docker Production
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Setup
- Configure production database
- Set up SSL certificates
- Configure domain names
- Set up monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check documentation
- Contact the development team

---

**Built with ❤️ by the KODLEARN Team**
