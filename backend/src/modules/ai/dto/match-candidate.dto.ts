import { IsString, IsNotEmpty } from 'class-validator';

export class MatchCandidateDto {
  @IsString()
  @IsNotEmpty()
  cvContent: string;

  @IsString()
  @IsNotEmpty()
  jobDescription: string;

  @IsString()
  @IsNotEmpty()
  jobRequirements: string;
}
