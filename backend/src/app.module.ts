import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { CandidatesModule } from './modules/candidates/candidates.module';
import { ApplicationsModule } from './modules/applications/applications.module';
import { AiModule } from './modules/ai/ai.module';
import { InterviewsModule } from './modules/interviews/interviews.module';
import { AdminModule } from './modules/admin/admin.module';
import { GraphqlModule } from './graphql/graphql.module';
import { SupabaseModule } from './supabase/supabase.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // TypeORM - KEEP during gradual migration
    // This allows REST API to continue working alongside GraphQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST') || 'localhost',
        port: configService.get<number>('DB_PORT') || 5432,
        username: configService.get('DB_USERNAME') || 'postgres',
        password: configService.get('DB_PASSWORD') || 'postgres',
        database: configService.get('DB_NAME') || 'ai_recruit_pro',
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    // NEW: GraphQL Module (runs alongside REST API)
    // GraphQL endpoint: /graphql
    // REST endpoints: /api/*
    GraphqlModule,
    // NEW: Supabase Module (global, available everywhere)
    SupabaseModule,
    // Existing feature modules (keep all for now)
    AuthModule,
    UsersModule,
    JobsModule,
    CandidatesModule,
    ApplicationsModule,
    AiModule,
    InterviewsModule,
    AdminModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
