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

export enum JobType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  CONTRACT = 'CONTRACT',
  REMOTE = 'REMOTE',
  INTERNSHIP = 'INTERNSHIP',
}

export enum JobStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
}

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  companyName: string;

  @Column()
  location: string;

  @Column()
  salaryRange: string;

  @Column({
    type: 'enum',
    enum: JobType,
  })
  type: JobType;

  @Column('text')
  description: string;

  @Column('text')
  requirements: string;

  @Column('text', { nullable: true })
  benefits: string;

  @Column('simple-array')
  skills: string[];

  @Column({
    type: 'enum',
    enum: JobStatus,
    default: JobStatus.DRAFT,
  })
  status: JobStatus;

  @Column({ nullable: true })
  aiGeneratedDescription: string;

  @Column('json', { nullable: true })
  aiMetadata: {
    matchScore?: number;
    keywords?: string[];
    suggestedQuestions?: string[];
  };

  @Column()
  employerId: string;

  @ManyToOne(() => User, (user) => user.jobs)
  employer: User;

  @OneToMany(() => Application, (application) => application.job)
  applications: Application[];

  @CreateDateColumn()
  postedDate: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ nullable: true })
  closedDate: Date;
}
