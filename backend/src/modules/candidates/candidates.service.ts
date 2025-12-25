import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CandidateProfile } from './entities/candidate-profile.entity';
import { CreateCandidateProfileDto } from './dto/create-candidate-profile.dto';
import { UpdateCandidateProfileDto } from './dto/update-candidate-profile.dto';

@Injectable()
export class CandidatesService {
  constructor(
    @InjectRepository(CandidateProfile)
    private candidatesRepository: Repository<CandidateProfile>,
  ) {}

  async create(userId: string, createDto: CreateCandidateProfileDto): Promise<CandidateProfile> {
    const profile = this.candidatesRepository.create({
      ...createDto,
      userId,
    });
    return this.candidatesRepository.save(profile);
  }

  async findOne(id: string): Promise<CandidateProfile> {
    const profile = await this.candidatesRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!profile) {
      throw new NotFoundException(`Candidate profile with ID ${id} not found`);
    }
    return profile;
  }

  async findByUser(userId: string): Promise<CandidateProfile[]> {
    return this.candidatesRepository.find({
      where: { userId },
      relations: ['user', 'applications'],
    });
  }

  async update(id: string, updateDto: UpdateCandidateProfileDto): Promise<CandidateProfile> {
    await this.candidatesRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async updateCVAnalysis(id: string, analysisResult: any): Promise<CandidateProfile> {
    await this.candidatesRepository.update(id, {
      cvAnalysis: analysisResult,
    });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.candidatesRepository.delete(id);
  }
}
