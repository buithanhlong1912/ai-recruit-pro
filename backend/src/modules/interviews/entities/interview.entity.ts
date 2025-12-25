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

export enum InterviewStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum InterviewType {
  AI = 'AI',
  VIDEO = 'VIDEO',
  OFFLINE = 'OFFLINE',
}

export interface InterviewMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

export interface InterviewResult {
  overallScore: number;
  communicationScore: number;
  technicalScore: number;
  culturalFitScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  aiNotes: string;
}

@Entity('interviews')
export class Interview {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  applicationId: string;

  @Column()
  candidateId: string;

  @Column({ nullable: true })
  employerId: string;

  @Column({
    type: 'enum',
    enum: InterviewStatus,
    default: InterviewStatus.SCHEDULED,
  })
  status: InterviewStatus;

  @Column({
    type: 'enum',
    enum: InterviewType,
    default: InterviewType.AI,
  })
  type: InterviewType;

  @Column({ type: 'timestamp', nullable: true })
  scheduledAt: Date;

  @Column({ type: 'int', nullable: true })
  duration: number; // in minutes

  @Column('json', { nullable: true })
  questions: string[];

  @Column('json', { default: [] })
  messages: InterviewMessage[];

  @Column('json', { nullable: true })
  result: InterviewResult;

  @Column({ nullable: true })
  recordingUrl: string;

  @Column({ nullable: true })
  transcriptUrl: string;

  @Column({ nullable: true })
  feedback: string;

  @ManyToOne(() => Application, (application) => application.interview)
  application: Application;

  @ManyToOne(() => User)
  candidate: User;

  @ManyToOne(() => User)
  employer: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
