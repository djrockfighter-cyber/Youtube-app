import { History, Clock, ThumbsUp, PlaySquare, ListVideo } from "lucide-react";
import { MOCK_VIDEOS } from "../types";

export default function LibraryView() {
  const sections = [
    { icon: History, label: "History", count: "200+ videos" },
    { icon: Clock, label: "Watch later", count: "15 videos" },
    { icon: PlaySquare, label: "Your videos", count: "0 videos" },
    { icon: ThumbsUp, label: "Liked videos", count: "1.2K videos" },
  ];

  return (
    <div className="p-6 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {sections.map((section) => (
          <div key={section.label} className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100">
            <section.icon size={32} className="mb-3 text-gray-700" />
            <span className="font-bold text-lg">{section.label}</span>
            <span className="text-sm text-gray-500">{section.count}</span>
          </div>
        ))}
      </div>

      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ListVideo size={24} /> Playlists
          </h2>
          <button className="text-blue-600 font-medium">See all</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex flex-col gap-2 cursor-pointer group">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
                <img src={`https://picsum.photos/seed/playlist-${i}/320/180`} alt="Playlist" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                   <ListVideo size={32} />
                   <span className="text-sm font-bold mt-2">12 videos</span>
                </div>
              </div>
              <span className="font-bold text-sm line-clamp-1">My Awesome Playlist {i}</span>
              <span className="text-xs text-gray-500">Updated 2 days ago</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Recent</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_VIDEOS.slice(0, 4).map(video => (
            <div key={video.id} className="flex flex-col gap-2">
              <div className="aspect-video rounded-xl overflow-hidden bg-gray-200">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="font-bold text-sm line-clamp-2 leading-tight">{video.title}</span>
              <span className="text-xs text-gray-500">{video.channelName}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
