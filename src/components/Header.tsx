import { useState } from "react";
import { Search, Mic, Video, Bell, User, Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
  onNavigate: (view: string) => void;
  onUploadClick: () => void;
}

export default function Header({ onMenuClick, onNavigate, onUploadClick }: HeaderProps) {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-white flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Menu size={24} />
        </button>
        <div 
          onClick={() => onNavigate("home")}
          className="flex items-center gap-1 cursor-pointer"
        >
          <div className="w-8 h-6 bg-red-600 rounded-lg flex items-center justify-center">
            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[7px] border-l-white border-b-[4px] border-b-transparent ml-0.5" />
          </div>
          <span className="font-bold text-xl tracking-tighter">TubeClone</span>
        </div>
      </div>

      <div className="flex-1 max-w-[720px] flex items-center gap-4 px-4">
        <div className="flex flex-1">
          <div className="flex flex-1 items-center border border-gray-300 rounded-l-full px-4 py-1.5 focus-within:border-blue-500 shadow-inner">
            <Search size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="w-full outline-none text-base"
            />
          </div>
          <button className="bg-gray-50 border border-l-0 border-gray-300 rounded-r-full px-5 py-1.5 hover:bg-gray-100 transition-colors">
            <Search size={20} className="text-gray-600" />
          </button>
        </div>
        <button className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors hidden sm:block">
          <Mic size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={onUploadClick}
          className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-full transition-colors hidden md:flex"
        >
          <Video size={20} />
          <span className="text-sm font-medium">Create</span>
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:block">
          <Bell size={24} />
        </button>
        <button 
          onClick={() => onNavigate("your-channel")}
          className="p-1.5 hover:bg-gray-100 rounded-full transition-colors overflow-hidden w-10 h-10 flex items-center justify-center"
        >
          {!avatarError ? (
            <img 
              src="/images/avatar.png" 
              alt="User" 
              className="w-full h-full object-cover rounded-full"
              onError={() => setAvatarError(true)}
              referrerPolicy="no-referrer"
            />
          ) : (
            <User size={24} />
          )}
        </button>
      </div>
    </header>
  );
}
