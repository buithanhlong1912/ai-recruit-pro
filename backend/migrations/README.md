# Supabase Migrations for AI Recruit Pro

This directory contains SQL migration scripts for setting up your Supabase database.

## Setup Instructions

### Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Sign up for a free account
3. Click "New Project"
4. Choose a name (e.g., "ai-recruit-pro")
5. Choose a region closest to your users
6. Set a secure database password (save it!)
7. Wait for the project to be provisioned (2-3 minutes)

### Step 2: Run Migration Scripts

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New Query"
3. Open `001_initial_schema.sql` from this directory
4. Copy and paste the entire SQL into the editor
5. Click **Run** (or press Cmd/Ctrl + Enter)
6. Wait for "Success" message
7. Repeat steps 2-6 with `002_rls_policies.sql`

### Step 3: Get Your Credentials

1. In Supabase Dashboard, go to **Settings** → **API**
2. Copy the following values to your `.env` file:

```bash
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important:**
- `anon key` is for client-side queries (public, limited by RLS)
- `service_role key` is for backend admin operations (bypasses RLS)
- **NEVER** commit `service_role key` to frontend code!

### Step 4: Update Local .env File

Add these lines to your `/backend/.env` file:

```bash
# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Keep your existing variables
JWT_SECRET=your_jwt_secret
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=ai_recruit_pro
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
PORT=3000
```

## Migration Files

### 001_initial_schema.sql
Creates all database tables:
- `users` - User accounts with roles
- `jobs` - Job postings
- `candidate_profiles` - Candidate CVs and profiles
- `applications` - Job applications
- `interviews` - Interview schedules

Also creates:
- Indexes for performance
- Triggers for automatic `updated_at` timestamps
- Default admin user (email: admin@recruit.pro, password: admin123)

**⚠️ IMPORTANT:** Change the default admin password immediately!

### 002_rls_policies.sql
Enables Row Level Security (RLS) on all tables.
RLS adds a security layer at the database level.

Policies created:
- Public can view active jobs
- Users can manage their own profiles
- Employers can manage their own jobs
- Candidates can manage their own applications
- And more...

**Note:** Many policies use application-level filtering (set to `true`) for flexibility.
The backend still enforces authorization logic.

## Verification

### Verify Tables Created

Run this in Supabase SQL Editor:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
```

Expected output:
- applications
- candidate_profiles
- interviews
- jobs
- users

### Verify RLS Enabled

```sql
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;
```

All tables should have `rowsecurity = true`.

### Verify Policies Created

```sql
SELECT tablename, policyname
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

You should see multiple policies for each table.

## Troubleshooting

### Error: "relation already exists"

This means a table already exists. You can either:
1. Drop the table: `DROP TABLE tablename CASCADE;`
2. Or start fresh: Drop all tables and re-run migration

### Error: "must be owner of table xxx"

This happens if you're not logged in as the database owner. Make sure you're in the Supabase SQL Editor (not connecting externally).

### RLS Policies Too Restrictive?

If policies are blocking legitimate operations, you can:
1. Temporarily disable RLS: `ALTER TABLE tablename DISABLE ROW LEVEL SECURITY;`
2. Or modify specific policies in Supabase SQL Editor
3. Or use `service_role` key in backend to bypass RLS

## Next Steps

After running migrations:
1. ✅ Database schema is ready
2. ✅ RLS policies are in place
3. ✅ You have Supabase credentials
4. Continue with backend GraphQL setup

## Useful Supabase Queries

### View all data in a table
```sql
SELECT * FROM users;
```

### Count rows in each table
```sql
SELECT
    'users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'jobs', COUNT(*) FROM jobs
UNION ALL
SELECT 'applications', COUNT(*) FROM applications;
```

### Reset entire database (⚠️ DANGER!)
```sql
DROP TABLE IF EXISTS interviews CASCADE;
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS candidate_profiles CASCADE;
DROP TABLE IF EXISTS jobs CASCADE;
DROP TABLE IF EXISTS users CASCADE;
```

Then re-run the migration scripts.

## Support

If you encounter issues:
1. Check Supabase Dashboard → Logs
2. Review the SQL error message carefully
3. Make sure you're using the correct keys (anon vs service_role)
4. Verify RLS policies aren't too restrictive

## Migration History

- **001_initial_schema.sql** - Initial database schema
- **002_rls_policies.sql** - Row Level Security setup
