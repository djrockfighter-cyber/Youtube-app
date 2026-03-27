import { SHORTS_VIDEOS } from "../types";
import { motion } from "motion/react";

export default function ShortsView() {
  return (
    <div className="p-4 flex flex-col items-center">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-[1200px]">
        {SHORTS_VIDEOS.map((short) => (
          <motion.div
            key={short.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-2 cursor-pointer group"
          >
            <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-200">
              <img
                src={short.thumbnail}
                alt={short.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 text-white font-bold text-sm drop-shadow-lg line-clamp-2">
                {short.title}
              </div>
            </div>
            <div className="text-xs text-gray-600 font-medium px-1">
              {short.views} views
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
