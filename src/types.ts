export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  postedAt: string;
  duration: string;
  category: string;
}

export const MOCK_VIDEOS: Video[] = [
  {
    id: "1",
    title: "Building a YouTube Clone with React and Tailwind CSS",
    thumbnail: "https://i.ytimg.com/vi/vS_f90L_0M4/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=vS_f90L_0M4",
    channelName: "Code Master",
    channelAvatar: "https://picsum.photos/seed/ch1/100/100",
    views: "1.2M views",
    postedAt: "2 days ago",
    duration: "15:24",
    category: "Programming",
  },
  {
    id: "2",
    title: "The Future of AI: What to Expect in 2026",
    thumbnail: "https://i.ytimg.com/vi/0p_1QS_614E/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=0p_1QS_614E",
    channelName: "Tech Insider",
    channelAvatar: "https://picsum.photos/seed/ch2/100/100",
    views: "850K views",
    postedAt: "5 hours ago",
    duration: "10:12",
    category: "Technology",
  },
  {
    id: "3",
    title: "Top 10 Travel Destinations in Europe",
    thumbnail: "https://i.ytimg.com/vi/Lp6XlsB_v8s/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Lp6XlsB_v8s",
    channelName: "Wanderlust",
    channelAvatar: "https://picsum.photos/seed/ch3/100/100",
    views: "2.5M views",
    postedAt: "1 week ago",
    duration: "12:45",
    category: "Travel",
  },
  {
    id: "4",
    title: "Delicious 15-Minute Pasta Recipes",
    thumbnail: "https://i.ytimg.com/vi/9_5wHw6l11o/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=9_5wHw6l11o",
    channelName: "Chef's Table",
    channelAvatar: "https://picsum.photos/seed/ch4/100/100",
    views: "500K views",
    postedAt: "3 days ago",
    duration: "08:30",
    category: "Cooking",
  },
  {
    id: "5",
    title: "Morning Yoga Routine for Beginners",
    thumbnail: "https://i.ytimg.com/vi/v7AYKMP6rOE/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=v7AYKMP6rOE",
    channelName: "Health & Wellness",
    channelAvatar: "https://picsum.photos/seed/ch5/100/100",
    views: "1.1M views",
    postedAt: "1 month ago",
    duration: "20:00",
    category: "Fitness",
  },
  {
    id: "6",
    title: "Understanding Quantum Physics in 10 Minutes",
    thumbnail: "https://i.ytimg.com/vi/Usu9xZfabPM/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=Usu9xZfabPM",
    channelName: "Science Simplified",
    channelAvatar: "https://picsum.photos/seed/ch6/100/100",
    views: "3.2M views",
    postedAt: "2 weeks ago",
    duration: "10:05",
    category: "Science",
  },
  {
    id: "7",
    title: "The Art of Minimalist Living",
    thumbnail: "https://i.ytimg.com/vi/0C_7ZadKQRc/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=0C_7ZadKQRc",
    channelName: "Simple Life",
    channelAvatar: "https://picsum.photos/seed/ch7/100/100",
    views: "750K views",
    postedAt: "4 days ago",
    duration: "14:20",
    category: "Lifestyle",
  },
  {
    id: "8",
    title: "Exploring the Deep Sea: Hidden Wonders",
    thumbnail: "https://i.ytimg.com/vi/v64KOxKVLVg/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=v64KOxKVLVg",
    channelName: "Nature Quest",
    channelAvatar: "https://picsum.photos/seed/ch8/100/100",
    views: "4.8M views",
    postedAt: "3 weeks ago",
    duration: "18:50",
    category: "Nature",
  },
];

export interface Short {
  id: string;
  title: string;
  thumbnail: string;
  views: string;
}

export const SHORTS_VIDEOS: Short[] = [
  { id: "s1", title: "Insane Coding Hack! 💻", thumbnail: "https://picsum.photos/seed/short1/400/700", views: "1.2M" },
  { id: "s2", title: "Best Travel Spot 2026 ✈️", thumbnail: "https://picsum.photos/seed/short2/400/700", views: "850K" },
  { id: "s3", title: "Quick Pasta Recipe 🍝", thumbnail: "https://picsum.photos/seed/short3/400/700", views: "2.1M" },
  { id: "s4", title: "Morning Stretch 🧘", thumbnail: "https://picsum.photos/seed/short4/400/700", views: "500K" },
  { id: "s5", title: "Science Fact! 🧪", thumbnail: "https://picsum.photos/seed/short5/400/700", views: "3.5M" },
];

export const CATEGORIES = [
  "All",
  "Music",
  "Gaming",
  "Programming",
  "Technology",
  "Travel",
  "Cooking",
  "Fitness",
  "Science",
  "Lifestyle",
  "Nature",
  "News",
  "Live",
];
