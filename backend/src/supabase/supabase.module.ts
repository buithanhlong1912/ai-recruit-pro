import { Module, Global } from '@nestjs/common';
import { SupabaseService } from './supabase.service';

/**
 * Supabase Module
 *
 * This module provides the Supabase service as a global provider,
 * making it available throughout the application without needing
 * to import it in every module.
 *
 * @Global() decorator means this module is available to all modules
 * without needing to be imported in their imports array.
 *
 * Usage in any service:
 * @Injectable()
 * class MyService {
 *   constructor(private supabaseService: SupabaseService) {}
 *
 *   async getData() {
 *     const { data } = await this.supabaseService.jobs.select('*');
 *     return data;
 *   }
 * }
 */
@Global()
@Module({
  providers: [SupabaseService],
  exports: [SupabaseService],
})
export class SupabaseModule {}
