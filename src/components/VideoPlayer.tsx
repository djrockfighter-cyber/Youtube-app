import { Video } from "../types";
import { ArrowLeft, ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

interface VideoPlayerProps {
  video: Video;
  onBack: () => void;
}

export default function VideoPlayer({ video, onBack }: VideoPlayerProps) {
  // Extract YouTube ID from URL
  const getYouTubeID = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getYouTubeID(video.videoUrl);

  const handleDownload = () => {
    if (video.videoUrl.startsWith("/uploads/")) {
      // Local video download
      const link = document.createElement("a");
      link.href = video.videoUrl;
      link.download = `${video.title}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Download started!");
    } else {
      // YouTube or external video
      toast.error("Direct download for YouTube videos is not supported in this demo.", {
        description: "You can try using a third-party YouTube downloader."
      });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-6 max-w-[1700px] mx-auto">
      <div className="flex-1">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-4 shadow-2xl">
          <button 
            onClick={onBack}
            className="absolute top-4 left-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors lg:hidden"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="w-full h-full">
            {videoId ? (
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            ) : video.videoUrl ? (
              <video 
                src={video.videoUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white bg-gray-900">
                <p>Video unavailable</p>
              </div>
            )}
          </div>
        </div>

        <h1 className="text-xl font-bold mb-3">{video.title}</h1>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <img
              src={video.channelAvatar}
              alt={video.channelName}
              className="w-10 h-10 rounded-full object-cover bg-gray-100"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/avatar-${video.id}/100/100`;
              }}
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-bold leading-tight">{video.channelName}</span>
              <span className="text-xs text-gray-600">1.2M subscribers</span>
            </div>
            <button className="ml-4 bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <div className="flex items-center bg-gray-100 rounded-full">
              <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 rounded-l-full border-r border-gray-300 transition-colors">
                <ThumbsUp size={20} />
                <span className="text-sm font-medium">124K</span>
              </button>
              <button className="px-4 py-2 hover:bg-gray-200 rounded-r-full transition-colors">
                <ThumbsDown size={20} />
              </button>
            </div>
            <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
              <Share2 size={20} />
              <span className="text-sm font-medium">Share</span>
            </button>
            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
            >
              <Download size={20} />
              <span className="text-sm font-medium">Download</span>
            </button>
            <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl p-3 text-sm">
          <div className="font-bold mb-1">{video.views} • {video.postedAt}</div>
          <p className="whitespace-pre-wrap">
            This is a simulation of a YouTube video description. In a real application, this would contain detailed information about the video, links to social media, and more.
            {"\n\n"}
            #TubeClone #React #Tailwind #WebDevelopment
          </p>
        </div>
      </div>

      <div className="lg:w-[400px] flex flex-col gap-4">
        <h3 className="font-bold text-lg px-1">Up Next</h3>
        {/* Simplified related videos list */}
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex gap-2 cursor-pointer group">
            <div className="relative w-40 aspect-video rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
              <img
                src={`https://picsum.photos/seed/related-${i}/320/180`}
                alt="Related"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <h4 className="text-sm font-bold line-clamp-2 leading-tight mb-1">Related Video Title {i} - Amazing Content</h4>
              <span className="text-xs text-gray-600">Channel Name</span>
              <span className="text-xs text-gray-600">100K views • 1 day ago</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
