import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create demo user
  const hashedPassword = await bcrypt.hash('password123', 12);
  
  const demoUser = await prisma.user.upsert({
    where: { id: 'demo-user-123' },
    update: {},
    create: {
      id: 'demo-user-123',
      email: 'demo@videotok.com',
      username: 'demo_user',
      name: 'Demo User',
      password: hashedPassword,
      bio: 'Welcome to VideoTok! This is a demo user.',
    },
  });

  console.log('Demo user created:', demoUser);

  // Create another demo user for variety
  const demoUser2 = await prisma.user.upsert({
    where: { id: 'demo-user-456' },
    update: {},
    create: {
      id: 'demo-user-456',
      email: 'creator@videotok.com',
      username: 'content_creator',
      name: 'Content Creator',
      password: hashedPassword,
      bio: 'Creating amazing content for VideoTok!',
    },
  });

  console.log('Demo user 2 created:', demoUser2);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });