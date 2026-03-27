import { 
  Home, 
  PlaySquare, 
  Users, 
  Library, 
  History, 
  Clock, 
  ThumbsUp, 
  Flame, 
  ShoppingBag, 
  Music2, 
  Gamepad2, 
  Trophy,
  Settings,
  Flag,
  HelpCircle,
  MessageSquare,
  Video
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  currentView: string;
  onNavigate: (view: string) => void;
  onUploadClick: () => void;
}

export default function Sidebar({ isOpen, currentView, onNavigate, onUploadClick }: SidebarProps) {
  const mainItems = [
    { icon: Home, label: "Home", id: "home" },
    { icon: PlaySquare, label: "Shorts", id: "shorts" },
    { icon: Users, label: "Subscriptions", id: "subscriptions" },
  ];

  const libraryItems = [
    { icon: Library, label: "Library", id: "library" },
    { icon: History, label: "History", id: "history" },
    { icon: PlaySquare, label: "Your videos", id: "your-channel" },
    { icon: Clock, label: "Watch later", id: "watch-later" },
    { icon: ThumbsUp, label: "Liked videos", id: "liked-videos" },
  ];

  const exploreItems = [
    { icon: Flame, label: "Trending", id: "trending" },
    { icon: ShoppingBag, label: "Shopping", id: "shopping" },
    { icon: Music2, label: "Music", id: "music" },
    { icon: Gamepad2, label: "Gaming", id: "gaming" },
    { icon: Trophy, label: "Sports", id: "sports" },
  ];

  const settingItems = [
    { icon: Settings, label: "Settings", id: "settings" },
    { icon: Flag, label: "Report history", id: "report" },
    { icon: HelpCircle, label: "Help", id: "help" },
    { icon: MessageSquare, label: "Send feedback", id: "feedback" },
  ];

  if (!isOpen) {
    return (
      <aside className="fixed left-0 top-14 bottom-0 w-18 bg-white flex flex-col items-center py-2 z-40 hidden sm:flex">
        {mainItems.map((item) => (
          <button 
            key={item.label} 
            onClick={() => onNavigate(item.id)}
            className={`w-full flex flex-col items-center py-4 hover:bg-gray-100 rounded-lg transition-colors ${
              currentView === item.id ? "font-bold" : ""
            }`}
          >
            <item.icon size={24} strokeWidth={currentView === item.id ? 2.5 : 2} />
            <span className="text-[10px] mt-1">{item.label}</span>
          </button>
        ))}
        <button 
          onClick={onUploadClick}
          className="w-full flex flex-col items-center py-4 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Video size={24} />
          <span className="text-[10px] mt-1">Upload</span>
        </button>
        <button 
          onClick={() => onNavigate("library")}
          className={`w-full flex flex-col items-center py-4 hover:bg-gray-100 rounded-lg transition-colors ${
            currentView === "library" ? "font-bold" : ""
          }`}
        >
          <Library size={24} strokeWidth={currentView === "library" ? 2.5 : 2} />
          <span className="text-[10px] mt-1">Library</span>
        </button>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-60 bg-white overflow-y-auto scrollbar-hide z-40 px-3 py-2 hidden sm:block">
      <div className="space-y-1">
        {mainItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-5 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors ${
              currentView === item.id ? "bg-gray-100 font-medium" : ""
            }`}
          >
            <item.icon size={22} strokeWidth={currentView === item.id ? 2.5 : 2} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
        <button
          onClick={onUploadClick}
          className="w-full flex items-center gap-5 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <Video size={22} />
          <span className="text-sm">Upload</span>
        </button>
      </div>

      <hr className="my-3 border-gray-200" />

      <div className="space-y-1">
        <h3 className="px-3 py-2 text-base font-medium">Library</h3>
        {libraryItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-5 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors ${
              currentView === item.id ? "bg-gray-100 font-medium" : ""
            }`}
          >
            <item.icon size={22} strokeWidth={currentView === item.id ? 2.5 : 2} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <hr className="my-3 border-gray-200" />

      <div className="space-y-1">
        <h3 className="px-3 py-2 text-base font-medium">Explore</h3>
        {exploreItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-5 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors ${
              currentView === item.id ? "bg-gray-100 font-medium" : ""
            }`}
          >
            <item.icon size={22} strokeWidth={currentView === item.id ? 2.5 : 2} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <hr className="my-3 border-gray-200" />

      <div className="space-y-1">
        {settingItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-5 px-3 py-2.5 rounded-xl hover:bg-gray-100 transition-colors ${
              currentView === item.id ? "bg-gray-100 font-medium" : ""
            }`}
          >
            <item.icon size={22} strokeWidth={currentView === item.id ? 2.5 : 2} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="px-3 py-4 text-[12px] text-gray-500 font-medium leading-tight">
        <p>About Press Copyright</p>
        <p>Contact us Creators</p>
        <p>Advertise Developers</p>
        <p className="mt-3">Terms Privacy Policy & Safety</p>
        <p>How YouTube works</p>
        <p>Test new features</p>
        <p className="mt-4 text-gray-400">© 2026 Google LLC</p>
      </div>
    </aside>
  );
}
