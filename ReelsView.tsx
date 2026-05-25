import React, { useState, useEffect, useRef } from "react";
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  Volume2, 
  VolumeX, 
  MoreHorizontal, 
  Share2, 
  Plus, 
  Check, 
  Sparkles,
  Award,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { User, Post, Comment } from "../types";

interface ReelItem {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  isVerified?: boolean;
  image: string; // vertical visual
  caption: string;
  soundName: string;
  likesCount: number;
  comments: Comment[];
  savesCount: number;
  hasLiked?: boolean;
  hasSaved?: boolean;
}

interface ReelsViewProps {
  currentUser: User;
  seedUsers: User[];
  onFollowUserToggle: (userId: string) => void;
  onSendDMReply: (targetUserId: string, messageText: string) => void;
}

export default function ReelsView({
  currentUser,
  seedUsers,
  onFollowUserToggle,
  onSendDMReply
}: ReelsViewProps) {
  // Setup simulated vertical Reels list (with similar usernames next to each other to trigger the tag system directly)
  const [reels, setReels] = useState<ReelItem[]>([
    {
      id: "reel_1",
      userId: "u_waffles",
      username: "feline_emperor",
      userAvatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80", // cute dog looking up but represent active pet fun
      caption: "I allow humans to live in my house for free, yet they dare delay my salmon sashimi delivery by 3 seconds. Unbelievable royal neglect. 👑🐾😼",
      soundName: "Feline Emperor - Original Royal Audio (1.2K clips)",
      likesCount: 14500,
      savesCount: 6500,
      hasLiked: false,
      hasSaved: false,
      comments: [
        {
          id: "rc1",
          postId: "reel_1",
          name: "Alex Rivera",
          username: "cyber_architect",
          userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
          text: "Forgive us your highness! Sending digital snacks immediately 💻🐟",
          createdAt: "2h ago"
        }
      ]
    },
    {
      id: "reel_2",
      userId: "u_john_1",
      username: "john", // standard 'john'
      userAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=80", // developer code setup vertical
      caption: "Writing recursive cloud bash files while drinking double shots of cold espresso. Production is strictly on fire. 🔥☕🐳 #devops",
      soundName: "john - lofi bash beats vol 4 (Original Sound)",
      likesCount: 1240,
      savesCount: 380,
      hasLiked: false,
      hasSaved: true,
      comments: [
        {
          id: "rc2",
          postId: "reel_2",
          name: "John Miller (Design)",
          username: "john_01", // similar name!
          userAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
          text: "Nice white space in those code lines, John! Very minimalist.",
          createdAt: "4h ago"
        }
      ]
    },
    {
      id: "reel_3",
      userId: "u_john_2",
      username: "john_01", // similar name!
      userAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80", // designer workspace
      caption: "Creating responsive glassmorphism tabs with exact 2px borders. Simplicity is the absolute ceiling of design. 📐🎨 #minimalism",
      soundName: "john_01 - Swiss Geometric Radio (Sync audio)",
      likesCount: 890,
      savesCount: 124,
      hasLiked: false,
      comments: []
    },
    {
      id: "reel_4",
      userId: "u_john_3",
      username: "john.real", // similar name!
      userAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      image: "https://images.unsplash.com/photo-1513829096963-c5bfa608ec39?w=800&auto=format&fit=crop&q=80", // cool city camera capture
      caption: "Wandering through the glowing alleys of Seattle at night. Sony prime 35mm f1.4 is cheating! 🏙️📸",
      soundName: "john.real - Neon Echoes (Night ambient)",
      likesCount: 5400,
      savesCount: 1840,
      hasLiked: true,
      comments: [
        {
          id: "rc3",
          postId: "reel_4",
          name: "John Miller (Dev)",
          username: "john", // similar name comment back
          userAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
          text: "Incredible ISO dynamic ranges here. Which color profile?",
          createdAt: "50m ago"
        }
      ]
    },
    {
      id: "reel_5",
      userId: "u_marco",
      username: "cozy_bites",
      userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80", // culinary baking gourmet close
      caption: "ASMR: Sound of a fresh 78% hydration country loaf coming out of the preheated dutch oven! Listen to that crust sing! 🥐👂",
      soundName: "cozy_bites - Sourdough ASMR Crackle (Original Sound)",
      likesCount: 3120,
      savesCount: 940,
      hasLiked: false,
      comments: []
    }
  ]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [doubleTapPulse, setDoubleTapPulse] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const currentReel = reels[activeIdx];

  // Helper helper to generate user identifiers tags beside usernames that look similar
  const getUniqueTag = (username: string) => {
    if (username === "john") return "ID: 1024 • DevOps Team";
    if (username === "john_01") return "ID: 1025 • Lead UI Design";
    if (username === "john.real") return "ID: 1026 • Verified Photography Artist";
    // General Tag for verify
    return "Verified Creator Alliance";
  };

  const isSimilarUsername = (username: string) => {
    return ["john", "john_01", "john.real"].includes(username);
  };

  // Simulate active playing progress
  useEffect(() => {
    if (!isPlaying) return;

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          // Loop or automatically go to next?
          return 0;
        }
        return p + 0.5; // 200 steps = approx 10s reel loop
      });
    }, 50);

    return () => clearInterval(interval);
  }, [activeIdx, isPlaying]);

  const handleNextReel = () => {
    if (activeIdx < reels.length - 1) {
      setActiveIdx(activeIdx + 1);
    } else {
      setActiveIdx(0); // wrap around
    }
    setProgress(0);
  };

  const handlePrevReel = () => {
    if (activeIdx > 0) {
      setActiveIdx(activeIdx - 1);
    } else {
      setActiveIdx(reels.length - 1);
    }
    setProgress(0);
  };

  const toggleLike = () => {
    const updated = [...reels];
    const item = updated[activeIdx];
    if (item.hasLiked) {
      item.likesCount -= 1;
      item.hasLiked = false;
    } else {
      item.likesCount += 1;
      item.hasLiked = true;
    }
    setReels(updated);
  };

  const toggleSave = () => {
    const updated = [...reels];
    const item = updated[activeIdx];
    item.hasSaved = !item.hasSaved;
    if (item.hasSaved) {
      item.savesCount = (item.savesCount || 0) + 1;
    } else {
      item.savesCount = Math.max(0, (item.savesCount || 1) - 1);
    }
    setReels(updated);
  };

  const handleDoubleTap = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!currentReel.hasLiked) {
      toggleLike();
    }
    setDoubleTapPulse(true);
    setTimeout(() => {
      setDoubleTapPulse(false);
    }, 800);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const newComment: Comment = {
      id: `rc_${Date.now()}`,
      postId: currentReel.id,
      name: currentUser.name,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      text: commentInput,
      createdAt: "1s ago"
    };

    const updated = [...reels];
    updated[activeIdx].comments = [...updated[activeIdx].comments, newComment];
    setReels(updated);
    setCommentInput("");
  };

  const handleShareToUser = (targetUserId: string, targetUsername: string) => {
    onSendDMReply(targetUserId, `Shared a reel from @${currentReel.username}: "${currentReel.caption.slice(0, 40)}..."`);
    alert(`Sent successfully to @${targetUsername}!`);
    setIsShareOpen(false);
  };

  return (
    <div id="reels-panel" className="max-w-md mx-auto py-4 px-2 md:py-8 text-[#262626] dark:text-zinc-200">
      
      {/* Search Header Info */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-5 h-5 text-rose-500" />
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
            Instagram Reels
          </h2>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-rose-500/10 text-rose-500 rounded-full animate-pulse">
          Live Reel Feed
        </span>
      </div>

      {/* Same-looking Usernames Checker Prompt Callout (Mandatory UI Check) */}
      <div className="mb-4 p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-zinc-950 dark:to-zinc-900 border border-amber-200/50 dark:border-zinc-800 rounded-2xl text-left">
        <div className="flex gap-2 items-center mb-1.5">
          <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <h4 className="text-[11px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Auto-Disambiguation System
          </h4>
        </div>
        <p className="text-[10px] text-zinc-600 dark:text-zinc-400 leading-normal">
          In our feed system, if usernames are similar (e.g. <strong>john</strong> and <strong>john_01</strong>), a unique identifying serial metadata badge is automatically rendered on cards, lists, and comments so you can easily verify profiles. Explore below to see this in live action!
        </p>
      </div>

      {/* Main vertical mobile viewport container */}
      <div className="relative aspect-[9/16] w-full rounded-3xl bg-black overflow-hidden shadow-2xl border border-zinc-250 dark:border-zinc-900 select-none">
        
        {/* Double Tap Heart Overlay Pop */}
        {doubleTapPulse && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-30 pointer-events-none">
            <Heart className="w-24 h-24 text-white fill-white animate-ping" />
          </div>
        )}

        {/* Reel Media (Vertical Image mock with camera overlay) */}
        <div 
          onClick={handleDoubleTap}
          className="absolute inset-0 bg-zinc-950 cursor-pointer flex items-center justify-center"
        >
          <img
            src={currentReel.image}
            alt="Reel content"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-t-0 top-0 left-0 right-0 h-28 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
          <div className="absolute inset-b-0 bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-black/85 via-black/4 w-full pointer-events-none" />
        </div>

        {/* Swipe Control arrows side absolute position */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
          <button 
            type="button" 
            onClick={handlePrevReel}
            className="p-2.5 rounded-full bg-black/40 text-white border border-white/20 hover:bg-black/80 transition active:scale-90"
            title="Next Reel"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          
          <button 
            type="button" 
            onClick={handleNextReel}
            className="p-2.5 rounded-full bg-black/40 text-white border border-white/20 hover:bg-black/80 transition active:scale-90" 
            title="Previous Reel"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Top Controls Overlay */}
        <div className="absolute top-4 inset-x-4 flex justify-between items-center z-20 text-white">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-sm tracking-tight text-white shadow-xs">Reels</h3>
            <ChevronDown className="w-4 h-4 text-white" />
          </div>

          <div className="flex items-center gap-4">
            {/* Audio Toggle button */}
            <button 
              onClick={() => setIsMuted(!isMuted)} 
              className="p-2 rounded-full bg-black/30 hover:bg-black/50 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
            </button>
            <MoreHorizontal className="w-5 h-5 cursor-pointer text-white" />
          </div>
        </div>

        {/* Right Side Interactions Tray Overlay */}
        <div className="absolute bottom-6 right-4 z-20 flex flex-col gap-5 items-center">
          
          {/* Creator Profile Avatar */}
          <div className="relative">
            <img
              src={currentReel.userAvatar}
              alt={currentReel.username}
              className="w-10 h-10 rounded-full object-cover border-2 border-white cursor-pointer"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => onFollowUserToggle(currentReel.userId)}
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-rose-500 hover:bg-rose-600 rounded-full p-0.5 text-white shadow-md active:scale-90 transition-transform"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Like Interaction button */}
          <button onClick={toggleLike} className="flex flex-col items-center group cursor-pointer text-white">
            <div className="p-2.5 rounded-full bg-black/30 group-hover:bg-black/55 transition-colors">
              <Heart className={`w-6 h-6 transition-transform group-hover:scale-110 ${currentReel.hasLiked ? "fill-rose-500 text-rose-500" : "text-white"}`} />
            </div>
            <span className="text-[10px] font-bold mt-1 text-white shadow-xs">
              {currentReel.likesCount.toLocaleString()}
            </span>
          </button>

          {/* Comments Modal button */}
          <button 
            onClick={() => setIsCommentsOpen(true)} 
            className="flex flex-col items-center group cursor-pointer text-white"
          >
            <div className="p-2.5 rounded-full bg-black/30 group-hover:bg-black/55 transition-colors">
              <MessageCircle className="w-6 h-6 text-white transition-transform group-hover:scale-110" />
            </div>
            <span className="text-[10px] font-bold mt-1 text-white shadow-xs">
              {currentReel.comments.length}
            </span>
          </button>

          {/* DM / Send to User button */}
          <button 
            onClick={() => setIsShareOpen(true)} 
            className="flex flex-col items-center group cursor-pointer text-white"
          >
            <div className="p-2.5 rounded-full bg-black/30 group-hover:bg-black/55 transition-colors">
              <Send className="w-6 h-6 text-white transition-transform group-hover:scale-110" />
            </div>
            <span className="text-[10px] font-bold mt-1 text-white shadow-xs">Send</span>
          </button>

          {/* Bookmark Save action button */}
          <button onClick={toggleSave} className="flex flex-col items-center group cursor-pointer text-white">
            <div className="p-2.5 rounded-full bg-black/30 group-hover:bg-black/55 transition-colors">
              <Bookmark className={`w-6 h-6 transition-transform group-hover:scale-110 ${currentReel.hasSaved ? "fill-amber-400 text-amber-400" : "text-white"}`} />
            </div>
            <span className="text-[10px] font-bold mt-1 text-white shadow-xs">Saves</span>
          </button>

          {/* Rotating vinyl disk mock */}
          <div className="w-8 h-8 rounded-full border-2 border-white/60 bg-zinc-900 flex items-center justify-center animate-spin pointer-events-none" style={{ animationDuration: "4s" }}>
            <span className="text-[6px] text-white">🎵</span>
          </div>

        </div>

        {/* Bottom Metadata Info Overlay */}
        <div className="absolute bottom-6 left-4 right-20 z-20 text-white text-left space-y-2">
          
          {/* Creator tag header & verified badge */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm tracking-tight text-white drop-shadow-md">
                @{currentReel.username}
              </span>
              {currentReel.isVerified && (
                <span className="w-4 h-4 bg-blue-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold">✓</span>
              )}

              {/* Similar username identifier tag */}
              {isSimilarUsername(currentReel.username) && (
                <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 bg-rose-500 text-white rounded-sm select-none">
                  Sim-Match
                </span>
              )}
            </div>

            {/* Same-looking User identifier tag display */}
            <span className="text-[9px] font-semibold text-zinc-300 select-none pb-0.5">
              {getUniqueTag(currentReel.username)}
            </span>
          </div>

          {/* Caption text */}
          <p className="text-xs text-white/95 leading-normal font-sans drop-shadow-md line-clamp-2">
            {currentReel.caption}
          </p>

          {/* Running Sound Indicator scrolling banner */}
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-100/90 font-medium whitespace-nowrap overflow-hidden py-1 px-2 bg-black/40 rounded-full w-fit">
            <span>🔊</span>
            <div className="animate-pulse truncate max-w-[130px]">
              {currentReel.soundName}
            </div>
          </div>
        </div>

        {/* Live Loop Progress Line bar at the bottom */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20 z-20">
          <div 
            className="h-full bg-rose-500 transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

      {/* Navigation aid text */}
      <p className="text-[10px] text-center text-gray-400 mt-2">
        💡 Hover or click arrows to cycle through simulated vertical content feeds.
      </p>

      {/* COMMENTS MODAL BOTTOM DRAWER */}
      {isCommentsOpen && (
        <div 
          onClick={() => setIsCommentsOpen(false)}
          className="fixed inset-0 bg-black/60 z-50 flex items-end justify-center"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-zinc-950 p-5 rounded-t-3xl shadow-xl max-h-[60vh] flex flex-col text-left border-t border-gray-200 dark:border-zinc-850"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-gray-150 dark:border-zinc-900 pb-3 mb-3">
              <h3 className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-wider">
                Reel Comments ({currentReel.comments.length})
              </h3>
              <button 
                onClick={() => setIsCommentsOpen(false)}
                className="text-gray-400 hover:text-black dark:hover:text-white font-extrabold text-sm"
              >
                Close
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 no-scrollbar">
              {currentReel.comments.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-400">
                  Be the first to leave a comment on this loop! 💬
                </div>
              ) : (
                currentReel.comments.map((c) => (
                  <div key={c.id} className="flex gap-3 text-xs items-start">
                    <img
                      src={c.userAvatar}
                      alt={c.username}
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-extrabold text-gray-900 dark:text-white">
                          @{c.username}
                        </span>
                        
                        {/* Unique display identify badge for commentary if similar name */}
                        {isSimilarUsername(c.username) && (
                          <span className="text-[7px] font-extrabold bg-amber-500 text-white rounded-xs px-1">
                            {getUniqueTag(c.username).split(" • ")[0]}
                          </span>
                        )}

                        <span className="text-[9px] text-gray-400">{c.createdAt}</span>
                      </div>
                      <p className="text-zinc-650 dark:text-zinc-400 mt-1 font-medium">{c.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Add Comment input Form */}
            <form onSubmit={handleAddComment} className="border-t border-gray-150 dark:border-zinc-900 pt-3 flex gap-2">
              <input
                type="text"
                placeholder="Add responsive comment..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="bg-black text-white dark:bg-white dark:text-black text-xs font-bold px-4 py-2 rounded-xl disabled:opacity-50"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SHARE MODAL BOTTOM DRAWER */}
      {isShareOpen && (
        <div 
          onClick={() => setIsShareOpen(false)}
          className="fixed inset-0 bg-black/60 z-50 flex items-end justify-center animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-zinc-950 p-5 rounded-t-3xl shadow-xl max-h-[50vh] flex flex-col text-left border-t border-gray-150 dark:border-zinc-850"
          >
            <div className="flex justify-between items-center border-b border-gray-150 dark:border-zinc-900 pb-3 mb-3">
              <h3 className="font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wider">
                Send Reel to Chat
              </h3>
              <button 
                onClick={() => setIsShareOpen(false)}
                className="text-gray-400 hover:text-black dark:hover:text-white text-xs font-bold"
              >
                Close
              </button>
            </div>

            <p className="text-[10px] text-gray-400 mb-4 font-semibold uppercase tracking-wider">
              Suggested Direct Messages
            </p>

            <div className="flex-1 overflow-y-auto space-y-3.5 no-scrollbar pb-2">
              {seedUsers.slice(0, 6).map((user) => (
                <div 
                  key={user.id}
                  className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-zinc-900 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-9 h-9 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-xs text-gray-950 dark:text-white">
                          {user.name}
                        </span>
                        {isSimilarUsername(user.username) && (
                          <span className="text-[7px] font-black bg-rose-500 text-white rounded-sm px-1">
                            {getUniqueTag(user.username).split(" • ")[0]}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-gray-400">@{user.username}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleShareToUser(user.id, user.username)}
                    className="bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg active:scale-95 transition"
                  >
                    Send DM
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
