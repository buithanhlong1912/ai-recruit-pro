import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase Service
 *
 * This service wraps the Supabase client and provides convenient access
 * to database tables. It's designed to replace TypeORM for database operations.
 *
 * Key differences from TypeORM:
 * - Uses chainable query methods instead of QueryBuilder
 * - Column names use snake_case (database convention)
 * - Returns { data, error } objects instead of entities
 * - Handles relationships differently (no @OneToMany decorators)
 *
 * Usage:
 * @Injectable()
 * class MyService {
 *   constructor(private supabaseService: SupabaseService) {}
 *
 *   async findAll() {
 *     const { data, error } = await this.supabaseService.jobs
 *       .select('*')
 *       .eq('status', 'ACTIVE');
 *     return data;
 *   }
 * }
 */
@Injectable()
export class SupabaseService {
  private readonly logger = new Logger(SupabaseService.name);
  private supabase: SupabaseClient;
  private supabaseAdmin: SupabaseClient; // Uses service_role key (bypasses RLS)

  constructor(private configService: ConfigService) {
    this.initializeClients();
  }

  /**
   * Initialize Supabase clients
   * One for normal operations (with RLS)
   * One for admin operations (bypasses RLS)
   */
  private initializeClients() {
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    const supabaseAnonKey = this.configService.get<string>('SUPABASE_ANON_KEY');
    const supabaseServiceRoleKey = this.configService.get<string>(
      'SUPABASE_SERVICE_ROLE_KEY',
    );

    if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey) {
      this.logger.error(
        'Supabase credentials not configured. Please check your .env file.',
      );
      throw new Error(
        'Supabase credentials not found in environment variables',
      );
    }

    // Client with anon key (respects RLS policies)
    this.supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false, // We handle JWT manually
        autoRefreshToken: false,
      },
    });

    // Admin client with service_role key (bypasses RLS)
    // Use this carefully - only for operations that need full access
    this.supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    this.logger.log('Supabase clients initialized successfully');
  }

  /**
   * Get the standard Supabase client (respects RLS)
   * Use this for most operations
   */
  getClient(): SupabaseClient {
    return this.supabase;
  }

  /**
   * Get the admin Supabase client (bypasses RLS)
   * Use this only for operations that require elevated privileges
   * such as administrative tasks or operations that need full access
   */
  getAdminClient(): SupabaseClient {
    return this.supabaseAdmin;
  }

  /**
   * Convenience methods for accessing tables
   * This provides a cleaner API similar to TypeORM repositories
   */

  // Users table
  get users() {
    return this.supabase.from('users');
  }

  get usersAdmin() {
    return this.supabaseAdmin.from('users');
  }

  // Jobs table
  get jobs() {
    return this.supabase.from('jobs');
  }

  get jobsAdmin() {
    return this.supabaseAdmin.from('jobs');
  }

  // Candidate profiles table
  get candidateProfiles() {
    return this.supabase.from('candidate_profiles');
  }

  get candidateProfilesAdmin() {
    return this.supabaseAdmin.from('candidate_profiles');
  }

  // Applications table
  get applications() {
    return this.supabase.from('applications');
  }

  get applicationsAdmin() {
    return this.supabaseAdmin.from('applications');
  }

  // Interviews table
  get interviews() {
    return this.supabase.from('interviews');
  }

  get interviewsAdmin() {
    return this.supabaseAdmin.from('interviews');
  }

  /**
   * Handle Supabase errors consistently
   */
  handleError(error: any, context: string) {
    this.logger.error(`Supabase error in ${context}:`, error.message);

    // You can add custom error handling here
    // For example, map Supabase errors to application-specific errors
    throw new Error(`${context}: ${error.message}`);
  }

  /**
   * Helper method to check if an operation was successful
   */
  checkResult(result: { data?: any; error?: any }, context: string) {
    if (result.error) {
      this.handleError(result.error, context);
    }
    return result.data;
  }
}
