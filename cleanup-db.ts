import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🗑️  Starting database cleanup...\n');

  // Delete all likes first (foreign key dependency)
  console.log('Deleting all likes...');
  const deletedLikes = await prisma.like.deleteMany({});
  console.log(`✅ Deleted ${deletedLikes.count} likes`);

  // Delete all videos
  console.log('Deleting all videos...');
  const deletedVideos = await prisma.video.deleteMany({});
  console.log(`✅ Deleted ${deletedVideos.count} videos`);

  // Optional: Delete all users (uncomment if you want to remove users too)
  // console.log('Deleting all users...');
  // const deletedUsers = await prisma.user.deleteMany({});
  // console.log(`✅ Deleted ${deletedUsers.count} users`);

  // Delete auth-related tables
  console.log('Deleting auth sessions...');
  const deletedSessions = await prisma.session.deleteMany({});
  console.log(`✅ Deleted ${deletedSessions.count} sessions`);

  console.log('Deleting auth accounts...');
  const deletedAccounts = await prisma.account.deleteMany({});
  console.log(`✅ Deleted ${deletedAccounts.count} accounts`);

  console.log('Deleting verification tokens...');
  const deletedTokens = await prisma.verificationToken.deleteMany({});
  console.log(`✅ Deleted ${deletedTokens.count} verification tokens`);

  console.log('\n🎉 Database cleanup completed!');
  
  // Show remaining data
  console.log('\n📊 Remaining database contents:');
  const remainingUsers = await prisma.user.count();
  const remainingVideos = await prisma.video.count();
  const remainingLikes = await prisma.like.count();
  
  console.log(`Users: ${remainingUsers}`);
  console.log(`Videos: ${remainingVideos}`);
  console.log(`Likes: ${remainingLikes}`);
}

main()
  .catch((e) => {
    console.error('❌ Error during cleanup:', e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });