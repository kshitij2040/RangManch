import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create some demo videos for testing
  const demoVideos = [
    {
      id: 'demo-video-1',
      title: 'Welcome to VideoTok!',
      description: 'This is a demo video showcasing our platform',
      fileName: 'welcome.mp4',
      filePath: '/demo-videos/welcome.mp4',
      views: 1250,
      userId: 'demo-user-123',
    },
    {
      id: 'demo-video-2',
      title: 'Amazing Dance Moves',
      description: 'Check out these incredible dance moves!',
      fileName: 'dance.mp4',
      filePath: '/demo-videos/dance.mp4', 
      views: 2400,
      userId: 'demo-user-456',
    },
    {
      id: 'demo-video-3',
      title: 'Quick Cooking Tip',
      description: 'Learn this simple cooking trick in 30 seconds',
      fileName: 'cooking.mp4',
      filePath: '/demo-videos/cooking.mp4',
      views: 890,
      userId: 'demo-user-123',
    }
  ];

  for (const videoData of demoVideos) {
    const video = await prisma.video.upsert({
      where: { id: videoData.id },
      update: {},
      create: videoData,
    });
    console.log('Demo video created:', video.title);
  }

  // Create some demo likes
  const demoLikes = [
    { userId: 'demo-user-123', videoId: 'demo-video-2' },
    { userId: 'demo-user-456', videoId: 'demo-video-1' },
    { userId: 'demo-user-456', videoId: 'demo-video-3' },
  ];

  for (const likeData of demoLikes) {
    try {
      await prisma.like.create({
        data: likeData,
      });
      console.log('Demo like created');
    } catch (error) {
      // Like might already exist, ignore
      console.log('Like already exists or error:', error);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });