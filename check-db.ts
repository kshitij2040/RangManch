import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('=== USERS ===');
  const users = await prisma.user.findMany({
    select: {
      id: true,
      username: true,
      email: true,
    }
  });
  console.table(users);

  console.log('\n=== VIDEOS ===');
  const videos = await prisma.video.findMany({
    include: {
      user: {
        select: {
          id: true,
          username: true,
        }
      },
      _count: {
        select: {
          likes: true,
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
  console.table(videos.map(v => ({
    id: v.id,
    title: v.title,
    filePath: v.filePath,
    views: v.views,
    username: v.user.username,
    likes: v._count.likes,
    created: v.createdAt
  })));

  console.log('\n=== LIKES ===');
  const likes = await prisma.like.findMany({
    include: {
      user: {
        select: { username: true }
      },
      video: {
        select: { title: true }
      }
    }
  });
  console.table(likes.map(l => ({
    user: l.user.username,
    video: l.video.title || 'Untitled'
  })));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });