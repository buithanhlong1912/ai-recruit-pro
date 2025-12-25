import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Application } from '../../applications/entities/application.entity';

export interface Education {
  school: string;
  degree: string;
  major: string;
  graduationYear: number;
}

export interface WorkExperience {
  company: string;
  position: string;
  startDate: Date;
  endDate?: Date;
  description: string;
}

export interface CVAnalysisResult {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  atsComplianceScore: number;
  keywordMatches: string[];
  missingKeywords: string[];
}

@Entity('candidate_profiles')
export class CandidateProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  avatarUrl: string;

  @Column('simple-array')
  skills: string[];

  @Column('json', { nullable: true })
  education: Education[];

  @Column('json', { nullable: true })
  workExperience: WorkExperience[];

  @Column('text', { nullable: true })
  cvContent: string;

  @Column({ nullable: true })
  cvUrl: string;

  @Column('json', { nullable: true })
  cvAnalysis: CVAnalysisResult;

  @Column('simple-array', { nullable: true })
  preferredLocations: string[];

  @Column('simple-array', { nullable: true })
  preferredJobTypes: string[];

  @Column({ nullable: true })
  expectedSalary: string;

  @Column('text', { nullable: true })
  summary: string;

  @ManyToOne(() => User, (user) => user.candidateProfiles)
  user: User;

  @OneToMany(() => Application, (application) => application.candidateProfile)
  applications: Application[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
