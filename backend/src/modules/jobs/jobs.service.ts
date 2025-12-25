import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Job } from './entities/job.entity';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { JobStatus } from './entities/job.entity';

@Injectable()
export class JobsService {
  constructor(
    @InjectRepository(Job)
    private jobsRepository: Repository<Job>,
  ) {}

  async create(employerId: string, createJobDto: CreateJobDto): Promise<Job> {
    const job = this.jobsRepository.create({
      ...createJobDto,
      employerId,
      status: JobStatus.DRAFT,
    });
    return this.jobsRepository.save(job);
  }

  async findAll(filters?: {
    status?: JobStatus;
    type?: string;
    location?: string;
    search?: string;
  }): Promise<Job[]> {
    const query = this.jobsRepository.createQueryBuilder('job')
      .leftJoinAndSelect('job.employer', 'employer')
      .where('job.status = :status', { status: JobStatus.ACTIVE });

    if (filters?.type) {
      query.andWhere('job.type = :type', { type: filters.type });
    }

    if (filters?.location) {
      query.andWhere('job.location LIKE :location', { location: `%${filters.location}%` });
    }

    if (filters?.search) {
      query.andWhere(
        '(job.title LIKE :search OR job.description LIKE :search OR job.companyName LIKE :search)',
        { search: `%${filters.search}%` }
      );
    }

    return query.orderBy('job.postedDate', 'DESC').getMany();
  }

  async findByEmployer(employerId: string): Promise<Job[]> {
    return this.jobsRepository.find({
      where: { employerId },
      order: { postedDate: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Job> {
    const job = await this.jobsRepository.findOne({
      where: { id },
      relations: ['employer', 'applications'],
    });
    if (!job) {
      throw new NotFoundException(`Job with ID ${id} not found`);
    }
    return job;
  }

  async update(id: string, employerId: string, updateJobDto: UpdateJobDto): Promise<Job> {
    const job = await this.findOne(id);

    if (job.employerId !== employerId) {
      throw new ForbiddenException('You do not have permission to update this job');
    }

    await this.jobsRepository.update(id, updateJobDto);
    return this.findOne(id);
  }

  async remove(id: string, employerId: string): Promise<void> {
    const job = await this.findOne(id);

    if (job.employerId !== employerId) {
      throw new ForbiddenException('You do not have permission to delete this job');
    }

    await this.jobsRepository.delete(id);
  }

  async updateStatus(id: string, employerId: string, status: JobStatus): Promise<Job> {
    const job = await this.findOne(id);

    if (job.employerId !== employerId) {
      throw new ForbiddenException('You do not have permission to update this job');
    }

    if (status === JobStatus.CLOSED) {
      await this.jobsRepository.update(id, {
        status,
        closedDate: new Date(),
      });
    } else {
      await this.jobsRepository.update(id, { status });
    }

    return this.findOne(id);
  }

  async getRecommendedJobs(candidateProfileId: string, limit: number = 10): Promise<Job[]> {
    // This will be enhanced with AI matching later
    return this.jobsRepository
      .createQueryBuilder('job')
      .where('job.status = :status', { status: JobStatus.ACTIVE })
      .orderBy('job.postedDate', 'DESC')
      .take(limit)
      .getMany();
  }
}
