import { MOCK_VIDEOS, Video } from "../types";
import VideoCard from "./VideoCard";

interface SubscriptionsViewProps {
  onVideoClick: (video: Video) => void;
}

export default function SubscriptionsView({ onVideoClick }: SubscriptionsViewProps) {
  // Just show some videos as "subscriptions"
  const subscriptionVideos = MOCK_VIDEOS.slice(0, 4);

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Latest from your subscriptions</h2>
        <button className="text-blue-600 font-medium hover:bg-blue-50 px-3 py-1.5 rounded-full transition-colors">
          Manage
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
        {subscriptionVideos.map((video) => (
          <div key={video.id} onClick={() => onVideoClick(video)}>
            <VideoCard video={video} />
          </div>
        ))}
      </div>
    </div>
  );
}
