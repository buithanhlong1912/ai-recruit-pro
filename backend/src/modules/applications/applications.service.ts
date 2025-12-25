import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './entities/application.entity';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { ApplicationStatus } from './entities/application.entity';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private applicationsRepository: Repository<Application>,
  ) {}

  async create(createDto: CreateApplicationDto): Promise<Application> {
    const application = this.applicationsRepository.create({
      ...createDto,
      status: ApplicationStatus.APPLIED,
    });
    return this.applicationsRepository.save(application);
  }

  async findAll(): Promise<Application[]> {
    return this.applicationsRepository.find({
      relations: ['job', 'candidate', 'candidateProfile'],
    });
  }

  async findByCandidate(candidateId: string): Promise<Application[]> {
    return this.applicationsRepository.find({
      where: { candidateId },
      relations: ['job', 'candidateProfile'],
      order: { appliedDate: 'DESC' },
    });
  }

  async findByJob(jobId: string): Promise<Application[]> {
    return this.applicationsRepository.find({
      where: { jobId },
      relations: ['candidate', 'candidateProfile'],
      order: { appliedDate: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Application> {
    const application = await this.applicationsRepository.findOne({
      where: { id },
      relations: ['job', 'candidate', 'candidateProfile', 'interview'],
    });
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }
    return application;
  }

  async update(id: string, updateDto: UpdateApplicationDto): Promise<Application> {
    await this.applicationsRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async updateStatus(id: string, status: ApplicationStatus): Promise<Application> {
    await this.applicationsRepository.update(id, { status });
    return this.findOne(id);
  }

  async updateAiMatch(id: string, matchResult: any, matchScore: number): Promise<Application> {
    await this.applicationsRepository.update(id, {
      aiMatchResult: matchResult,
      aiMatchScore: matchScore,
      status: ApplicationStatus.AI_SCREENING,
    });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.applicationsRepository.delete(id);
  }
}
