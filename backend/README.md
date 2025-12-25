# AI Recruit Pro - Backend API

NestJS backend service for AI Recruit Pro - An AI-powered recruitment platform.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Job Management**: Full CRUD for job postings with AI-generated descriptions
- **Candidate Profiles**: CV management and AI-powered analysis
- **Application Tracking**: Complete application workflow management
- **AI Integration**: Google Gemini AI for CV analysis, job matching, and interviews
- **Interview System**: AI-powered virtual interviews with chat interface
- **Admin Dashboard**: Platform analytics, user management, and revenue tracking

## Tech Stack

- **Framework**: NestJS 10.x
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT with Passport
- **AI**: Google Gemini 2.0 Flash
- **Validation**: class-validator
- **API Documentation**: Swagger/OpenAPI

## Prerequisites

- Node.js 18.x or higher
- PostgreSQL 14.x or higher
- npm or yarn
- Google Gemini API Key

## Installation

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Configure environment variables**:
```bash
cp .env.example .env
```

Edit `.env` and configure:
- Database credentials
- JWT secret
- Gemini API key
- Frontend URL

3. **Setup database**:
```bash
# Create database
createdb ai_recruit_pro

# Run migrations (when available)
npm run migration:run
```

4. **Start development server**:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:3000/api/docs`

## API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Jobs (`/api/jobs`)
- `GET /api/jobs` - Get all active jobs (with filters)
- `GET /api/jobs/recommendations` - Get recommended jobs (candidate)
- `GET /api/jobs/my-jobs` - Get employer's jobs (employer)
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create job posting (employer)
- `PATCH /api/jobs/:id` - Update job (employer)
- `DELETE /api/jobs/:id` - Delete job (employer)

### Candidates (`/api/candidates`)
- `POST /api/candidates/profile` - Create candidate profile (candidate)
- `GET /api/candidates/my-profiles` - Get my profiles (candidate)
- `GET /api/candidates/profile/:id` - Get profile by ID
- `PATCH /api/candidates/profile/:id` - Update profile (candidate)
- `DELETE /api/candidates/profile/:id` - Delete profile (candidate)

### Applications (`/api/applications`)
- `POST /api/applications` - Apply for job (candidate)
- `GET /api/applications/my-applications` - Get my applications (candidate)
- `GET /api/applications/job/:jobId` - Get job applications (employer)
- `GET /api/applications/:id` - Get application by ID
- `PATCH /api/applications/:id` - Update application
- `DELETE /api/applications/:id` - Withdraw application (candidate)

### AI Services (`/api/ai`)
- `POST /api/ai/generate-job-description` - Generate AI job description (employer)
- `POST /api/ai/analyze-cv` - Analyze CV quality
- `POST /api/ai/match-candidate` - Match candidate to job (employer)
- `POST /api/ai/interview/start` - Start AI interview (candidate)
- `POST /api/ai/interview/message` - Send interview message (candidate)
- `POST /api/ai/interview/generate-questions` - Generate interview questions (employer)

### Interviews (`/api/interviews`)
- `POST /api/interviews` - Schedule interview (employer)
- `GET /api/interviews/my-interviews` - Get my interviews (candidate)
- `GET /api/interviews/employer-interviews` - Get employer interviews (employer)
- `GET /api/interviews/:id` - Get interview by ID
- `PATCH /api/interviews/:id` - Update interview
- `PATCH /api/interviews/:id/status` - Update interview status
- `DELETE /api/interviews/:id` - Cancel interview (employer)

### Admin (`/api/admin`)
- `GET /api/admin/dashboard` - Get dashboard statistics (admin)
- `GET /api/admin/users` - Get all users (admin)
- `PATCH /api/admin/users/:id/status` - Toggle user status (admin)
- `PATCH /api/admin/users/:id/verify-kyc` - Verify user KYC (admin)
- `GET /api/admin/revenue` - Get revenue statistics (admin)
- `GET /api/admin/activity` - Get activity statistics (admin)

## User Roles

- **CANDIDATE**: Job seekers who can apply for jobs and manage profiles
- **EMPLOYER**: Companies that can post jobs and review applications
- **ADMIN**: Platform administrators with full access

## Database Schema

### Users
- id, email, password, name, role, phone, avatarUrl
- isActive, isKycVerified, timestamps

### Jobs
- id, title, companyName, location, salaryRange
- type, description, requirements, benefits, skills
- status, aiGeneratedDescription, aiMetadata
- employerId (FK), timestamps

### CandidateProfiles
- id, userId (FK), title, avatarUrl, skills
- education, workExperience, cvContent, cvUrl
- cvAnalysis, preferences, summary, timestamps

### Applications
- id, jobId (FK), candidateId (FK), candidateProfileId (FK)
- status, aiMatchResult, aiMatchScore, aiSummary
- coverLetter, resumeUrl, timestamps

### Interviews
- id, applicationId (FK), candidateId (FK), employerId (FK)
- status, type, scheduledAt, duration
- questions, messages, result, recordingUrl
- feedback, timestamps

## Development Scripts

```bash
# Development
npm run start:dev          # Start with hot reload
npm run start:debug        # Start with debug mode

# Building
npm run build              # Build for production
npm run start:prod         # Start production server

# Testing
npm run test               # Run unit tests
npm run test:e2e           # Run e2e tests
npm run test:cov           # Run tests with coverage

# Database
npm run migration:generate  # Generate migration
npm run migration:run       # Run migrations
npm run migration:revert    # Revert last migration

# Code Quality
npm run lint               # Lint code
npm run format             # Format code with Prettier
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment | development |
| PORT | Server port | 3000 |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:5173 |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_USERNAME | Database user | postgres |
| DB_PASSWORD | Database password | postgres |
| DB_NAME | Database name | ai_recruit_pro |
| JWT_SECRET | JWT signing secret | (change in production) |
| JWT_EXPIRES_IN | JWT expiration time | 7d |
| GEMINI_API_KEY | Google Gemini API key | - |

## Security Considerations

1. **Change JWT_SECRET** in production
2. **Use strong database passwords**
3. **Enable HTTPS** in production
4. **Keep API keys secure** - never commit to git
5. **Enable rate limiting** for production
6. **Review CORS settings** for production

## Production Deployment

1. Set `NODE_ENV=production`
2. Use production database with SSL
3. Configure reverse proxy (nginx/Apache)
4. Enable HTTPS with valid certificates
5. Set up process manager (PM2, systemd)
6. Configure logging and monitoring
7. Set up database backups
8. Review and update security settings

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists: `createdb ai_recruit_pro`

### AI Service Issues
- Verify GEMINI_API_KEY is valid
- Check API quota/billing
- Review AI service logs

### JWT Issues
- Clear browser cookies/localStorage
- Verify JWT_SECRET is set
- Check token expiration

## License

MIT

## Support

For issues and questions, please use the project's issue tracker.
