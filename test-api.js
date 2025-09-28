// Test the tRPC API directly
const testAPI = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/trpc/video.getFeed?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22limit%22%3A20%7D%7D%7D');
    const data = await response.json();
    console.log('API Response:', JSON.stringify(data, null, 2));
    
    if (data[0]?.result?.data?.json?.videos) {
      console.log('\nVideos found:', data[0].result.data.json.videos.length);
      data[0].result.data.json.videos.forEach((video, index) => {
        console.log(`${index + 1}. ${video.title} - ${video.filePath} (${video.user.username})`);
      });
    } else {
      console.log('No videos in response');
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};

testAPI();