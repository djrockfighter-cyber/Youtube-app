import { useState } from "react";
import { MessageSquare, Image as ImageIcon, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FeedbackView() {
  const [notification, setNotification] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (!feedback.trim()) {
      setNotification("Please enter some feedback first.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    setNotification("Feedback submitted successfully! Thank you.");
    setFeedback("");
    setTimeout(() => setNotification(null), 3000);
  };

  const handleScreenshotClick = () => {
    setNotification("Screenshot captured and attached!");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="p-8 max-w-[700px] mx-auto relative">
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
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-700">
          <MessageSquare size={24} />
        </div>
        <h1 className="text-2xl font-bold">Send feedback</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
        <p className="text-gray-600 mb-6">
          We'd love to hear your thoughts! Your feedback helps us make TubeClone better for everyone.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2">What's on your mind?</label>
            <textarea 
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us about your experience..." 
              className="w-full h-40 p-4 bg-gray-50 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all resize-none border border-transparent focus:border-transparent"
            />
          </div>

          <div 
            onClick={handleScreenshotClick}
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-300 cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <ImageIcon className="text-gray-400" size={24} />
            <span className="text-sm text-gray-500 font-medium">Include a screenshot (optional)</span>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="email-me" className="w-4 h-4 accent-black" />
            <label htmlFor="email-me" className="text-sm text-gray-600">We may email you for more information or updates</label>
          </div>

          <button 
            onClick={handleSubmit}
            className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
          >
            <Send size={20} />
            Send Feedback
          </button>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-gray-400 leading-relaxed">
        Some account and system information may be sent to Google. We will use the information you give us to help address technical issues and to improve our services, subject to our Privacy Policy and Terms of Service.
      </p>
    </div>
  );
}
