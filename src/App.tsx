import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import CategoryBar from "./components/CategoryBar";
import VideoCard from "./components/VideoCard";
import VideoPlayer from "./components/VideoPlayer";
import ShortsView from "./components/ShortsView";
import SubscriptionsView from "./components/SubscriptionsView";
import LibraryView from "./components/LibraryView";
import HistoryView from "./components/HistoryView";
import TrendingView from "./components/TrendingView";
import SettingsView from "./components/SettingsView";
import ReportHistoryView from "./components/ReportHistoryView";
import HelpView from "./components/HelpView";
import FeedbackView from "./components/FeedbackView";
import YourChannelView from "./components/YourChannelView";
import UploadView from "./components/UploadView";
import { MOCK_VIDEOS, Video } from "./types";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [videos, setVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [currentView, setCurrentView] = useState("home");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch("/api/videos");
        if (response.ok) {
          const serverVideos = await response.json();
          // Merge server videos with mock videos, server videos first
          setVideos([...serverVideos, ...MOCK_VIDEOS]);
        }
      } catch (error) {
        console.error("Failed to fetch videos:", error);
      }
    };

    fetchVideos();
    // Optional: Poll for new videos every 10 seconds
    const interval = setInterval(fetchVideos, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredVideos(videos);
    } else {
      setFilteredVideos(videos.filter(v => v.category === selectedCategory));
    }
  }, [selectedCategory, videos]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video);
    setCurrentView("video");
    window.scrollTo(0, 0);
  };

  const handleAddVideo = async (newVideo: Video) => {
    // Refresh the list from the server to ensure we have the latest state
    try {
      const response = await fetch("/api/videos");
      if (response.ok) {
        const serverVideos = await response.json();
        setVideos([...serverVideos, ...MOCK_VIDEOS]);
      }
    } catch (error) {
      // Fallback: add locally if fetch fails
      setVideos(prev => [newVideo, ...prev]);
    }
    setIsUploadOpen(false);
    setCurrentView("home");
    setSelectedCategory("All");
  };

  const handleBackToHome = () => {
    setSelectedVideo(null);
    setCurrentView("home");
    setSelectedCategory("All");
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    setSelectedVideo(null);
    if (view === "home") {
      setSelectedCategory("All");
    }
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    if (selectedVideo) {
      return <VideoPlayer video={selectedVideo} onBack={handleBackToHome} />;
    }

    switch (currentView) {
      case "home":
        return (
          <>
            <CategoryBar 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {filteredVideos.map((video) => (
                <div key={video.id} onClick={() => handleVideoClick(video)}>
                  <VideoCard video={video} />
                </div>
              ))}
            </div>
            {filteredVideos.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <p className="text-gray-500 text-lg">No videos found in this category.</p>
              </div>
            )}
          </>
        );
      case "shorts":
        return <ShortsView />;
      case "subscriptions":
        return <SubscriptionsView onVideoClick={handleVideoClick} />;
      case "library":
        return <LibraryView />;
      case "history":
        return <HistoryView />;
      case "trending":
        return <TrendingView onVideoClick={handleVideoClick} />;
      case "settings":
        return <SettingsView />;
      case "report":
        return <ReportHistoryView />;
      case "help":
        return <HelpView />;
      case "feedback":
        return <FeedbackView />;
      case "your-channel":
        return <YourChannelView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[80vh]">
            <h2 className="text-2xl font-bold mb-2">{currentView.charAt(0).toUpperCase() + currentView.slice(1)}</h2>
            <p className="text-gray-500">This view is currently under construction.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Toaster position="top-center" richColors />
      <Header 
        onMenuClick={toggleSidebar} 
        onNavigate={handleNavigate} 
        onUploadClick={() => setIsUploadOpen(true)}
      />
      
      {!selectedVideo && (
        <Sidebar 
          isOpen={isSidebarOpen} 
          currentView={currentView}
          onNavigate={handleNavigate}
          onUploadClick={() => setIsUploadOpen(true)}
        />
      )}

      <main className={`pt-14 transition-all duration-300 ${
        selectedVideo 
          ? "w-full" 
          : isSidebarOpen 
            ? "sm:ml-60" 
            : "sm:ml-18"
      }`}>
        {renderContent()}
      </main>

      {isUploadOpen && (
        <UploadView 
          onClose={() => setIsUploadOpen(false)} 
          onUpload={handleAddVideo}
        />
      )}
    </div>
  );
}
