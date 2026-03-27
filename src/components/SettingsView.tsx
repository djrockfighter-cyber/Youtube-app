import { useState } from "react";
import { 
  User, Bell, Play, Shield, Monitor, Globe, Keyboard, 
  CheckCircle2, ChevronLeft, Moon, Sun, Languages, 
  Eye, EyeOff, Lock, Mail, Smartphone, CreditCard, Settings
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type SettingSection = "main" | "Account" | "Notifications" | "Playback" | "Privacy" | "Connected" | "Billing" | "Advanced";

export default function SettingsView() {
  const [currentSection, setCurrentSection] = useState<SettingSection>("main");
  const [notification, setNotification] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const renderAccount = () => (
    <div className="space-y-8">
      <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-3xl">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
          JD
        </div>
        <div>
          <h3 className="text-xl font-bold">John Doe</h3>
          <p className="text-gray-500">john.doe@example.com</p>
          <button className="text-blue-600 font-bold text-sm mt-2 hover:underline">Google Account Settings</button>
        </div>
      </div>

      <div className="space-y-6">
        <h4 className="font-bold text-lg">Your Channel</h4>
        <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gray-100 rounded-lg"><User size={20} /></div>
            <span className="font-medium">Channel status and features</span>
          </div>
          <button className="text-blue-600 font-bold text-sm">View</button>
        </div>
        <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gray-100 rounded-lg"><Shield size={20} /></div>
            <span className="font-medium">Create a new channel</span>
          </div>
          <button className="text-blue-600 font-bold text-sm">Create</button>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-8">
      <div className="space-y-4">
        <h4 className="font-bold text-lg">General</h4>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Subscriptions</p>
            <p className="text-sm text-gray-500">Notify me about activity from the channels I'm subscribed to</p>
          </div>
          <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" onChange={() => showNotification("Subscription notifications updated")} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Recommended videos</p>
            <p className="text-sm text-gray-500">Notify me of videos I might like based on what I watch</p>
          </div>
          <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" onChange={() => showNotification("Recommendation settings saved")} />
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-bold text-lg">Email notifications</h4>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Send me emails about my TubeClone activity</p>
          </div>
          <input type="checkbox" className="w-5 h-5 accent-blue-600" onChange={() => showNotification("Email preferences updated")} />
        </div>
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div className="space-y-8">
      <div className="space-y-6">
        <h4 className="font-bold text-lg">Manage what you share</h4>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gray-100 rounded-lg"><Lock size={20} /></div>
            <div>
              <p className="font-medium">Keep all my saved playlists private</p>
            </div>
          </div>
          <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" onChange={() => showNotification("Playlist privacy updated")} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gray-100 rounded-lg"><User size={20} /></div>
            <div>
              <p className="font-medium">Keep all my subscriptions private</p>
            </div>
          </div>
          <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" onChange={() => showNotification("Subscription privacy updated")} />
        </div>
      </div>

      <div className="p-6 bg-yellow-50 rounded-3xl border border-yellow-100">
        <h4 className="font-bold text-yellow-900 mb-2">Ads on TubeClone</h4>
        <p className="text-sm text-yellow-800">You may see ads based on your activity. You can manage your ad preferences in your Google Account.</p>
      </div>
    </div>
  );

  const renderMain = () => (
    <div className="flex flex-col gap-2">
      {[
        { id: "Account", icon: User, label: "Account", description: "Manage your account settings and channel preferences" },
        { id: "Notifications", icon: Bell, label: "Notifications", description: "Choose when and how you want to be notified" },
        { id: "Playback", icon: Play, label: "Playback and performance", description: "Control your video viewing experience" },
        { id: "Privacy", icon: Shield, label: "Privacy", description: "Manage what you share on TubeClone" },
        { id: "Connected", icon: Monitor, label: "Connected apps", description: "See which apps are connected to your account" },
        { id: "Billing", icon: Globe, label: "Billing and payments", description: "Manage your payment methods and subscriptions" },
        { id: "Advanced", icon: Keyboard, label: "Advanced settings", description: "More options for power users" },
      ].map((section) => (
        <div 
          key={section.id} 
          onClick={() => setCurrentSection(section.id as SettingSection)}
          className="flex items-start gap-6 p-6 hover:bg-gray-50 rounded-2xl cursor-pointer transition-colors border border-transparent hover:border-gray-200"
        >
          <div className="p-3 bg-gray-100 rounded-full text-gray-700">
            <section.icon size={24} />
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg font-bold">{section.label}</h3>
            <p className="text-gray-500 text-sm">{section.description}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-8 max-w-[1000px] mx-auto relative min-h-[80vh]">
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

      <div className="flex items-center gap-4 mb-8">
        {currentSection !== "main" && (
          <button 
            onClick={() => setCurrentSection("main")}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <h1 className="text-3xl font-bold">
          {currentSection === "main" ? "Settings" : currentSection}
        </h1>
      </div>
      
      <motion.div
        key={currentSection}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
      >
        {currentSection === "main" && renderMain()}
        {currentSection === "Account" && renderAccount()}
        {currentSection === "Notifications" && renderNotifications()}
        {currentSection === "Privacy" && renderPrivacy()}
        {["Playback", "Connected", "Billing", "Advanced"].includes(currentSection) && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-6">
              <Settings size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">{currentSection} settings are coming soon</h3>
            <p className="text-gray-500 max-w-sm">We're working hard to bring you more control over your TubeClone experience.</p>
          </div>
        )}
      </motion.div>

      {currentSection === "main" && (
        <div className="mt-12 p-8 bg-blue-50 rounded-3xl border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-blue-900 mb-2">TubeClone Premium</h2>
            <p className="text-blue-700">Get ad-free music, offline viewing, and more.</p>
          </div>
          <button 
            onClick={() => showNotification("Premium trial started!")}
            className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            Try it free
          </button>
        </div>
      )}
    </div>
  );
}
