import React, { useState, useRef, ChangeEvent, DragEvent } from "react";
import { Upload, X, FileVideo, CheckCircle2, Loader2, AlertCircle, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UploadViewProps {
  onClose: () => void;
  onUpload: (video: any) => void;
}

export default function UploadView({ onClose, onUpload }: UploadViewProps) {
  const [step, setStep] = useState<"select" | "details" | "uploading" | "success">("select");
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isError, setIsError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
      setTitle(file.name.split('.')[0]);
      setStep("details");
    }
  };

  const handlePublish = async () => {
    if (!selectedFile) return;

    setStep("uploading");
    setProgress(0);
    setIsError(false);

    const formData = new FormData();
    formData.append("video", selectedFile);
    formData.append("title", title || fileName.split('.')[0]);
    formData.append("description", description);
    formData.append("channelName", "My Channel");
    formData.append("category", "All");

    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        const percentComplete = (event.loaded / event.total) * 100;
        setProgress(percentComplete);
      }
    });

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const newVideo = JSON.parse(xhr.responseText);
        onUpload(newVideo);
        setStep("success");
      } else {
        setIsError(true);
        setStep("details");
      }
    });

    xhr.addEventListener("error", () => {
      setIsError(true);
      setStep("details");
    });

    xhr.open("POST", "/api/upload");
    xhr.send(formData);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("video/")) {
      setSelectedFile(file);
      setFileName(file.name);
      setTitle(file.name.split('.')[0]);
      setStep("details");
    } else {
      console.warn("Invalid file type");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold">Upload videos</h2>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
              <AlertCircle size={20} />
            </button>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {step === "select" && (
              <motion.div 
                key="select"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-6">
                  <Upload size={48} />
                </div>
                <p className="text-lg font-medium mb-2">Drag and drop video files to upload</p>
                <p className="text-gray-500 text-sm mb-8 text-center max-w-md">
                  Your videos will be private until you publish them.
                </p>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept="video/*"
                  className="hidden"
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                >
                  Select Files
                </button>
              </motion.div>
            )}

            {step === "uploading" && (
              <motion.div 
                key="uploading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <div className="w-full max-w-md">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <FileVideo className="text-blue-600" size={24} />
                      <span className="font-bold truncate max-w-[200px]">{fileName}</span>
                    </div>
                    <span className="text-blue-600 font-bold">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-center text-gray-500 mt-6 flex items-center justify-center gap-2">
                    <Loader2 size={18} className="animate-spin" />
                    Uploading... Please keep this page open.
                  </p>
                </div>
              </motion.div>
            )}

            {step === "details" && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                <div className="md:col-span-2 space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">Details</h3>
                    {isError && (
                      <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-xl text-sm font-bold animate-pulse">
                        <AlertCircle size={18} />
                        Upload failed. Please try again.
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-6">
                    <div className="relative">
                      <label className="absolute -top-2.5 left-4 px-1 bg-white text-xs font-bold text-blue-600">Title (required)</label>
                      <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-4 border-2 border-blue-600 rounded-xl outline-none"
                      />
                    </div>
                    
                    <div className="relative">
                      <label className="absolute -top-2.5 left-4 px-1 bg-white text-xs font-bold text-gray-500">Description</label>
                      <textarea 
                        placeholder="Tell viewers about your video"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl outline-none h-32 focus:border-blue-600 transition-colors"
                      />
                    </div>

                    <div>
                      <h4 className="font-bold mb-2">Thumbnail</h4>
                      <p className="text-sm text-gray-500 mb-4">Select or upload a picture that shows what's in your video.</p>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="aspect-video bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-200 transition-colors">
                          <Upload size={20} />
                          <span className="text-[10px] font-bold mt-1 uppercase">Upload</span>
                        </div>
                        <div className="aspect-video bg-gray-200 rounded-xl"></div>
                        <div className="aspect-video bg-gray-200 rounded-xl"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                    <div className="aspect-video bg-black flex items-center justify-center">
                      <FileVideo size={48} className="text-white/20" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">Video link</p>
                      <p className="text-sm text-blue-600 font-medium truncate mb-4">https://tubeclone.be/v/xyz123</p>
                      <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">Filename</p>
                      <p className="text-sm font-medium truncate">{fileName}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={handlePublish}
                    className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                  >
                    Publish Video
                  </button>
                </div>
              </motion.div>
            )}

            {step === "success" && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-bold mb-2">Video published!</h3>
                <p className="text-gray-500 mb-8 max-w-md">
                  Your video is now live on TubeClone. You can share the link with your friends and family.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={onClose}
                    className="px-8 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors"
                  >
                    Go to Dashboard
                  </button>
                  <button 
                    onClick={() => setStep("select")}
                    className="px-8 py-3 bg-gray-100 text-black rounded-full font-bold hover:bg-gray-200 transition-colors"
                  >
                    Upload Another
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 text-[10px] text-gray-400 uppercase font-bold tracking-widest text-center">
          By submitting your videos to TubeClone, you acknowledge that you agree to our Terms of Service and Community Guidelines.
        </div>
      </motion.div>
    </div>
  );
}
