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
import { CandidatesService } from './candidates.service';
import { CreateCandidateProfileDto } from './dto/create-candidate-profile.dto';
import { UpdateCandidateProfileDto } from './dto/update-candidate-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('candidates')
@Controller('candidates')
@UseGuards(JwtAuthGuard)
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Post('profile')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create candidate profile' })
  @ApiResponse({ status: 201, description: 'Profile created successfully' })
  create(@Request() req, @Body() createDto: CreateCandidateProfileDto) {
    return this.candidatesService.create(req.user.id, createDto);
  }

  @Get('my-profiles')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get my candidate profiles' })
  @ApiResponse({ status: 200, description: 'Profiles retrieved successfully' })
  getMyProfiles(@Request() req) {
    return this.candidatesService.findByUser(req.user.id);
  }

  @Get('profile/:id')
  @ApiOperation({ summary: 'Get candidate profile by ID' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully' })
  findOne(@Param('id') id: string) {
    return this.candidatesService.findOne(id);
  }

  @Patch('profile/:id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update candidate profile' })
  @ApiResponse({ status: 200, description: 'Profile updated successfully' })
  update(@Param('id') id: string, @Body() updateDto: UpdateCandidateProfileDto) {
    return this.candidatesService.update(id, updateDto);
  }

  @Delete('profile/:id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.CANDIDATE)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete candidate profile' })
  @ApiResponse({ status: 200, description: 'Profile deleted successfully' })
  remove(@Param('id') id: string) {
    return this.candidatesService.remove(id);
  }
}
