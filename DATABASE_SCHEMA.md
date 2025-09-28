# Database Schema Documentation

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ Video : uploads
    User ||--o{ Like : creates
    Video ||--o{ Like : receives
    User ||--o{ Account : has
    User ||--o{ Session : has
    
    User {
        string id PK "CUID"
        string email UK "Email address"
        string username UK "Display username"
        string name "Full name (optional)"
        string password "Hashed password"
        string image "Profile picture URL"
        string bio "User biography"
        datetime createdAt "Created timestamp"
        datetime updatedAt "Updated timestamp"
    }
    
    Video {
        string id PK "CUID"
        string title "Video title (optional)"
        string description "Video description"
        string fileName "Original filename"
        string filePath "Server storage path"
        string thumbnail "Thumbnail URL (optional)"
        int duration "Duration in seconds"
        int views "View count"
        string userId FK "User ID"
        datetime createdAt "Created timestamp"
        datetime updatedAt "Updated timestamp"
    }
    
    Like {
        string id PK "CUID"
        string userId FK "User ID"
        string videoId FK "Video ID"
        datetime createdAt "Created timestamp"
    }
    
    Account {
        string id PK "CUID"
        string userId FK "User ID"
        string type "Account type"
        string provider "OAuth provider"
        string providerAccountId "Provider account ID"
        string refresh_token "Refresh token"
        string access_token "Access token"
        int expires_at "Token expiration"
        string token_type "Token type"
        string scope "Token scope"
        string id_token "ID token"
        string session_state "Session state"
    }
    
    Session {
        string id PK "CUID"
        string sessionToken UK "Session token"
        string userId FK "User ID"
        datetime expires "Expiration time"
    }
    
    VerificationToken {
        string identifier "Identifier"
        string token UK "Verification token"
        datetime expires "Expiration time"
    }
```

## Table Descriptions

### Core Tables

#### User
The main user table storing all user account information and profile data.
- **Primary Key**: `id` (CUID)
- **Unique Constraints**: `email`, `username`
- **Relationships**: One-to-many with Videos, Likes, Accounts, Sessions

#### Video
Stores all video metadata and file information.
- **Primary Key**: `id` (CUID)
- **Foreign Keys**: `userId` references User(id)
- **Relationships**: Many-to-one with User, One-to-many with Likes
- **File Storage**: `filePath` points to actual video file location

#### Like
Junction table for user-video like relationships.
- **Primary Key**: `id` (CUID)
- **Foreign Keys**: `userId` references User(id), `videoId` references Video(id)
- **Unique Constraint**: (`userId`, `videoId`) prevents duplicate likes
- **Relationships**: Many-to-one with both User and Video

### Authentication Tables (NextAuth.js)

#### Account
Stores OAuth account linking information for external providers.
- **Primary Key**: `id` (CUID)
- **Foreign Keys**: `userId` references User(id)
- **Purpose**: Links users with external OAuth providers (Google, GitHub, etc.)

#### Session
Manages user sessions and authentication state.
- **Primary Key**: `id` (CUID)
- **Foreign Keys**: `userId` references User(id)
- **Unique Constraints**: `sessionToken`
- **Purpose**: Tracks active user sessions

#### VerificationToken
Handles email verification and password reset tokens.
- **Composite Key**: (`identifier`, `token`)
- **Purpose**: Email verification and password reset workflows

## Indexes and Performance

### Recommended Indexes

```sql
-- User table
CREATE INDEX idx_user_email ON User(email);
CREATE INDEX idx_user_username ON User(username);

-- Video table
CREATE INDEX idx_video_userId ON Video(userId);
CREATE INDEX idx_video_createdAt ON Video(createdAt DESC);
CREATE INDEX idx_video_views ON Video(views DESC);

-- Like table
CREATE INDEX idx_like_userId ON Like(userId);
CREATE INDEX idx_like_videoId ON Like(videoId);
CREATE INDEX idx_like_user_video ON Like(userId, videoId);

-- Session table
CREATE INDEX idx_session_token ON Session(sessionToken);
CREATE INDEX idx_session_userId ON Session(userId);
```

## Data Relationships

### User → Videos (1:N)
- A user can upload multiple videos
- Each video belongs to exactly one user
- Cascade delete: When user is deleted, their videos are deleted

### User → Likes (1:N)
- A user can like multiple videos
- Each like belongs to exactly one user
- Cascade delete: When user is deleted, their likes are deleted

### Video → Likes (1:N)
- A video can receive multiple likes
- Each like belongs to exactly one video
- Cascade delete: When video is deleted, its likes are deleted

### Authentication Relationships
- User → Accounts (1:N): Support for multiple OAuth providers
- User → Sessions (1:N): Support for multiple active sessions

## Query Patterns

### Common Queries

#### Get User Feed
```sql
SELECT v.*, u.username, u.image, COUNT(l.id) as likeCount
FROM Video v
JOIN User u ON v.userId = u.id
LEFT JOIN Like l ON v.id = l.videoId
GROUP BY v.id
ORDER BY v.createdAt DESC
LIMIT 20 OFFSET ?;
```

#### Get User's Videos
```sql
SELECT v.*, COUNT(l.id) as likeCount
FROM Video v
LEFT JOIN Like l ON v.id = l.videoId
WHERE v.userId = ?
GROUP BY v.id
ORDER BY v.createdAt DESC;
```

#### Check if User Liked Video
```sql
SELECT id FROM Like
WHERE userId = ? AND videoId = ?
LIMIT 1;
```

#### Get User Statistics
```sql
SELECT 
  (SELECT COUNT(*) FROM Video WHERE userId = ?) as videoCount,
  (SELECT COUNT(*) FROM Like l JOIN Video v ON l.videoId = v.id WHERE v.userId = ?) as totalLikes,
  (SELECT SUM(views) FROM Video WHERE userId = ?) as totalViews;
```

## Database Migrations

The project uses Prisma migrations to manage database schema changes:

```bash
# Generate migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset
```

## Constraints and Validations

### Database Level
- **Foreign Key Constraints**: Ensure referential integrity
- **Unique Constraints**: Prevent duplicate emails/usernames/sessions
- **Composite Unique**: Prevent duplicate likes (userId + videoId)

### Application Level (Zod Schemas)
- **Email Validation**: Valid email format required
- **Password Strength**: Minimum 6 characters
- **File Type Validation**: Only video files accepted
- **File Size Limits**: Maximum upload size constraints

## Storage Considerations

### File Storage
- **Local Development**: Files stored in `public/uploads/`
- **Production**: Should use cloud storage (AWS S3, Cloudinary)
- **Naming Convention**: Timestamp-based filenames prevent conflicts

### Database Size Estimation
- **Small Scale** (1K users, 10K videos): ~10MB
- **Medium Scale** (100K users, 1M videos): ~1GB
- **Large Scale** (1M users, 10M videos): ~10GB

*Note: File storage size separate from database size*