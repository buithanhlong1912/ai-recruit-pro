import { IsString, IsArray, IsOptional } from 'class-validator';

export class CreateCandidateProfileDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  avatarUrl?: string;

  @IsArray()
  @IsString({ each: true })
  skills: string[];

  @IsArray()
  @IsOptional()
  education?: any[];

  @IsArray()
  @IsOptional()
  workExperience?: any[];

  @IsString()
  @IsOptional()
  cvContent?: string;

  @IsString()
  @IsOptional()
  cvUrl?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  preferredLocations?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  preferredJobTypes?: string[];

  @IsString()
  @IsOptional()
  expectedSalary?: string;

  @IsString()
  @IsOptional()
  summary?: string;
}
