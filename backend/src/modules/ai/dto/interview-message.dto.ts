import { IsString, IsNotEmpty } from 'class-validator';

export class InterviewMessageDto {
  @IsString()
  @IsNotEmpty()
  sessionId: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsString()
  @IsNotEmpty()
  jobTitle: string;

  @IsString()
  conversationHistory?: string; // JSON string of previous messages
}
