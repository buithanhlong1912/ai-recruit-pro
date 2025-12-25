import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Job } from '../../jobs/entities/job.entity';
import { CandidateProfile } from '../../candidates/entities/candidate-profile.entity';
import { Interview } from '../../interviews/entities/interview.entity';

export enum ApplicationStatus {
  APPLIED = 'APPLIED',
  AI_SCREENING = 'AI_SCREENING',
  AI_INTERVIEW = 'AI_INTERVIEW',
  REVIEWING = 'REVIEWING',
  SHORTLISTED = 'SHORTLISTED',
  INTERVIEW_SCHEDULED = 'INTERVIEW_SCHEDULED',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN',
}

export interface JobMatchResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  summary: string;
  recommendations: string[];
}

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  jobId: string;

  @Column()
  candidateId: string;

  @Column()
  candidateProfileId: string;

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.APPLIED,
  })
  status: ApplicationStatus;

  @Column('json', { nullable: true })
  aiMatchResult: JobMatchResult;

  @Column({ type: 'int', nullable: true })
  aiMatchScore: number;

  @Column('text', { nullable: true })
  aiSummary: string;

  @Column('text', { nullable: true })
  coverLetter: string;

  @Column({ nullable: true })
  resumeUrl: string;

  @ManyToOne(() => Job, (job) => job.applications)
  job: Job;

  @ManyToOne(() => User, (user) => user.applications)
  candidate: User;

  @ManyToOne(() => CandidateProfile, (profile) => profile.applications)
  candidateProfile: CandidateProfile;

  @OneToOne(() => Interview, (interview) => interview.application, { nullable: true })
  interview: Interview;

  @CreateDateColumn()
  appliedDate: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
