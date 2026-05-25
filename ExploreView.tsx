import React, { useState, useEffect } from "react";
import { Search, Compass, ShieldAlert, Heart, MessageCircle, UserPlus, Flame, Sparkles, Lock } from "lucide-react";
import { User, Post, NotificationItem } from "../types";

interface ExploreViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  seedUsers: User[];
  setSeedUsers: React.Dispatch<React.SetStateAction<User[]>>;
  onFollowUserToggle: (userId: string) => void;
  onPostLikeAction: (postId: string) => void;
  onAddNotification: (notif: NotificationItem) => void;
  onTriggerToast: (title: string, subtitle: string, icon: "screenshot" | "search" | "e2ee") => void;
}

export default function ExploreView({
  posts,
  setPosts,
  seedUsers,
  setSeedUsers,
  onFollowUserToggle,
  onPostLikeAction,
  onAddNotification,
  onTriggerToast
}: ExploreViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState<"all" | "users" | "hashtags">("all");
  const [searchedUsernames, setSearchedUsernames] = useState<Set<string>>(new Set());

  // Listen to search matches and run automated alerts
  useEffect(() => {
    if (searchQuery.trim().length > 2) {
      const query = searchQuery.toLowerCase();
      // Find matches
      const match = seedUsers.find(
        (u) => u.username.toLowerCase().includes(query) || u.name.toLowerCase().includes(query)
      );
      if (match && !searchedUsernames.has(match.username)) {
        // Log query
        setSearchedUsernames((prev) => {
          const s = new Set(prev);
          s.add(match.username);
          return s;
        });

        // Push real lookup alert notification to state!
        onAddNotification({
          id: `lookup_alert_${Date.now()}`,
          type: "search",
          user: {
            name: match.name,
            username: match.username,
            avatar: match.avatar
          },
          createdAt: "Just now",
          isRead: false
        });

        onTriggerToast(
          "🔍 Security Audit: Directory Queried",
          `Privacy Shield logged live query search lookups targeting @${match.username}.`,
          "search"
        );
      }
    }
  }, [searchQuery, seedUsers, searchedUsernames]);

  // Mock hashtags lists
  const trendingTags = [
    { tag: "#aesthetic", count: "1.4M posts" },
    { tag: "#cozyvibes", count: "892K posts" },
    { tag: "#wanderlust", count: "2.1M posts" },
    { tag: "#naturelover", count: "650K posts" },
    { tag: "#generativeai", count: "184K posts" },
  ];

  // Perform search matching
  const matchingUsers = seedUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.bio.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const matchingPosts = posts.filter(
    (p) =>
      p.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="explore-panel" className="max-w-4xl mx-auto py-8 px-4 text-[#262626] dark:text-zinc-200 transition-colors duration-300">
      
      {/* Search Header Bar */}
      <div id="explore-search-bar" className="bg-slate-50 dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 p-4 rounded-2xl mb-8">
        <div className="relative">
          <Search className="absolute left-3.5 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search creators, hashtags, captions (e.g. cozy, waffles)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-sm pl-10 pr-4 py-3 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none"
          />
        </div>

        {/* Tab categories filter options */}
        <div className="flex gap-2.5 mt-3">
          {(["all", "users", "hashtags"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSearchCategory(cat)}
              className={`text-xs px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer uppercase font-bold tracking-wider ${
                searchCategory === cat
                  ? "bg-black text-white dark:bg-white dark:text-black border-transparent"
                  : "bg-white dark:bg-zinc-950 hover:bg-slate-50 dark:hover:bg-zinc-900 text-gray-500 border-gray-200 dark:border-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {searchQuery ? (
        // RENDER SEARCH RESULTS MODE
        <div className="space-y-8 animate-fade-in text-left">
          
          {/* User Results */}
          {searchCategory !== "hashtags" && (
            <div>
              <h3 className="font-bold text-xs text-rose-500 uppercase tracking-widest mb-4">
                Matching Creators ({matchingUsers.length})
              </h3>
              
              {matchingUsers.length === 0 ? (
                <p className="text-xs text-gray-400">No creators matched your search query.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {matchingUsers.map((u) => (
                    <div 
                      key={u.id}
                      className="p-3.5 bg-slate-50/50 dark:bg-zinc-950/20 rounded-xl border border-gray-150 dark:border-zinc-850 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar}
                          alt={u.name}
                          className="w-11 h-11 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-xs text-gray-900 dark:text-white">
                              {u.name}
                            </span>
                            {u.isVerified && (
                              <span className="w-3 h-3 bg-blue-500 text-white rounded-full flex items-center justify-center text-[7px]">✓</span>
                            )}
                          </div>
                          <span className="text-[10px] text-gray-400">@{u.username}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onFollowUserToggle(u.id)}
                        className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                          u.isFollowing
                            ? "bg-rose-50 border-rose-100 text-rose-500 hover:bg-rose-100"
                            : "bg-black text-white dark:bg-white dark:text-black hover:opacity-80"
                        }`}
                      >
                        {u.isFollowing ? "Unfollow" : "Follow"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Post Results Grid */}
          {searchCategory !== "users" && (
            <div>
              <h3 className="font-bold text-xs text-rose-500 uppercase tracking-widest mb-4">
                Matching Posts & Captions ({matchingPosts.length})
              </h3>

              {matchingPosts.length === 0 ? (
                <p className="text-xs text-gray-400">No posts contain "{searchQuery}".</p>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {matchingPosts.map((post) => (
                    <div 
                      key={post.id}
                      className="relative aspect-square rounded-lg overflow-hidden group select-none shadow-xs border border-gray-100 dark:border-zinc-800"
                    >
                      <img
                        src={post.image}
                        alt="Search Post"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                        <span className="text-[10px] font-bold text-white truncate mb-1">
                          @{post.username}
                        </span>
                        <div className="flex gap-2.5 text-white text-[10px] font-semibold">
                          <span>❤️ {post.likes}</span>
                          <span>💬 {post.comments.length}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      ) : (
        // DEFAULT DISCOVER MODE
        <div className="space-y-12 animate-fade-in text-left">
          
          {/* Trending suggestions tags panel */}
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                Trending Instagram topics
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {trendingTags.map((t) => (
                <button
                  key={t.tag}
                  onClick={() => setSearchQuery(t.tag)}
                  className="bg-slate-50 dark:bg-zinc-900/55 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-gray-150 dark:border-zinc-800/80 rounded-xl px-4 py-2.5 text-left transition-colors cursor-pointer"
                >
                  <p className="text-xs font-bold text-gray-900 dark:text-white">{t.tag}</p>
                  <span className="text-[10px] text-gray-400">{t.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Suggested Followers */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                Suggested Content Creators
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {seedUsers.slice(0, 3).map((u) => (
                <div 
                  key={u.id}
                  className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-850 p-4 rounded-2xl text-center flex flex-col items-center justify-between shadow-xs relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-400 via-pink-500 to-purple-600"></div>

                  <div className="mt-2 space-y-2.5 flex-1 flex flex-col items-center">
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white dark:border-black shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-1.5 justify-center">
                        <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate max-w-[120px]">
                          {u.name}
                        </h4>
                        {u.isVerified && (
                          <span className="w-3 h-3 bg-blue-500 text-white rounded-full flex items-center justify-center text-[7px]">✓</span>
                        )}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">@{u.username}</p>
                    </div>

                    <p className="text-[10px] text-gray-500 leading-normal line-clamp-2 px-1">
                      {u.bio}
                    </p>
                  </div>

                  <button
                    onClick={() => onFollowUserToggle(u.id)}
                    className={`mt-4 w-full py-1.5 rounded-lg text-xs font-bold transition-all ${
                      u.isFollowing
                        ? "bg-rose-50 text-rose-500 hover:bg-rose-100"
                        : "bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-805 dark:hover:bg-zinc-100"
                    }`}
                  >
                    {u.isFollowing ? "Following" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Bento-styled Explore Grid */}
          <div>
            <div className="flex items-center gap-1.5 mb-5">
              <Compass className="w-5 h-5 text-rose-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                Explore Premium Submissions
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {posts.map((post, idx) => {
                // Style some grid boxes larger for dynamic bento look
                const isLarge = idx === 1 || idx === 3;
                return (
                  <div
                    key={post.id}
                    className={`relative rounded-xl overflow-hidden group select-none shadow-xs border border-gray-100 dark:border-zinc-850 ${
                      isLarge ? "col-span-2 row-span-1 md:row-span-2 h-44 md:h-74" : "h-36 md:h-36"
                    }`}
                  >
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3.5">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src={post.userAvatar}
                          alt={post.username}
                          className="w-6 h-6 rounded-full object-cover border border-white/20"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-xs text-white font-bold truncate">
                          @{post.username}
                        </span>
                      </div>

                      <p className="text-[10px] text-white/90 line-clamp-2 mb-2">
                        {post.caption}
                      </p>

                      <div className="flex justify-between items-center">
                        <div className="flex gap-2 text-white text-[10px] font-bold">
                          <span>❤️ {post.likes}</span>
                          <span>💬 {post.comments.length}</span>
                        </div>
                        
                        <button
                          onClick={() => onPostLikeAction(post.id)}
                          className="p-1 px-2.5 text-[10px] font-bold bg-white/20 hover:bg-white text-white hover:text-black rounded-lg transition-colors cursor-pointer"
                        >
                          {post.hasLiked ? "Unlike" : "Like"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
