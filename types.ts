export enum Role {
  CANDIDATE = 'CANDIDATE',
  EMPLOYER = 'EMPLOYER',
  ADMIN = 'ADMIN',
}

export enum JobType {
  FULL_TIME = 'Toàn thời gian',
  PART_TIME = 'Bán thời gian',
  REMOTE = 'Từ xa',
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryRange: string;
  type: JobType;
  description: string;
  requirements: string[];
  postedDate: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  skills: string[];
  experience: string;
  education: string;
  cvContent: string; // Plain text representation for AI
  avatarUrl: string;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  status: 'APPLIED' | 'AI_SCREENING' | 'AI_INTERVIEW' | 'EMPLOYER_INTERVIEW' | 'OFFER' | 'REJECTED';
  aiMatchScore: number;
  aiSummary: string;
}

export interface InterviewMessage {
  role: 'ai' | 'user';
  text: string;
  timestamp: number;
}

export interface CVAnalysisResult {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface JobMatchResult {
  matchScore: number;
  reasoning: string;
  missingSkills: string[];
}