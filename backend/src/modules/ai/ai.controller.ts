import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AiService } from './ai.service';
import { AnalyzeCVDto } from './dto/analyze-cv.dto';
import { GenerateJobDescriptionDto } from './dto/generate-job-description.dto';
import { MatchCandidateDto } from './dto/match-candidate.dto';
import { InterviewMessageDto } from './dto/interview-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('ai')
@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-job-description')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Generate AI-powered job description' })
  @ApiResponse({ status: 200, description: 'Job description generated successfully' })
  generateJobDescription(@Body() generateJobDescriptionDto: GenerateJobDescriptionDto) {
    return this.aiService.generateJobDescription(generateJobDescriptionDto);
  }

  @Post('analyze-cv')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE, UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Analyze CV quality with AI' })
  @ApiResponse({ status: 200, description: 'CV analyzed successfully' })
  analyzeCV(@Body() analyzeCVDto: AnalyzeCVDto) {
    return this.aiService.analyzeCV(analyzeCVDto);
  }

  @Post('match-candidate')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Match candidate to job requirements' })
  @ApiResponse({ status: 200, description: 'Candidate matched successfully' })
  matchCandidate(@Body() matchCandidateDto: MatchCandidateDto) {
    return this.aiService.matchCandidate(matchCandidateDto);
  }

  @Post('interview/start')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Start AI interview session' })
  @ApiResponse({ status: 200, description: 'Interview session started' })
  startInterview(
    @Body()
    body: {
      jobTitle: string;
      jobDescription: string;
    },
  ) {
    return this.aiService.startInterviewSession(body.jobTitle, body.jobDescription);
  }

  @Post('interview/message')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Send message to AI interviewer' })
  @ApiResponse({ status: 200, description: 'Interview message sent' })
  continueInterview(@Body() interviewMessageDto: InterviewMessageDto) {
    return this.aiService.continueInterview(interviewMessageDto);
  }

  @Post('interview/generate-questions')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Generate interview questions for a job' })
  @ApiResponse({ status: 200, description: 'Interview questions generated' })
  generateInterviewQuestions(
    @Body()
    body: {
      jobTitle: string;
      jobDescription: string;
      questionCount?: number;
    },
  ) {
    return this.aiService.generateInterviewQuestions(
      body.jobTitle,
      body.jobDescription,
      body.questionCount || 10,
    );
  }
}
