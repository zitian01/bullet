import { Video } from '../types';

// Mock video data with various content
export const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Classic Anime Adventures: Doraemon & Friends',
    thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 596,
    views: 1250000,
    uploadDate: '2024-03-15',
    author: 'Anime Paradise',
    description: 'Classic anime episodes that bring back wonderful childhood memories'
  },
  {
    id: '2',
    title: 'FPS Gaming Guide: Complete Strategy Tutorial',
    thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: 653,
    views: 890000,
    uploadDate: '2024-03-14',
    author: 'Gaming Master',
    description: 'Detailed strategies and tips for the latest shooting games'
  },
  {
    id: '3',
    title: 'Cooking Tutorial: Authentic Mapo Tofu Recipe',
    thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: 420,
    views: 670000,
    uploadDate: '2024-03-13',
    author: 'Kitchen Master Chef',
    description: 'Step-by-step guide to making authentic Sichuan Mapo Tofu'
  },
  {
    id: '4',
    title: 'Live Music: Rock Band Epic Performance',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: 480,
    views: 2300000,
    uploadDate: '2024-03-12',
    author: 'Live Music Channel',
    description: 'Amazing rock music live performance that sets the stage on fire'
  },
  {
    id: '5',
    title: 'Tech Review: Latest Smartphone Deep Dive',
    thumbnail: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: 840,
    views: 1180000,
    uploadDate: '2024-03-11',
    author: 'Tech Frontier',
    description: 'Detailed review of the newest flagship smartphone release'
  },
  {
    id: '6',
    title: 'Travel Guide: Japan Cherry Blossom Season',
    thumbnail: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: 720,
    views: 950000,
    uploadDate: '2024-03-10',
    author: 'Global Travel',
    description: 'Complete travel guide for Japan cherry blossom season with top spots'
  },
  {
    id: '7',
    title: 'Fitness Tutorial: Beginner Complete Training Plan',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    duration: 960,
    views: 780000,
    uploadDate: '2024-03-09',
    author: 'Fitness Pro',
    description: 'Complete fitness training plan and exercise guidance for beginners'
  },
  {
    id: '8',
    title: 'Movie Analysis: Classic Sci-Fi Film Deep Dive',
    thumbnail: 'https://images.unsplash.com/photo-1489599735188-900b2d84651a?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    duration: 888,
    views: 1560000,
    uploadDate: '2024-03-08',
    author: 'Film Analyst',
    description: 'Deep analysis of classic sci-fi movies, exploring themes and details'
  },
  {
    id: '9',
    title: 'Programming Tutorial: React Beginner to Expert',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    duration: 1440,
    views: 2100000,
    uploadDate: '2024-03-07',
    author: 'Code Academy',
    description: 'Learn React framework development from scratch to advanced level'
  },
  {
    id: '10',
    title: 'Art Tutorial: Watercolor Landscape Painting',
    thumbnail: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    duration: 734,
    views: 340000,
    uploadDate: '2024-03-06',
    author: 'Art Studio',
    description: 'Detailed watercolor painting techniques and creative tips'
  },
  {
    id: '11',
    title: 'History Documentary: Ancient Silk Road Mysteries',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
    duration: 1200,
    views: 680000,
    uploadDate: '2024-03-05',
    author: 'History Channel',
    description: 'Explore the historical and cultural significance of the ancient Silk Road'
  },
  {
    id: '12',
    title: 'Pet Life: Cute Cat Funny Compilation',
    thumbnail: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    duration: 593,
    views: 3200000,
    uploadDate: '2024-03-04',
    author: 'Pet Paradise',
    description: 'Super cute cat daily funny moments compilation'
  },
  {
    id: '13',
    title: 'Financial Analysis: Stock Market Investment Strategies',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 780,
    views: 890000,
    uploadDate: '2024-03-03',
    author: 'Financial Observer',
    description: 'Professional analysis of current market trends and investment strategies'
  },
  {
    id: '14',
    title: 'Sports Highlights: Basketball Game Best Moments',
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: 2880,
    views: 1780000,
    uploadDate: '2024-03-02',
    author: 'Sports Channel',
    description: 'Most exciting basketball league game highlights and replays'
  },
  {
    id: '15',
    title: 'Study Tips: Effective Memory Techniques',
    thumbnail: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: 660,
    views: 1240000,
    uploadDate: '2024-03-01',
    author: 'Study Master',
    description: 'Share efficient learning and memory technique methods'
  },
  {
    id: '16',
    title: 'Fashion Guide: Spring Outfit Styling Tips',
    thumbnail: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: 540,
    views: 560000,
    uploadDate: '2024-02-29',
    author: 'Fashion Queen',
    description: 'Latest spring fashion trends and styling tips and advice'
  },
  // Additional videos for pagination testing
  {
    id: '17',
    title: 'Photography Tips: Portrait Photography Basics',
    thumbnail: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: 900,
    views: 720000,
    uploadDate: '2024-02-28',
    author: 'Photographer Pro',
    description: 'Detailed explanation of portrait photography basics and key points'
  },
  {
    id: '18',
    title: 'Math Class: High School Functions Explained',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: 1080,
    views: 980000,
    uploadDate: '2024-02-27',
    author: 'Math Teacher',
    description: 'Detailed explanation of high school mathematics function concepts'
  },
  {
    id: '19',
    title: 'Gardening Life: Home Flower Growing Guide',
    thumbnail: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    duration: 720,
    views: 450000,
    uploadDate: '2024-02-26',
    author: 'Garden Enthusiast',
    description: 'Complete guide to growing flowers at home with care tips'
  },
  {
    id: '20',
    title: 'Mental Health: Effective Stress Relief Methods',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=225&fit=crop',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    duration: 840,
    views: 1120000,
    uploadDate: '2024-02-25',
    author: 'Mental Health Counselor',
    description: 'Share effective stress relief methods and psychological adjustment techniques'
  }
];

// Helper functions for video data
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatViews = (views: number): string => {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
};

export const formatUploadDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) {
    return '1 day ago';
  } else if (diffDays < 30) {
    return `${diffDays} days ago`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return months === 1 ? '1 month ago' : `${months} months ago`;
  } else {
    const years = Math.floor(diffDays / 365);
    return years === 1 ? '1 year ago' : `${years} years ago`;
  }
};