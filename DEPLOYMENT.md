# Deployment Guide for RangManch Video Platform

## Environment Variables Required for Deployment

When deploying to Vercel or other platforms, ensure these environment variables are set:

### Required Environment Variables

```bash
# Database URL (for production, use a hosted database like PlanetScale, Supabase, etc.)
DATABASE_URL="your-production-database-url"

# NextAuth Configuration
NEXTAUTH_SECRET="your-very-secure-random-string-at-least-32-characters-long"
NEXTAUTH_URL="https://your-domain.vercel.app"

# Optional Upload Configuration
MAX_FILE_SIZE=50000000
ALLOWED_FILE_TYPES=video/mp4,video/webm,video/ogg
```

## For Vercel Deployment

1. **Environment Variables in Vercel Dashboard:**
   - Go to your project settings in Vercel
   - Navigate to Environment Variables
   - Add the variables listed above

2. **Database Setup:**
   - For production, replace SQLite with a hosted database
   - Recommended: PlanetScale (MySQL), Supabase (PostgreSQL), or Railway (PostgreSQL)
   - Update DATABASE_URL accordingly

3. **NextAuth Secret Generation:**
   ```bash
   # Generate a secure secret
   openssl rand -base64 32
   ```

## Database Migration for Production

If using a hosted database, you'll need to push the schema:

```bash
# After setting up DATABASE_URL for production
npx prisma db push
```

## Build Process

The application uses Next.js with the following build configuration:
- Static generation for most pages
- Dynamic API routes for authentication and file uploads
- Proper environment variable validation

## Troubleshooting Common Deployment Issues

1. **"Failed to collect page data for /api/auth/[...nextauth]"**
   - Ensure NEXTAUTH_SECRET is set
   - Verify DATABASE_URL is accessible
   - Check that all required environment variables are present

2. **Database Connection Issues**
   - Verify DATABASE_URL format is correct
   - Ensure database is accessible from your deployment platform
   - Run `npx prisma db push` to sync schema

3. **Environment Variable Validation Errors**
   - Check that all required variables in `src/env.js` are set
   - Use `SKIP_ENV_VALIDATION=1` only if necessary during build

## Production Database Recommendations

### PlanetScale (MySQL)
```bash
DATABASE_URL="mysql://username:password@host/database?sslaccept=strict"
```

### Supabase (PostgreSQL)
```bash
DATABASE_URL="postgresql://username:password@host:5432/database"
```

### Railway (PostgreSQL)
```bash
DATABASE_URL="postgresql://username:password@host:5432/database"
```

## Security Considerations

1. **NextAuth Secret:** Must be at least 32 characters and cryptographically secure
2. **Database Credentials:** Use environment variables, never commit credentials
3. **CORS:** Configure properly for your domain
4. **File Uploads:** Validate file types and sizes server-side