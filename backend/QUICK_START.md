# Quick Start Guide - AI Recruit Pro Backend

## Project Structure

```
backend/
├── src/
│   ├── modules/
│   │   ├── auth/              # Authentication & Authorization
│   │   ├── users/             # User management
│   │   ├── jobs/              # Job postings
│   │   ├── candidates/        # Candidate profiles
│   │   ├── applications/      # Job applications
│   │   ├── ai/                # AI services (Gemini)
│   │   ├── interviews/        # Interview management
│   │   └── admin/             # Admin dashboard
│   ├── app.module.ts          # Root module
│   └── main.ts                # Application entry point
├── .env.example               # Environment variables template
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript configuration
└── README.md                  # Full documentation
```

## 5-Minute Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Setup Database
```bash
# Install PostgreSQL if not already installed
# Create database
createdb ai_recruit_pro
```

### 3. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```env
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_super_secret_key_min_32_chars
```

### 4. Start Server
```bash
npm run start:dev
```

Server runs at: http://localhost:3000
API Docs at: http://localhost:3000/api/docs

## Key Features Implemented

### ✅ Authentication & Authorization
- JWT-based authentication
- Role-based access control (CANDIDATE, EMPLOYER, ADMIN)
- Password hashing with bcrypt
- Protected routes with guards

### ✅ Job Management
- Full CRUD operations
- Job status management (DRAFT, ACTIVE, CLOSED)
- Filtering and search
- AI-generated job descriptions

### ✅ Candidate Profiles
- CV content management
- Skills and experience tracking
- AI-powered CV analysis
- Profile optimization suggestions

### ✅ Application Tracking
- Complete application workflow
- Status management
- AI-powered candidate-job matching
- Match scores and summaries

### ✅ AI Integration (Google Gemini)
- CV quality analysis with scoring
- Job description generation
- Candidate-job matching algorithm
- AI-powered interviews
- Interview question generation

### ✅ Interview System
- Schedule interviews (AI, VIDEO, OFFLINE)
- AI interview chat interface
- Message history tracking
- Interview results and feedback

### ✅ Admin Dashboard
- Platform statistics
- User management
- KYC verification
- Revenue tracking
- Activity monitoring

## API Usage Examples

### Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@example.com",
    "password": "password123",
    "name": "John Doe",
    "role": "CANDIDATE"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@example.com",
    "password": "password123"
  }'
```

### Create Job Posting (Employer)
```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Senior Developer",
    "companyName": "Tech Corp",
    "location": "Ho Chi Minh City",
    "salaryRange": "$2000-3000",
    "type": "FULL_TIME",
    "description": "We are looking for...",
    "requirements": "5+ years experience...",
    "skills": ["JavaScript", "Node.js", "React"]
  }'
```

### Analyze CV (AI)
```bash
curl -X POST http://localhost:3000/api/ai/analyze-cv \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "cvContent": "Your CV text content here..."
  }'
```

### Start AI Interview
```bash
curl -X POST http://localhost:3000/api/ai/interview/start \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "jobTitle": "Senior Developer",
    "jobDescription": "Job description here..."
  }'
```

## Testing the API

### Using Swagger UI
1. Navigate to http://localhost:3000/api/docs
2. Click "Authorize" button
3. Enter your JWT token (without "Bearer " prefix)
4. Try out endpoints interactively

### Using Postman/Insomnia
1. Import API endpoints from Swagger
2. Set up environment variables
3. Collection example:
   - Login and save token
   - Use token in subsequent requests
   - Test different role-based endpoints

## Common Tasks

### Add a New API Endpoint
1. Create DTO in `module/dto/`
2. Add method to service
3. Add controller method
4. Document with Swagger decorators

### Run Tests
```bash
npm run test              # Unit tests
npm run test:e2e          # End-to-end tests
npm run test:cov          # With coverage
```

### Database Migrations
```bash
npm run migration:generate -- -n MigrationName
npm run migration:run
npm run migration:revert
```

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env
PORT=3001
```

### Database Connection Error
- Check PostgreSQL is running: `pg_isready`
- Verify credentials in `.env`
- Ensure database exists: `psql -l`

### AI Service Not Working
- Verify GEMINI_API_KEY is correct
- Check API quota at Google Cloud Console
- Review error logs in console

## Next Steps

1. **Setup frontend** to consume the API
2. **Configure production database** (supabase, AWS RDS, etc.)
3. **Add file upload** for CVs and avatars
4. **Implement email notifications** for applications
5. **Add rate limiting** for production
6. **Setup monitoring** (Sentry, DataDog, etc.)
7. **Add comprehensive tests**
8. **CI/CD pipeline** setup

## Support

- Full Documentation: `README.md`
- API Docs: http://localhost:3000/api/docs (when running)
- Project Issues: Report bugs in issue tracker
