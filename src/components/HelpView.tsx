import { useState } from "react";
import { 
  Search, HelpCircle, BookOpen, MessageCircle, ShieldCheck, 
  CheckCircle2, ChevronLeft, ExternalLink, ThumbsUp, ThumbsDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type HelpState = { view: "main" } | { view: "article", title: string, content: string };

export default function HelpView() {
  const [state, setState] = useState<HelpState>({ view: "main" });
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCategoryClick = (label: string) => {
    setState({ 
      view: "article", 
      title: label, 
      content: `This is a detailed help article about ${label}. It covers everything you need to know to get the most out of TubeClone. We provide step-by-step instructions and troubleshooting tips to ensure you have a smooth experience.`
    });
  };

  const renderArticle = (title: string, content: string) => (
    <div className="space-y-8">
      <div className="prose prose-lg max-w-none">
        <h2 className="text-3xl font-bold mb-6">{title}</h2>
        <p className="text-gray-600 leading-relaxed mb-6">{content}</p>
        
        <div className="space-y-4">
          <h4 className="font-bold">Step 1: Open the settings menu</h4>
          <p className="text-gray-500">Navigate to the top right corner and click on your profile icon to access the settings.</p>
          
          <h4 className="font-bold">Step 2: Select the relevant category</h4>
          <p className="text-gray-500">Choose the category that matches the issue you're experiencing.</p>
          
          <h4 className="font-bold">Step 3: Follow the on-screen instructions</h4>
          <p className="text-gray-500">Our automated tools will guide you through the process of resolving your issue.</p>
        </div>
      </div>

      <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-gray-500">Was this helpful?</span>
          <button onClick={() => showNotification("Thanks for your feedback!")} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ThumbsUp size={20} /></button>
          <button onClick={() => showNotification("Thanks for your feedback!")} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ThumbsDown size={20} /></button>
        </div>
        <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline">
          View in Help Center <ExternalLink size={16} />
        </button>
      </div>
    </div>
  );

  const renderMain = () => (
    <>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-6">How can we help you?</h1>
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Describe your issue" 
            className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                showNotification("Searching help database...");
              }
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {[
          { icon: BookOpen, label: "Getting Started", description: "Learn the basics of TubeClone" },
          { icon: ShieldCheck, label: "Safety & Privacy", description: "Stay safe while using the platform" },
          { icon: MessageCircle, label: "Community", description: "Connect with other creators" },
          { icon: HelpCircle, label: "Troubleshooting", description: "Fix common issues and errors" },
        ].map((cat) => (
          <div 
            key={cat.label} 
            onClick={() => handleCategoryClick(cat.label)}
            className="p-6 border border-gray-200 rounded-2xl hover:shadow-md cursor-pointer transition-all flex items-center gap-6"
          >
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <cat.icon size={28} />
            </div>
            <div>
              <h3 className="font-bold text-lg">{cat.label}</h3>
              <p className="text-gray-500 text-sm">{cat.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-black text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-2">Still need help?</h2>
          <p className="text-gray-400">Our support team is available 24/7 to assist you.</p>
        </div>
        <button 
          onClick={() => showNotification("Connecting to support agent...")}
          className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
        >
          Contact Support
        </button>
      </div>
    </>
  );

  return (
    <div className="p-8 max-w-[900px] mx-auto relative min-h-[80vh]">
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

      {state.view === "article" && (
        <button 
          onClick={() => setState({ view: "main" })}
          className="mb-8 flex items-center gap-2 text-gray-500 hover:text-black transition-colors font-bold"
        >
          <ChevronLeft size={20} /> Back to Help
        </button>
      )}

      <motion.div
        key={state.view}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {state.view === "main" ? renderMain() : renderArticle(state.title, state.content)}
      </motion.div>
    </div>
  );
}
