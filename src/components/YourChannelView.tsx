import { useState } from "react";
import { MOCK_VIDEOS } from "../types";
import { Edit2, Share2, Play, Search, ChevronDown, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import VideoCard from "./VideoCard";

export default function YourChannelView() {
  const [notification, setNotification] = useState<string | null>(null);
  const myVideos = MOCK_VIDEOS.slice(0, 3);

  const handleAction = (label: string) => {
    setNotification(`${label} action triggered!`);
    setTimeout(() => setNotification(null), 3000);
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-white relative">
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-2xl z-50"
          >
            <CheckCircle2 size={20} className="text-green-400" />
            <span className="font-medium">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Banner */}
      <div className="w-full h-40 sm:h-60 bg-gradient-to-r from-blue-400 to-purple-500 relative">
        <button 
          onClick={() => handleAction("Edit Banner")}
          className="absolute bottom-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
        >
          <Edit2 size={20} />
        </button>
      </div>

      <div className="max-w-[1300px] mx-auto w-full px-4 sm:px-8 py-6">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-gray-200 border-4 border-white shadow-sm flex-shrink-0">
            <img 
              src="/images/avatar.png" 
              alt="My Channel" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/myavatar/200/200";
              }}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col items-center md:items-start flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold mb-1">My Awesome Channel</h1>
            <p className="text-gray-600 text-sm mb-4">@myawesomechannel • 1.2K subscribers • 15 videos</p>
            <p className="text-sm text-gray-500 max-w-2xl mb-6">
              Welcome to my channel! Here I share my journey in web development, design, and tech. Don't forget to subscribe for weekly updates!
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button 
                onClick={() => handleAction("Customize channel")}
                className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full font-bold text-sm transition-colors"
              >
                Customize channel
              </button>
              <button 
                onClick={() => handleAction("Manage videos")}
                className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full font-bold text-sm transition-colors"
              >
                Manage videos
              </button>
              <button 
                onClick={() => handleAction("Share channel")}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6 overflow-x-auto scrollbar-hide">
          {["Home", "Videos", "Shorts", "Playlists", "Community", "Channels", "About"].map((tab, i) => (
            <button 
              key={tab}
              onClick={() => handleAction(`Switch to ${tab}`)}
              className={`px-4 py-3 text-sm font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                i === 0 ? "border-black text-black" : "border-transparent text-gray-500 hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
          <button 
            onClick={() => handleAction("Search in channel")}
            className="px-4 py-3 text-gray-500"
          >
            <Search size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-xl font-bold">Videos</h2>
            <button 
              onClick={() => handleAction("Play all videos")}
              className="flex items-center gap-1 text-sm font-bold hover:bg-gray-100 px-2 py-1 rounded transition-colors"
            >
              <Play size={16} /> Play all
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
            {myVideos.map((video) => (
              <div key={video.id}>
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4">Created playlists</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[1, 2].map(i => (
              <div 
                key={i} 
                onClick={() => handleAction(`Open Playlist ${i}`)}
                className="flex flex-col gap-2 cursor-pointer group"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
                  <img src={`https://picsum.photos/seed/myplaylist-${i}/320/180`} alt="Playlist" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-y-0 right-0 w-1/3 bg-black/60 flex flex-col items-center justify-center text-white">
                     <span className="text-sm font-bold">12</span>
                     <ChevronDown size={20} />
                  </div>
                </div>
                <span className="font-bold text-sm">My Playlist {i}</span>
                <span className="text-xs text-gray-500">View full playlist</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
