import React, { useState } from "react";
import { X, Sparkles, Image as ImageIcon, Loader2 } from "lucide-react";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (image: string, caption: string) => void;
}

export default function CreatePostModal({ isOpen, onClose, onSubmit }: CreatePostModalProps) {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  
  // AI assist state
  const [topic, setTopic] = useState("");
  const [mood, setMood] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  // Preset Unsplash links for easy choice if the user doesn't have a URL
  const presetPhotos = [
    { title: "Cozy Coffee", url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80" },
    { title: "Mountain Trail", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80" },
    { title: "Neon Tokyo Night", url: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=800&auto=format&fit=crop&q=80" },
    { title: "Plant Aesthetic", url: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80" },
    { title: "Art Studio", url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop&q=80" },
  ];

  const handleGenerateCaption = async () => {
    if (!topic.trim()) {
      setError("Please describe your post topic first to generate a caption.");
      return;
    }
    setError("");
    setIsGenerating(true);
    try {
      const res = await fetch("/api/gemini/caption-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          mood: mood || "positive and engaging",
          hashtagsPrompt: hashtags,
        }),
      });
      const data = await res.json();
      if (res.ok && data.caption) {
        setCaption(data.caption);
      } else {
        setError(data.error || "Failed to generate AI caption.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Failed to reach Gemini AI service. Make sure GEMINI_API_KEY is configured.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setError("Please provide or select an image URL for your post.");
      return;
    }
    onSubmit(imageUrl, caption || "Untitled post");
    // reset states
    setImageUrl("");
    setCaption("");
    setTopic("");
    setMood("");
    setHashtags("");
    onClose();
  };

  return (
    <div id="create-post-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-fade-in backdrop-blur-xs">
      <div 
        className="bg-white dark:bg-zinc-950 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-zinc-900 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Left Side: Image Preview & Presets Selection */}
        <div className="flex-1 bg-gray-50 dark:bg-zinc-900/50 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-100 dark:border-zinc-900">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-gray-500" />
                Step 1: Choose Media
              </h3>
              <button 
                className="md:hidden text-gray-450 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-900 p-1.5 rounded-full"
                onClick={onClose}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Custom Input URL */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1">
                Image URL (JPG / PNG)
              </label>
              <input
                type="url"
                required
                placeholder="Paste any photo URL..."
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  setError("");
                }}
                className="w-full text-xs px-3 py-2 bg-white dark:bg-zinc-900 text-gray-800 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            {/* Preset Library Choice */}
            <div className="mb-4">
              <span className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                Or select high quality presets:
              </span>
              <div className="flex flex-wrap gap-2">
                {presetPhotos.map((p) => (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => {
                      setImageUrl(p.url);
                      setError("");
                    }}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                      imageUrl === p.url
                        ? "bg-black text-white dark:bg-white dark:text-black border-transparent font-medium"
                        : "bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-650 dark:text-zinc-400 border-gray-200 dark:border-zinc-850"
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Picture Box Frame Preview */}
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 p-2 min-h-48 max-h-72 overflow-hidden relative">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Upload preview"
                className="max-h-full max-w-full rounded-lg object-contain"
                onError={() => setError("The image URL is invalid or blocked by CORS. Please try another.")}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="text-center p-6 space-y-2">
                <p className="text-xs text-gray-400 dark:text-zinc-500 font-medium">
                  Your image preview will be rendered here.
                </p>
                <p className="text-[10px] text-gray-400 dark:text-zinc-600">
                  Select a preset speed choice above or paste a custom link.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Meta Inputs & AI Caption Assist */}
        <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="hidden md:flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Step 2: Post Details
              </h3>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-zinc-900 p-1.5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* AI Generator Section */}
            <div className="mb-5 bg-gradient-to-br from-rose-50/50 via-purple-50/20 to-transparent dark:from-rose-950/10 dark:via-zinc-900/10 p-4 rounded-xl border border-rose-100/40 dark:border-zinc-900">
              <div className="flex items-center gap-1.5 mb-2.5">
                <Sparkles className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                  Gemini AI Caption Writer
                </span>
              </div>

              <div className="space-y-2 mb-3">
                <input
                  type="text"
                  placeholder="What is happening in the photo? (e.g. Hiking Seattle hills)"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white dark:bg-zinc-900 text-gray-800 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Mood (e.g. Cozy, Epic)"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full text-[11px] px-2.5 py-1.5 bg-white dark:bg-zinc-900 text-gray-800 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Hashtags hint..."
                    value={hashtags}
                    onChange={(e) => setHashtags(e.target.value)}
                    className="w-full text-[11px] px-2.5 py-1.5 bg-white dark:bg-zinc-900 text-gray-800 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleGenerateCaption}
                disabled={isGenerating || !topic.trim()}
                className="w-full font-medium text-xs bg-black text-white dark:bg-white dark:text-black py-2 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Baking Caption...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Write Custom Caption with AI
                  </>
                )}
              </button>
            </div>

            {/* Standard Caption Text Area */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1">
                Caption
              </label>
              <textarea
                rows={3}
                placeholder="Write a custom caption or use the AI Assist above..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-white dark:bg-zinc-900 text-gray-800 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:border-black dark:focus:border-white resize-none"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-500 font-medium mb-3">
                ⚠️ {error}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-zinc-900 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-semibold border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-900 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="flex-1 py-2.5 text-xs font-semibold bg-rose-500 text-white rounded-lg hover:bg-rose-600 active:scale-95 transition-all cursor-pointer shadow-sm shadow-rose-200/50 dark:shadow-none"
            >
              Share Post
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
