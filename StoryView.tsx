import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Send, Flame } from "lucide-react";
import { Story, User } from "../types";

interface StoryViewProps {
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
  currentUser: User;
  onSendDMReply: (targetUserId: string, messageText: string) => void;
}

export default function StoryView({ stories, setStories, currentUser, onSendDMReply }: StoryViewProps) {
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [replyText, setReplyText] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleCreateStory = () => {
    const urlInput = prompt(
      "Enter a custom portrait image URL to add to your Story board, or leave blank to instantly compile an elegant neon landscape slide:",
      ""
    );
    if (urlInput === null) return; // user cancelled

    let finalUrl = urlInput.trim();
    if (!finalUrl) {
      finalUrl = "https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?w=500&auto=format&fit=crop&q=80"; // scenic sunset
    }

    const newStory: Story = {
      id: `story_me_${Date.now()}`,
      userId: "me",
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      mediaType: "image",
      url: finalUrl,
      createdAt: "Just now",
      isSeen: false
    };

    setStories(prev => [newStory, ...prev]);
    // Set activeStoryIdx to 0 so they can view their newly uploaded story instantly
    setActiveStoryIdx(0);
  };

  // Group stories by username to replicate standard story viewer
  const activeStory = activeStoryIdx !== null ? stories[activeStoryIdx] : null;

  useEffect(() => {
    if (activeStoryIdx === null) return;

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Go to next story or close
          if (activeStoryIdx < stories.length - 1) {
            setActiveStoryIdx(activeStoryIdx + 1);
            return 0;
          } else {
            setActiveStoryIdx(null);
            return 0;
          }
        }
        return prev + 1; // 1% every 50ms = 5s duration
      });
    }, 50);

    // Mark current story as seen
    const updated = [...stories];
    updated[activeStoryIdx] = { ...updated[activeStoryIdx], isSeen: true };
    setStories(updated);

    return () => clearInterval(interval);
  }, [activeStoryIdx, stories.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeStoryIdx !== null && activeStoryIdx > 0) {
      setActiveStoryIdx(activeStoryIdx - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeStoryIdx !== null) {
      if (activeStoryIdx < stories.length - 1) {
        setActiveStoryIdx(activeStoryIdx + 1);
      } else {
        setActiveStoryIdx(null);
      }
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !activeStory) return;

    // Send DM reply automatically using our message hook
    onSendDMReply(activeStory.userId, `Replied to your story: "${replyText}"`);
    setReplyText("");
    setIsSent(true);

    setTimeout(() => {
      setIsSent(false);
    }, 2000);
  };

  return (
    <div id="stories-section" className="w-full">
      {/* 1. Horizontal Scroll Story Tray */}
      <div id="stories-tray" className="flex items-center gap-4 py-4 px-1 overflow-x-auto no-scrollbar scroll-smooth">
        {/* Current user create story placeholder */}
        <div 
          onClick={handleCreateStory}
          className="flex flex-col items-center flex-shrink-0 cursor-pointer"
        >
          <div className="relative group">
            <div className="w-16 h-16 rounded-full p-[2px] bg-slate-100 dark:bg-zinc-800 flex items-center justify-center">
              <img
                src={currentUser.avatar}
                alt="Me"
                className="w-[60px] h-[60px] rounded-full object-cover border-2 border-white dark:border-black"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full text-white p-1 border-2 border-white dark:border-black shadow-md group-hover:scale-110 transition-transform">
              <span className="w-3 h-3 block text-[10px] leading-[10px] font-bold">+</span>
            </div>
          </div>
          <span className="text-xs text-gray-400 dark:text-zinc-500 mt-1.5 truncate w-16 text-center">
            Your Story
          </span>
        </div>

        {/* Stories list */}
        {stories.map((story, idx) => (
          <div
            id={`story-item-${story.id}`}
            key={story.id}
            onClick={() => setActiveStoryIdx(idx)}
            className="flex flex-col items-center flex-shrink-0 cursor-pointer group"
          >
            <div className={`w-16 h-16 rounded-full p-[2px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105 active:scale-95 ${
              story.isSeen 
                ? "bg-gray-200 dark:bg-zinc-800" 
                : "bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600"
            }`}>
              <img
                src={story.userAvatar}
                alt={story.username}
                className="w-[58px] h-[58px] rounded-full object-cover border-2 border-white dark:border-black bg-zinc-200"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs text-gray-700 dark:text-zinc-400 mt-1.5 truncate w-16 text-center">
              {story.username}
            </span>
          </div>
        ))}
      </div>

      {/* 2. Fullscreen Story Viewer Modal */}
      {activeStory && (
        <div 
          id="story-viewer-modal" 
          className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center select-none"
          onClick={() => setActiveStoryIdx(null)}
        >
          {/* Close button */}
          <button 
            id="close-story-viewer"
            onClick={() => setActiveStoryIdx(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50 p-2 bg-black/40 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Overlay components */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 z-40 max-w-lg w-full pointer-events-none">
            {activeStoryIdx! > 0 ? (
              <button
                onClick={handlePrev}
                className="p-2 rounded-full bg-black/45 text-white hover:bg-black/80 transition shadow-md pointer-events-auto"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <div />
            )}

            {activeStoryIdx! < stories.length - 1 ? (
              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-black/45 text-white hover:bg-black/80 transition shadow-md pointer-events-auto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <div />
            )}
          </div>

          {/* Content Wrapper */}
          <div 
            className="relative w-full max-w-md h-full md:h-[85vh] bg-zinc-950 flex flex-col md:rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Indicator / Progress Bars */}
            <div className="absolute top-0 inset-x-0 p-3 bg-gradient-to-b from-black/80 to-transparent z-45 space-y-3">
              {/* Timing Bars */}
              <div className="flex gap-1 w-full">
                {stories.map((s, idx) => {
                  let progressVal = 0;
                  if (idx < activeStoryIdx!) progressVal = 100;
                  if (idx === activeStoryIdx!) progressVal = progress;
                  
                  return (
                    <div key={s.id} className="h-1 bg-white/30 rounded-full flex-1 overflow-hidden">
                      <div 
                        className="h-full bg-white transition-all duration-75 ease-linear"
                        style={{ width: `${progressVal}%` }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Story owner metadata */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={activeStory.userAvatar}
                    alt={activeStory.username}
                    className="w-9 h-9 rounded-full object-cover border border-white/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-white text-sm font-semibold truncate max-w-[120px]">
                        {activeStory.username}
                      </span>
                      {activeStory.isVerified && (
                        <span className="w-3.5 h-3.5 bg-blue-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold">✓</span>
                      )}
                    </div>
                    <span className="text-white/60 text-xs">{activeStory.createdAt}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-bounce" />
                  <span className="text-white text-xs font-semibold">Active</span>
                </div>
              </div>
            </div>

            {/* Main Visual Image */}
            <div className="flex-1 flex items-center justify-center select-none bg-black">
              <img
                src={activeStory.url}
                alt="Story Content"
                className="max-h-full max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom Story Reply interaction or Viewer Analytics form */}
            <div className="p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-45">
              {activeStory.userId === "me" ? (
                /* Owner viewer statistics list overlay */
                <div className="bg-black/80 rounded-2xl p-4 border border-white/10 text-white space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="text-rose-400 font-extrabold text-sm">👁️ 842 views</span>
                      <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 bg-rose-500/10 text-rose-400 rounded-sm">Story Metrics</span>
                    </div>
                    <span className="text-[10px] text-zinc-400">Swiped up • Real-time</span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] text-zinc-300 font-semibold uppercase tracking-wider">Fake Story Viewers List</p>
                    <div className="flex gap-2.5 items-center overflow-x-auto no-scrollbar py-1">
                      <div className="relative shrink-0">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80" className="w-[30px] h-[30px] rounded-full object-cover border border-white/20" title="@cozy_bites viewed" />
                        <span className="absolute -bottom-1 -right-1 text-[8px]">🔥</span>
                      </div>
                      <div className="relative shrink-0">
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80" className="w-[30px] h-[30px] rounded-full object-cover border border-white/20" title="@cyber_architect viewed" />
                        <span className="absolute -bottom-1 -right-1 text-[8px]">✓</span>
                      </div>
                      <div className="relative shrink-0">
                        <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80" className="w-[30px] h-[30px] rounded-full object-cover border border-white/20" title="@feline_emperor viewed" />
                        <span className="absolute -bottom-1 -right-1 text-[8px]">👑</span>
                      </div>
                      <div className="relative shrink-0">
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80" className="w-[30px] h-[30px] rounded-full object-cover border border-white/20" title="@canvas_flow viewed" />
                      </div>
                      <div className="relative shrink-0">
                        <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80" className="w-[30px] h-[30px] rounded-full object-cover border border-white/20" title="@john viewed" />
                        <span className="absolute -bottom-1 -right-1 text-[8px] bg-rose-500 rounded-full w-2.5 h-2.5 flex items-center justify-center text-[5px]">M</span>
                      </div>
                      <span className="text-[10px] text-zinc-450 font-bold shrink-0 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                        +837 others
                      </span>
                    </div>
                  </div>
                  <p className="text-[8px] text-zinc-500 italic text-center">Customize metrics and filters in your creator settings dashboard.</p>
                </div>
              ) : (
                /* Regular DM story reply form */
                <>
                  <form onSubmit={handleSendReply} className="flex gap-3 items-center">
                    <input
                      type="text"
                      placeholder={`Reply to ${activeStory.username}...`}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="flex-1 bg-white/10 text-white text-sm px-4 py-3 rounded-full border border-white/20 focus:outline-none focus:border-white/50 placeholder-white/50"
                    />
                    
                    <button
                      type="submit"
                      disabled={!replyText.trim()}
                      className={`p-3 rounded-full transition-transform ${
                        replyText.trim()
                          ? "bg-rose-500 hover:bg-rose-600 hover:scale-105 active:scale-95 text-white"
                          : "bg-white/10 text-white/45 cursor-not-allowed"
                      }`}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Toast response message feedback */}
                  {isSent && (
                    <div className="absolute inset-x-4 bottom-16 bg-emerald-500 text-white text-center py-2 px-3 rounded-xl text-xs font-semibold transition-opacity animate-bounce">
                      Message sent to @{activeStory.username}!
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
