import { MOCK_VIDEOS } from "../types";
import { Search, Trash2, Settings } from "lucide-react";

export default function HistoryView() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6 max-w-[1400px] mx-auto">
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-6">Watch history</h2>
        <div className="flex flex-col gap-6">
          {MOCK_VIDEOS.map((video) => (
            <div key={video.id} className="flex flex-col sm:flex-row gap-4 cursor-pointer group">
              <div className="relative w-full sm:w-64 aspect-video rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col min-w-0 py-1">
                <h3 className="text-lg font-bold line-clamp-2 leading-tight mb-1">{video.title}</h3>
                <div className="text-sm text-gray-600 mb-2">
                  <span>{video.channelName}</span> • <span>{video.views}</span>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 hidden sm:block">
                  This is a brief description of the video that would appear in the history list to give context to the user.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:w-80 flex flex-col gap-6">
        <div className="flex items-center border-b border-gray-300 pb-2 mb-2">
          <Search size={20} className="text-gray-500 mr-2" />
          <input type="text" placeholder="Search watch history" className="w-full outline-none bg-transparent" />
        </div>
        
        <div className="flex flex-col gap-4">
          <button className="flex items-center gap-4 text-sm font-medium hover:bg-gray-100 p-2 rounded-lg transition-colors">
            <Trash2 size={20} />
            Clear all watch history
          </button>
          <button className="flex items-center gap-4 text-sm font-medium hover:bg-gray-100 p-2 rounded-lg transition-colors">
            <Settings size={20} />
            Manage all history
          </button>
        </div>

        <div className="mt-4">
          <h4 className="font-bold text-sm mb-3">History type</h4>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="history-type" defaultChecked className="w-4 h-4 accent-black" />
              <span className="text-sm">Watch history</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="history-type" className="w-4 h-4 accent-black" />
              <span className="text-sm">Community</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
