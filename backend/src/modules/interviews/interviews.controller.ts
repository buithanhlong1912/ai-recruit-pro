import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { InterviewsService } from './interviews.service';
import { CreateInterviewDto } from './dto/create-interview.dto';
import { UpdateInterviewDto } from './dto/update-interview.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { InterviewStatus } from './entities/interview.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('interviews')
@Controller('interviews')
@UseGuards(JwtAuthGuard)
export class InterviewsController {
  constructor(private readonly interviewsService: InterviewsService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Schedule a new interview' })
  @ApiResponse({ status: 201, description: 'Interview scheduled successfully' })
  create(@Request() req, @Body() createDto: CreateInterviewDto) {
    return this.interviewsService.create({
      ...createDto,
      employerId: req.user.id,
    });
  }

  @Get('my-interviews')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get my interviews' })
  @ApiResponse({ status: 200, description: 'Interviews retrieved successfully' })
  getMyInterviews(@Request() req) {
    return this.interviewsService.findByCandidate(req.user.id);
  }

  @Get('employer-interviews')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get interviews scheduled by employer' })
  @ApiResponse({ status: 200, description: 'Interviews retrieved successfully' })
  getEmployerInterviews(@Request() req) {
    return this.interviewsService.findByEmployer(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get interview by ID' })
  @ApiResponse({ status: 200, description: 'Interview retrieved successfully' })
  findOne(@Param('id') id: string) {
    return this.interviewsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER, UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update interview' })
  @ApiResponse({ status: 200, description: 'Interview updated successfully' })
  update(@Param('id') id: string, @Body() updateDto: UpdateInterviewDto) {
    return this.interviewsService.update(id, updateDto);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER, UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update interview status' })
  @ApiResponse({ status: 200, description: 'Interview status updated' })
  updateStatus(@Param('id') id: string, @Body('status') status: InterviewStatus) {
    return this.interviewsService.updateStatus(id, status);
  }

  @Patch(':id/message')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add message to AI interview' })
  @ApiResponse({ status: 200, description: 'Message added successfully' })
  addMessage(
    @Param('id') id: string,
    @Body()
    body: {
      role: 'ai' | 'user';
      text: string;
    },
  ) {
    return this.interviewsService.addMessage(id, {
      id: `${Date.now()}`,
      role: body.role,
      text: body.text,
      timestamp: new Date(),
    });
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.EMPLOYER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cancel interview' })
  @ApiResponse({ status: 200, description: 'Interview cancelled' })
  remove(@Param('id') id: string) {
    return this.interviewsService.remove(id);
  }
}
