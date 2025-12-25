import { IsString, IsEnum, IsNotEmpty, IsOptional, IsInt } from 'class-validator';
import { InterviewType } from '../entities/interview.entity';

export class CreateInterviewDto {
  @IsString()
  @IsNotEmpty()
  applicationId: string;

  @IsString()
  @IsNotEmpty()
  candidateId: string;

  @IsString()
  @IsOptional()
  employerId?: string;

  @IsEnum(InterviewType)
  type: InterviewType;

  @IsString()
  @IsOptional()
  scheduledAt?: string;

  @IsInt()
  @IsOptional()
  duration?: number;

  @IsString({ each: true })
  @IsOptional()
  questions?: string[];
}
