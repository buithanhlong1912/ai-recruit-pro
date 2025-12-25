import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Job } from '../jobs/entities/job.entity';
import { Application } from '../applications/entities/application.entity';
import { Interview } from '../interviews/entities/interview.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Job)
    private jobsRepository: Repository<Job>,
    @InjectRepository(Application)
    private applicationsRepository: Repository<Application>,
    @InjectRepository(Interview)
    private interviewsRepository: Repository<Interview>,
  ) {}

  async getDashboardStats() {
    const [
      totalUsers,
      totalJobs,
      totalApplications,
      totalInterviews,
      candidateCount,
      employerCount,
    ] = await Promise.all([
      this.usersRepository.count(),
      this.jobsRepository.count(),
      this.applicationsRepository.count(),
      this.interviewsRepository.count(),
      this.usersRepository.count({ where: { role: 'CANDIDATE' } }),
      this.usersRepository.count({ where: { role: 'EMPLOYER' } }),
    ]);

    const activeJobs = await this.jobsRepository.count({
      where: { status: 'ACTIVE' },
    });

    const pendingKyc = await this.usersRepository.count({
      where: { isKycVerified: false },
    });

    return {
      users: {
        total: totalUsers,
        candidates: candidateCount,
        employers: employerCount,
      },
      jobs: {
        total: totalJobs,
        active: activeJobs,
      },
      applications: {
        total: totalApplications,
      },
      interviews: {
        total: totalInterviews,
      },
      pendingKyc,
    };
  }

  async getAllUsers(page: number = 1, limit: number = 10) {
    const [users, total] = await this.usersRepository.findAndCount({
      select: ['id', 'email', 'name', 'role', 'phone', 'isActive', 'isKycVerified', 'createdAt'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      users,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async toggleUserStatus(userId: string) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      return null;
    }

    user.isActive = !user.isActive;
    await this.usersRepository.save(user);

    return {
      id: user.id,
      isActive: user.isActive,
    };
  }

  async verifyUserKyc(userId: string) {
    await this.usersRepository.update(userId, { isKycVerified: true });
    return this.usersRepository.findOne({
      where: { id: userId },
      select: ['id', 'email', 'name', 'isKycVerified'],
    });
  }

  async getRevenueStats(months: number = 6) {
    // For now, return mock data
    // In production, you would have a payments/revenue table
    const monthlyRevenue = [];
    const now = new Date();

    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = date.toLocaleString('default', { month: 'short' });

      monthlyRevenue.push({
        month: monthName,
        revenue: Math.floor(Math.random() * 5000) + 1000, // Mock data
        jobPostings: Math.floor(Math.random() * 50) + 10,
        premiumSubscriptions: Math.floor(Math.random() * 20) + 5,
      });
    }

    return {
      monthlyRevenue,
      totalRevenue: monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0),
    };
  }

  async getActivityStats() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      jobsThisMonth,
      applicationsThisMonth,
      interviewsThisMonth,
      newUsersThisMonth,
    ] = await Promise.all([
      this.jobsRepository.count({
        where: { postedDate: startOfMonth as any },
      }),
      this.applicationsRepository.count({
        where: { appliedDate: startOfMonth as any },
      }),
      this.interviewsRepository.count({
        where: { createdAt: startOfMonth as any },
      }),
      this.usersRepository.count({
        where: { createdAt: startOfMonth as any },
      }),
    ]);

    return {
      jobsThisMonth,
      applicationsThisMonth,
      interviewsThisMonth,
      newUsersThisMonth,
    };
  }
}
