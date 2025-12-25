import { IsString, IsNotEmpty } from 'class-validator';

export class AnalyzeCVDto {
  @IsString()
  @IsNotEmpty()
  cvContent: string;

  @IsString()
  @IsNotEmpty()
  jobDescription?: string;
}
