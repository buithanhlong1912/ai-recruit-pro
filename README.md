# AI Recruit Pro

AI-powered recruitment platform for the Vietnamese market. Features intelligent job matching, CV analysis, automated job posting, and AI-powered interviews.

<div align="center">
<img width="1200" height="475" alt="AI Recruit Pro Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## 🚀 Features

### For Candidates
- **AI-Powered Job Matching**: Get matched with jobs based on your skills and experience
- **CV Analysis & Optimization**: AI analyzes your CV and provides improvement suggestions
- **Practice Interviews**: Train with AI interviewer before real interviews
- **Smart Job Search**: Filter and search jobs with AI-powered recommendations

### For Employers
- **AI Job Description Generation**: Create professional job postings instantly
- **Candidate Screening**: AI-powered candidate matching and scoring
- **Virtual Interviews**: Conduct AI-powered interviews
- **Application Management**: Track and manage applications efficiently

### For Administrators
- **Dashboard Analytics**: Monitor platform statistics and metrics
- **User Management**: Manage users, KYC verification, and access
- **Revenue Tracking**: Monitor platform revenue and subscriptions

## 🏗️ Tech Stack

### Frontend
- **React 19.2** - UI library
- **Vite 6.2** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **Google Generative AI** - AI integration

### Backend
- **NestJS 10** - Node.js framework
- **PostgreSQL** - Database
- **TypeORM** - ORM
- **JWT + Passport** - Authentication
- **Google Gemini AI** - AI services
- **Swagger** - API documentation

## 📁 Project Structure

```
ai-recruit-pro/
├── src/                    # React frontend source
│   ├── components/         # React components
│   ├── services/           # Frontend services
│   └── types.ts           # TypeScript types
│
├── backend/                # NestJS backend source
│   └── src/
│       ├── modules/        # NestJS modules
│       │   ├── auth/      # Authentication
│       │   ├── users/     # User management
│       │   ├── jobs/      # Job postings
│       │   ├── candidates/# Candidate profiles
│       │   ├── applications/# Applications
│       │   ├── ai/        # AI services
│       │   ├── interviews/# Interviews
│       │   └── admin/     # Admin dashboard
│       ├── main.ts        # Backend entry point
│       └── app.module.ts  # Root module
│
├── public/                 # Static assets
├── .env.example           # Environment variables template
├── package.json           # Unified dependencies
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript config (frontend)
├── nest-cli.json          # NestJS CLI config
└── README.md              # This file
```

## 🚦 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL 14+
- Google Gemini API key

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Create PostgreSQL database
createdb ai_recruit_pro
```

### 3. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Frontend (Vite)
VITE_GEMINI_API_KEY=your_gemini_api_key

# Backend
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_db_password
DB_NAME=ai_recruit_pro
JWT_SECRET=your_super_secret_key_min_32_chars
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Run Development Servers

#### Option A: Run Both Frontend and Backend Together
```bash
npm run dev
```
This runs:
- Frontend at `http://localhost:5173`
- Backend at `http://localhost:3000`

#### Option B: Run Individually
```bash
# Frontend only
npm run frontend:dev

# Backend only (in another terminal)
npm run backend:dev
```

### 5. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api/docs

## 📚 Available Scripts

### Frontend
```bash
npm run frontend:dev        # Start dev server
npm run frontend:build      # Build for production
npm run frontend:preview    # Preview production build
```

### Backend
```bash
npm run backend:dev         # Start with hot reload
npm run backend:build       # Build for production
npm run backend:start       # Start production server
npm run backend:start:debug # Start in debug mode
```

### Both
```bash
npm run dev                 # Start both frontend and backend
npm run build               # Build both frontend and backend
npm run test                # Run backend tests
npm run lint                # Lint backend code
npm run format              # Format all code
```

## 🔐 User Roles

- **CANDIDATE** - Job seekers
- **EMPLOYER** - Companies posting jobs
- **ADMIN** - Platform administrators

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile

### Jobs
- `GET /api/jobs` - List jobs
- `POST /api/jobs` - Create job (Employer)
- `GET /api/jobs/:id` - Get job details
- `PATCH /api/jobs/:id` - Update job (Employer)

### AI Services
- `POST /api/ai/generate-job-description` - Generate description
- `POST /api/ai/analyze-cv` - Analyze CV
- `POST /api/ai/match-candidate` - Match candidate to job
- `POST /api/ai/interview/start` - Start AI interview

For full API documentation, visit http://localhost:3000/api/docs when the backend is running.

## 🧪 Testing

```bash
# Run backend tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov
```

## 🏗️ Building for Production

```bash
# Build both frontend and backend
npm run build

# Output directories:
# - Frontend: ./dist (Vite build)
# - Backend: ./backend/dist (NestJS build)
```

## 🚀 Production Deployment

### Frontend
1. Build: `npm run frontend:build`
2. Deploy `./dist` folder to hosting service (Vercel, Netlify, etc.)

### Backend
1. Build: `npm run backend:build`
2. Set production environment variables
3. Start: `npm run backend:start:prod`
4. Use process manager (PM2, systemd)

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://your-frontend-domain.com
DB_HOST=your-production-db-host
DB_PORT=5432
DB_USERNAME=your_db_user
DB_PASSWORD=strong_password
DB_NAME=ai_recruit_pro
JWT_SECRET=very_strong_secret_min_32_chars
GEMINI_API_KEY=your_production_gemini_key
```

## 📖 Documentation

- **Backend README**: [backend/README.md](backend/README.md)
- **Backend Quick Start**: [backend/QUICK_START.md](backend/QUICK_START.md)

## 🔧 Troubleshooting

### Port Already in Use
Change ports in `.env`:
```env
# Backend
PORT=3001

# Frontend (update vite.config.ts if needed)
```

### Database Connection Error
- Verify PostgreSQL is running: `pg_isready`
- Check credentials in `.env`
- Ensure database exists: `psql -l`

### CORS Issues
Update `FRONTEND_URL` in `.env` to match your frontend URL

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## 📄 License

MIT

## 🆘 Support

For issues, questions, or contributions, please use the issue tracker.

---

**Built with ❤️ for the Vietnamese recruitment market**
