import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Interview } from './entities/interview.entity';
import { CreateInterviewDto } from './dto/create-interview.dto';
import { UpdateInterviewDto } from './dto/update-interview.dto';
import { InterviewStatus, InterviewType } from './entities/interview.entity';

@Injectable()
export class InterviewsService {
  constructor(
    @InjectRepository(Interview)
    private interviewsRepository: Repository<Interview>,
  ) {}

  async create(createDto: CreateInterviewDto): Promise<Interview> {
    const interview = this.interviewsRepository.create({
      ...createDto,
      status: InterviewStatus.SCHEDULED,
      messages: [],
    });
    return this.interviewsRepository.save(interview);
  }

  async findAll(): Promise<Interview[]> {
    return this.interviewsRepository.find({
      relations: ['application', 'candidate', 'employer'],
    });
  }

  async findByCandidate(candidateId: string): Promise<Interview[]> {
    return this.interviewsRepository.find({
      where: { candidateId },
      relations: ['application', 'application.job'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByEmployer(employerId: string): Promise<Interview[]> {
    return this.interviewsRepository.find({
      where: { employerId },
      relations: ['application', 'application.candidate', 'application.candidateProfile'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Interview> {
    const interview = await this.interviewsRepository.findOne({
      where: { id },
      relations: ['application', 'candidate', 'employer'],
    });
    if (!interview) {
      throw new NotFoundException(`Interview with ID ${id} not found`);
    }
    return interview;
  }

  async update(id: string, updateDto: UpdateInterviewDto): Promise<Interview> {
    await this.interviewsRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async addMessage(id: string, message: any): Promise<Interview> {
    const interview = await this.findOne(id);
    const messages = [...interview.messages, message];
    await this.interviewsRepository.update(id, { messages });
    return this.findOne(id);
  }

  async updateStatus(id: string, status: InterviewStatus): Promise<Interview> {
    await this.interviewsRepository.update(id, { status });
    return this.findOne(id);
  }

  async saveResult(id: string, result: any): Promise<Interview> {
    await this.interviewsRepository.update(id, {
      result,
      status: InterviewStatus.COMPLETED,
    });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.interviewsRepository.delete(id);
  }
}
