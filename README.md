# VideoTok - Short Video Platform 🎬

A modern short-form video platform built with the T3 stack, inspired by TikTok. This project demonstrates end-to-end web development using Next.js, tRPC, Tailwind CSS, TypeScript, and Prisma.

## 🚀 Features

- **Video Upload & Management**: Upload videos with metadata, descriptions, and titles
- **Interactive Feed**: Browse videos with like functionality and engagement metrics
- **User Authentication**: Sign up/sign in system with NextAuth.js
- **Responsive Design**: Mobile-first design optimized for all screen sizes
- **Real-time Interactions**: Like/unlike videos with instant UI feedback
- **Database Integration**: SQLite database with Prisma ORM for data persistence

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with App Router, React, TypeScript
- **Styling**: Tailwind CSS for utility-first styling
- **Backend**: tRPC for type-safe API endpoints
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js with credential provider
- **File Upload**: Custom API routes with file system storage
- **Deployment Ready**: Built for production deployment

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- npm or yarn package manager
- Git (for version control)

## 🚦 Quick Start

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd video-platform
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your configuration:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Initialize Database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Open Application**
   Navigate to `http://localhost:3000` in your browser

## 📊 Database Schema

### Users Table
- `id`: Unique identifier (CUID)
- `email`: User's email address (unique)
- `username`: Display username (unique)
- `name`: Optional full name
- `password`: Hashed password for authentication
- `image`: Profile picture URL
- `bio`: User biography
- `createdAt`, `updatedAt`: Timestamps

### Videos Table
- `id`: Unique identifier (CUID)
- `title`: Optional video title
- `description`: Optional video description
- `fileName`: Original uploaded filename
- `filePath`: Server storage path
- `thumbnail`: Optional thumbnail URL
- `duration`: Video duration in seconds
- `views`: View count
- `userId`: Foreign key to user
- `createdAt`, `updatedAt`: Timestamps

### Likes Table
- `id`: Unique identifier (CUID)
- `userId`: Foreign key to user
- `videoId`: Foreign key to video
- `createdAt`: Timestamp
- **Unique constraint**: Prevents duplicate likes

### Authentication Tables
- `accounts`: NextAuth account linking
- `sessions`: User sessions
- `verificationtokens`: Email verification

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth configuration
│   │   ├── trpc/          # tRPC endpoint
│   │   └── upload/        # File upload API
│   ├── auth/              # Authentication pages
│   │   ├── signin/        # Sign in page
│   │   └── signup/        # Sign up page
│   ├── feed/              # Main video feed
│   ├── upload/            # Video upload page
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Landing page
├── server/                # Server-side code
│   ├── api/               # tRPC router configuration
│   │   ├── routers/       # API route handlers
│   │   ├── root.ts        # Main router
│   │   └── trpc.ts        # tRPC setup
│   └── auth.ts            # NextAuth configuration
├── lib/                   # Utility libraries
│   └── db.ts              # Prisma client setup
├── utils/                 # Client utilities
│   ├── api.ts             # tRPC client
│   └── trpc-provider.tsx  # React Query provider
└── styles/                # Global styles
    └── globals.css        # Tailwind base styles
```

## 🎯 Key Features Deep Dive

### Video Upload System
- **File Handling**: Custom API endpoint handles multipart form data
- **Storage**: Files stored in `public/uploads/` with unique timestamps
- **Metadata**: Title, description, and user association stored in database
- **Progress Tracking**: Real-time upload progress with visual feedback

### Feed Algorithm
- **Chronological Feed**: Videos displayed in reverse chronological order
- **Pagination Ready**: Infrastructure supports infinite scroll (demo uses sample data)
- **Engagement Metrics**: Displays likes, views, and user information

### Authentication Flow
- **Credential-based**: Email/username and password authentication
- **Session Management**: JWT-based sessions with NextAuth.js
- **Protected Routes**: Middleware protects authenticated areas
- **User Registration**: Complete sign-up flow with validation

### Responsive Design
- **Mobile First**: Optimized for mobile viewing experience
- **Video Container**: 9:16 aspect ratio matching TikTok format
- **Touch Interactions**: Mobile-friendly like buttons and navigation
- **Adaptive Layout**: Works seamlessly across desktop and mobile

## 🔧 API Endpoints

### tRPC Routes (`/api/trpc`)

#### Video Routes
- `video.getFeed`: Get paginated video feed
- `video.create`: Upload new video metadata
- `video.getById`: Get specific video details
- `video.getUserVideos`: Get user's uploaded videos
- `video.toggleLike`: Like/unlike a video
- `video.delete`: Delete user's own video

#### User Routes
- `user.getProfile`: Get current user profile
- `user.updateProfile`: Update user information
- `user.getUserStats`: Get user statistics

### REST API Routes

#### File Upload (`/api/upload`)
- `POST`: Handle video file uploads
- Returns: File path, filename, size, type

#### Authentication (`/api/auth/[...nextauth]`)
- NextAuth.js endpoints for authentication flow

## 🎨 Styling & UI

### Design System
- **Color Palette**: Black background with pink accent (#EC4899)
- **Typography**: Clean, readable fonts optimized for video content
- **Components**: Reusable UI components following modern design patterns

### Responsive Breakpoints
- **Mobile**: < 768px (primary focus)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧪 Testing & Development

### Development Tools
- **TypeScript**: Full type safety across the stack
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **Prisma Studio**: Database GUI for development

### Testing the Application
1. **User Registration**: Test sign up with email and username
2. **Video Upload**: Upload a video file and verify storage
3. **Feed Interaction**: Like videos and see counter updates
4. **Navigation**: Test all page transitions and responsive design

## 🚀 Deployment

### Environment Setup
1. Set production environment variables
2. Use PostgreSQL or MySQL for production database
3. Configure file storage (AWS S3, Cloudinary, etc.)
4. Set up proper NextAuth.js secrets

### Build Process
```bash
npm run build
npm start
```

### Deployment Platforms
- **Vercel**: Recommended for Next.js applications
- **Netlify**: Alternative deployment option
- **Railway/PlanetScale**: Database hosting options

## 🔒 Security Considerations

- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Zod schemas validate all user inputs
- **File Upload Security**: Type checking and size limits
- **CSRF Protection**: NextAuth.js provides CSRF protection
- **Environment Variables**: Sensitive data stored securely

## 📈 Performance Optimizations

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Database Indexing**: Proper indexes on frequently queried fields
- **Caching**: React Query caching for API responses

## 🐛 Known Issues & Limitations

- **Demo Mode**: Currently uses sample data for demonstration
- **File Storage**: Local storage (production should use cloud storage)
- **Video Processing**: No video transcoding or compression
- **Real-time Updates**: Likes update locally (websockets not implemented)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **T3 Stack**: For the excellent developer experience
- **Next.js Team**: For the amazing framework
- **Prisma Team**: For the fantastic ORM
- **tRPC Team**: For type-safe APIs
- **Tailwind CSS**: For utility-first styling

## 📞 Support

For questions or support:
- Open an issue on GitHub
- Review the documentation
- Check existing discussions

---

**Built with ❤️ using the T3 Stack**

*This project showcases modern web development practices and can serve as a template for building scalable social media applications.*
# RangManch
