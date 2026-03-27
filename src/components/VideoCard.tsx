import { Video } from "../types";
import { MoreVertical } from "lucide-react";
import { motion } from "motion/react";

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-3 cursor-pointer group"
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${video.id}/640/360`;
          }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
      </div>

      <div className="flex gap-3 px-1">
        <div className="flex-shrink-0">
          <img
            src={video.channelAvatar}
            alt={video.channelName}
            className="w-9 h-9 rounded-full object-cover bg-gray-100"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://picsum.photos/seed/avatar-${video.id}/100/100`;
            }}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="text-base font-semibold leading-tight line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
            {video.title}
          </h3>
          <div className="text-sm text-gray-600 flex flex-col">
            <span className="hover:text-black transition-colors">{video.channelName}</span>
            <span>{video.views} • {video.postedAt}</span>
          </div>
        </div>
        <button className="p-1 h-fit opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical size={18} />
        </button>
      </div>
    </motion.div>
  );
}
