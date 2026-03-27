import { MOCK_VIDEOS, Video } from "../types";
import { Flame, Music2, Gamepad2, Trophy } from "lucide-react";

interface TrendingViewProps {
  onVideoClick: (video: Video) => void;
}

export default function TrendingView({ onVideoClick }: TrendingViewProps) {
  const trendingTabs = [
    { icon: Flame, label: "Now", active: true },
    { icon: Music2, label: "Music" },
    { icon: Gamepad2, label: "Gaming" },
    { icon: Trophy, label: "Movies" },
  ];

  return (
    <div className="p-6 max-w-[1200px] mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600">
          <Flame size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Trending</h1>
      </div>

      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto scrollbar-hide">
        {trendingTabs.map((tab) => (
          <button
            key={tab.label}
            className={`px-8 py-4 font-bold text-sm uppercase tracking-wider transition-colors border-b-2 ${
              tab.active ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-6">
        {MOCK_VIDEOS.map((video) => (
          <div 
            key={video.id} 
            onClick={() => onVideoClick(video)}
            className="flex flex-col sm:flex-row gap-4 cursor-pointer group"
          >
            <div className="relative w-full sm:w-64 aspect-video rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
                {video.duration}
              </div>
            </div>
            <div className="flex flex-col min-w-0 py-1">
              <h3 className="text-lg font-bold line-clamp-2 leading-tight mb-1 group-hover:text-blue-600 transition-colors">
                {video.title}
              </h3>
              <div className="text-sm text-gray-600 mb-2">
                <span>{video.channelName}</span> • <span>{video.views}</span> • <span>{video.postedAt}</span>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2 hidden sm:block">
                This video is currently trending on TubeClone! Check out why millions of people are watching this amazing content from {video.channelName}.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
