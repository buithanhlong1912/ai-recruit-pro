import { IsEnum, IsOptional, IsString, IsInt, IsArray } from 'class-validator';
import { InterviewStatus, InterviewType } from '../entities/interview.entity';

export class UpdateInterviewDto {
  @IsEnum(InterviewStatus)
  @IsOptional()
  status?: InterviewStatus;

  @IsEnum(InterviewType)
  @IsOptional()
  type?: InterviewType;

  @IsString()
  @IsOptional()
  scheduledAt?: string;

  @IsInt()
  @IsOptional()
  duration?: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  questions?: string[];

  @IsString()
  @IsOptional()
  recordingUrl?: string;

  @IsString()
  @IsOptional()
  transcriptUrl?: string;

  @IsString()
  @IsOptional()
  feedback?: string;
}
