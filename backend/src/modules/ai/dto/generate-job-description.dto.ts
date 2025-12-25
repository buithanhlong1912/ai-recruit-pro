import { IsString, IsNotEmpty, IsArray } from 'class-validator';

export class GenerateJobDescriptionDto {
  @IsString()
  @IsNotEmpty()
  jobTitle: string;

  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsArray()
  @IsString({ each: true })
  skills: string[];

  @IsString()
  @IsNotEmpty()
  requirements: string;
}
