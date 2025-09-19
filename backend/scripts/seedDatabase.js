require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Video = require('../src/models/Video');
const BulletComment = require('../src/models/BulletComment');

// Sample videos data (matching your current frontend data)
const sampleVideos = [
  {
    title: "Epic Gaming Moments Compilation",
    description: "Watch the most incredible gaming moments from top streamers and professional players. Features amazing plays, funny fails, and jaw-dropping skills.",
    src: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
    duration: "9:56",
    views: 1247832,
    likes: 45234,
    category: "Gaming",
    tags: ["gaming", "compilation", "highlights", "epic"],
    isFeatured: true
  },
  {
    title: "Anime Music Video Collection",
    description: "Beautiful animated music videos featuring the best soundtracks from popular anime series. Perfect for anime fans and music lovers.",
    src: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
    duration: "10:53",
    views: 892341,
    likes: 67123,
    category: "Animation",
    tags: ["anime", "music", "amv", "soundtrack"],
    isFeatured: true
  },
  {
    title: "Technology Explained Simply",
    description: "Complex technology concepts broken down into easy-to-understand explanations. Learn about AI, blockchain, quantum computing and more.",
    src: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    duration: "15:10",
    views: 634521,
    likes: 23456,
    category: "Technology",
    tags: ["tech", "education", "science", "innovation"]
  },
  {
    title: "Live Concert Performance",
    description: "Experience an amazing live music performance with incredible stage production and audience energy. HD quality audio and video.",
    src: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
    duration: "15:10",
    views: 567890,
    likes: 34567,
    category: "Music",
    tags: ["live", "concert", "music", "performance"]
  },
  {
    title: "Educational Science Documentary",
    description: "Explore fascinating scientific discoveries and learn about the wonders of our universe. Educational content for curious minds.",
    src: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
    duration: "60:09",
    views: 345678,
    likes: 12345,
    category: "Education",
    tags: ["science", "documentary", "learning", "education"]
  }
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bulletscreen');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Video.deleteMany({});
    await BulletComment.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@bulletscreen.com',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Created admin user');

    // Create sample user
    const sampleUser = new User({
      username: 'demo_user',
      email: 'demo@bulletscreen.com',
      password: 'demo123',
      role: 'user'
    });
    await sampleUser.save();
    console.log('Created sample user');

    // Create videos
    const videoPromises = sampleVideos.map(videoData => {
      const video = new Video({
        ...videoData,
        uploadedBy: adminUser._id
      });
      return video.save();
    });

    const createdVideos = await Promise.all(videoPromises);
    console.log(`Created ${createdVideos.length} videos`);

    // Create sample bullet comments
    const bulletComments = [
      {
        text: "This video is amazing!",
        video: createdVideos[0]._id,
        user: sampleUser._id,
        timestamp: 30,
        type: "scroll",
        color: "#ffffff"
      },
      {
        text: "Love this part!",
        video: createdVideos[0]._id,
        user: adminUser._id,
        timestamp: 45,
        type: "scroll",
        color: "#ff6b6b"
      },
      {
        text: "Awesome!",
        video: createdVideos[1]._id,
        user: sampleUser._id,
        timestamp: 60,
        type: "top",
        color: "#4ecdc4"
      },
      {
        text: "Great quality!",
        video: createdVideos[1]._id,
        user: adminUser._id,
        timestamp: 90,
        type: "bottom",
        color: "#ffeaa7"
      }
    ];

    const commentPromises = bulletComments.map(commentData => {
      const comment = new BulletComment(commentData);
      return comment.save();
    });

    await Promise.all(commentPromises);
    console.log(`Created ${bulletComments.length} bullet comments`);

    console.log('✅ Database seeded successfully!');
    console.log('👤 Admin user: admin@bulletscreen.com / admin123');
    console.log('👤 Demo user: demo@bulletscreen.com / demo123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();