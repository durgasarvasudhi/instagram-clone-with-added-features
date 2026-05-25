import React, { useState, useEffect } from "react";
import { 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Ellipsis, 
  Send, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  Film, 
  Users, 
  ChefHat, 
  ChevronDown, 
  ChevronUp, 
  Play,
  Volume2,
  VolumeX,
  RotateCcw,
  Flame,
  Check
} from "lucide-react";
import { Post, User, Story, Comment, NotificationItem } from "../types";
import StoryView from "./StoryView";
import SecurityCloneCenter from "./SecurityCloneCenter";

interface FoodReel {
  id: string;
  username: string;
  userAvatar: string;
  isVerified?: boolean;
  image: string;
  caption: string;
  soundName: string;
  likesCount: number;
  savesCount: number;
  hasLiked?: boolean;
  hasSaved?: boolean;
  recipeSteps: string[];
  comments: Comment[];
}

interface FeedViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
  currentUser: User;
  seedUsers: User[];
  onFollowUserToggle: (userId: string) => void;
  onPostLikeAction: (postId: string) => void;
  onPostSaveAction: (postId: string) => void;
  onSendDMReply: (targetUserId: string, messageText: string) => void;
  onDeletePost: (postId: string) => void;
  onAddNotification: (notif: NotificationItem) => void;
  onTriggerToast: (title: string, subtitle: string, icon: "screenshot" | "search" | "e2ee") => void;
}

export default function FeedView({
  posts,
  setPosts,
  stories,
  setStories,
  currentUser,
  seedUsers,
  onFollowUserToggle,
  onPostLikeAction,
  onPostSaveAction,
  onSendDMReply,
  onDeletePost,
  onAddNotification,
  onTriggerToast,
}: FeedViewProps) {
  // Mood / Section selection state
  const [activeMood, setActiveMood] = useState<"all" | "following" | "educational" | "movie" | "food_reels">("all");

  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [carols, setCarols] = useState<Record<string, number>>({});
  const [sharingPost, setSharingPost] = useState<Post | null>(null);
  const [sharingFoodReel, setSharingFoodReel] = useState<FoodReel | null>(null);

  // Food Reels internal states
  const [expandedRecipe, setExpandedRecipe] = useState<Record<string, boolean>>({});
  const [foodCommentInputs, setFoodCommentInputs] = useState<Record<string, string>>({});
  const [mutedReels, setMutedReels] = useState<Record<string, boolean>>({});

  // ASMR technique simulation states
  const [isSimulatingPrep, setIsSimulatingPrep] = useState<boolean>(false);
  const [simulationProgress, setSimulationProgress] = useState<number>(0);
  const [activeFoodIdx, setActiveFoodIdx] = useState<number>(0);
  const [simulationStepIndex, setSimulationStepIndex] = useState<number>(0);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  
  const [foodReels, setFoodReels] = useState<FoodReel[]>([
    {
      id: "food_reel_1",
      username: "cozy_bites",
      userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80",
      caption: "ASMR SOURDOUGH CRUST: Turn up the volume for this 78% hydration country sourdough coming hot out of the seasoned cast-iron cooker! 🥖🔊 CRACKLE!",
      soundName: "cozy_bites • Original Sourdough ASMR (Crackles of the crust)",
      likesCount: 5200,
      savesCount: 1840,
      hasLiked: false,
      hasSaved: false,
      recipeSteps: [
        "Mix 400g rustic white bread flour with 310g spring water (78% hydration). Autolyse for 40 mins.",
        "Add 80g active, bubbly levain starter. Mix well, then fold in 9g flaky sea salt.",
        "Bulk ferment for 4.5 hours, performing stretch & folds every 30 mins for the first 2 hours.",
        "Gently shape into a tight boule, place in a floured banneton basket.",
        "Cold proof in the refrigerator for 14-16 hours to cultivate deep lactic tang.",
        "Preheat dutch oven to 475°F. Turn out, score a deep leaf pattern, and bake covered with steam for 20 mins, then uncovered at 425°F for 22 mins."
      ],
      comments: [
        {
          id: "frc_1",
          postId: "food_reel_1",
          name: "Sarah Jenkins",
          username: "sarah_travels",
          userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          text: "That crackling sound is literally therapy 😭 I am making this tomorrow!",
          createdAt: "4h ago"
        }
      ]
    },
    {
      id: "food_reel_2",
      username: "minimalist_cook",
      userAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
      caption: "ROSEMARY FLAN: Creamy organic egg custard glazed in rosemary caramelized organic maple nectar. A five-ingredient high-contrast dessert! 🍮✨🌿",
      soundName: "minimalist_cook • Calm Folk Kitchen Strings (Stereo Mix)",
      likesCount: 3410,
      savesCount: 990,
      hasLiked: false,
      hasSaved: false,
      recipeSteps: [
        "In a saucepan, heat 1/2 cup organic maple syrup with 2 sprigs of fresh garden rosemary until boiling. Pour into flan ramekins.",
        "Whisk together 4 whole organic pasture eggs, 1 egg yolk, and 1/4 cup raw honey.",
        "Slowly temper with 1.5 cups of hot, steamed organic whole milk and 1 tsp vanilla bean paste.",
        "Strain the custard mixture fine, then ladle it slowly into the maple glazed ramekins.",
        "Bake in a water bath (bain-marie) at 325°F for 45 minutes or until edges are set but the center gently giggles.",
        "Chill for 4 hours, run a thin palette knife around, flip onto a flat dish, let the rosemary glaze drape over."
      ],
      comments: []
    },
    {
      id: "food_reel_3",
      username: "matcha_ritual",
      userAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&auto=format&fit=crop&q=80",
      caption: "ULTIMATE MATCHA LATTÉ ASMR: Organic stone-ground ceremonial matcha whisked with warm bamboo till a perfect velvety micro-foam foam settles. 🍵🌿🧘‍♀️",
      soundName: "matcha_ritual • Silent Bamboo Whisking Whispers (Microphone ASMR)",
      likesCount: 2890,
      savesCount: 1540,
      hasLiked: false,
      hasSaved: false,
      recipeSteps: [
        "Sift 2g of organic ceremonial stoneground Uji matcha into a wide ceramic chawan bowl.",
        "Pour in 60ml of soft water heated precisely to 176°F (80°C). Never use boiling water as it scorches the matcha and creates bitterness.",
        "Use a flexible bamboo chasen whisk. Rapidly whisk in a continuous 'W' motion from the elbow, not wrist, to disperse clumps.",
        "Once a thick froth of tiny uniform bubbles accumulates, slowly draw the whisk out in a circle to finish.",
        "Pour into 150ml of warm, frothed organic oat milk. Sweeten with a tiny dash of lavender honey if desired."
      ],
      comments: [
        {
          id: "frc_3",
          postId: "food_reel_3",
          name: "Waffles the Emperor",
          username: "feline_emperor",
          userAvatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&auto=format&fit=crop&q=80",
          text: "Can I substitute water with organic catnip brew? Meow. 🐾🍃",
          createdAt: "Yesterday"
        }
      ]
    },
    {
      id: "food_reel_4",
      username: "cozy_bites",
      userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=800&auto=format&fit=crop&q=80",
      caption: "CREAMY HAND-ROLLED AGNOLOTTI: Rolling out paper-thin Piedmont agnolotti pasta sheets and piping a rich, seasoned wild mushroom duxelles. 🥐🍝🇮🇹",
      soundName: "cozy_bites • Hand-made Semolina Rhythms in Milan",
      likesCount: 4230,
      savesCount: 1980,
      hasLiked: false,
      hasSaved: false,
      recipeSteps: [
        "Mound 200g of high-protein Semola rimacinata. Create a well and add 2 whole organic eggs and 2 egg yolks.",
        "Incorporate dough slowly from the inside out, then knead vigorously on a wooden block for 10-12 mins until smooth.",
        "Wrap tight in reusable beeswax wrap and rest at room temperature for 30 mins.",
        "Sauté 250g finely chopped cremini mushrooms, shallots, and fresh thyme with 2tbsp pasture butter. Pulse to a fine paste. Fold into 100g ricotta.",
        "Roll pasta thin to setting 7 on your manual machine. Pipe mushroom dollops 1 inch apart on the sheet.",
        "Fold the sheet over the filling, pinch the spacing firmly to seal, and cut with a fluted brass wheel. Boil for 3 mins, toss in brown sage butter."
      ],
      comments: []
    }
  ]);

  // Dynamic filter lists
  const followingUsernames = seedUsers.filter(u => u.isFollowing).map(u => u.username);

  const filteredPosts = posts.filter(p => {
    if (activeMood === "all") return true;
    if (activeMood === "following") {
      return followingUsernames.includes(p.username) || p.username === currentUser.username;
    }
    if (activeMood === "educational") {
      return p.category === "educational";
    }
    if (activeMood === "movie") {
      return p.category === "movie";
    }
    return true;
  });

  // Helper to fetch multi images per post layout
  const getPostImages = (post: Post): string[] => {
    if (post.id === "post_car_1") {
      return [
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80"
      ];
    }
    if (post.id === "post_1") {
      return [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80"
      ];
    }
    return [post.image];
  };

  const handleNextCarouselImage = (postId: string, total: number) => {
    setCarols(prev => {
      const currentVal = prev[postId] || 0;
      return { ...prev, [postId]: (currentVal + 1) % total };
    });
  };

  const handlePrevCarouselImage = (postId: string, total: number) => {
    setCarols(prev => {
      const currentVal = prev[postId] || 0;
      return { ...prev, [postId]: (currentVal === 0 ? total - 1 : currentVal - 1) };
    });
  };

  // ASMR technique simulation timer effect
  useEffect(() => {
    let timerID: any;
    if (isSimulatingPrep) {
      timerID = setInterval(() => {
        setSimulationProgress((p) => {
          if (p >= 100) {
            // Checked off the step automatically!
            const activeReel = foodReels[activeFoodIdx];
            if (activeReel) {
              const currentStepKey = `${activeReel.id}-${simulationStepIndex}`;
              setCheckedIngredients(prev => ({
                ...prev,
                [currentStepKey]: true
              }));
              
              if (simulationStepIndex + 1 < activeReel.recipeSteps.length) {
                setSimulationStepIndex((idx) => idx + 1);
              } else {
                setIsSimulatingPrep(false);
              }
            } else {
              setIsSimulatingPrep(false);
            }
            return 0;
          }
          return p + 7; // Progress speed
        });
      }, 100);
    } else {
      clearInterval(timerID);
    }
    return () => clearInterval(timerID);
  }, [isSimulatingPrep, activeFoodIdx, simulationStepIndex, foodReels]);

  const handleSharePostSubmit = (targetUserId: string, targetUsername: string) => {
    if (sharingPost) {
      onSendDMReply(
        targetUserId, 
        `Sent a post from @${sharingPost.username}: "${sharingPost.caption.slice(0, 30)}..."`
      );
      alert(`Post shared successfully to @${targetUsername}!`);
      setSharingPost(null);
    } else if (sharingFoodReel) {
      onSendDMReply(
        targetUserId,
        `Sent a recipe reel from @${sharingFoodReel.username}: "${sharingFoodReel.caption.slice(0, 30)}..."`
      );
      alert(`Food Reel shared successfully to @${targetUsername}!`);
      setSharingFoodReel(null);
    }
  };

  // handle infinite scrolling mockup!
  const [visibleCount, setVisibleCount] = useState(3);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 2, filteredPosts.length));
      setIsLoadingMore(false);
    }, 600);
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = commentInputs[postId]?.trim();
    if (!commentText) return;

    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      postId,
      name: currentUser.name,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      text: commentText,
      createdAt: "Just now",
    };

    setPosts((prevPosts) =>
      prevPosts.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [...p.comments, newComment],
          };
        }
        return p;
      })
    );

    setCommentInputs((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  // Food reels interactive actions
  const handleFoodReelLike = (reelId: string) => {
    setFoodReels(prev => prev.map(r => {
      if (r.id === reelId) {
        const liked = !r.hasLiked;
        return {
          ...r,
          hasLiked: liked,
          likesCount: liked ? r.likesCount + 1 : r.likesCount - 1
        };
      }
      return r;
    }));
  };

  const handleFoodReelSave = (reelId: string) => {
    setFoodReels(prev => prev.map(r => {
      if (r.id === reelId) {
        const saved = !r.hasSaved;
        return {
          ...r,
          hasSaved: saved,
          savesCount: saved ? r.savesCount + 1 : r.savesCount - 1
        };
      }
      return r;
    }));
  };

  const handleAddFoodComment = (reelId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = foodCommentInputs[reelId]?.trim();
    if (!commentText) return;

    const newComment: Comment = {
      id: `food_comment_${Date.now()}`,
      postId: reelId,
      name: currentUser.name,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      text: commentText,
      createdAt: "Just now"
    };

    setFoodReels(prev => prev.map(r => {
      if (r.id === reelId) {
        return {
          ...r,
          comments: [...r.comments, newComment]
        };
      }
      return r;
    }));

    setFoodCommentInputs(prev => ({
      ...prev,
      [reelId]: ""
    }));
  };

  const toggleRecipeExpanded = (reelId: string) => {
    setExpandedRecipe(prev => ({
      ...prev,
      [reelId]: !prev[reelId]
    }));
  };

  const toggleMuteReel = (reelId: string) => {
    setMutedReels(prev => ({
      ...prev,
      [reelId]: !prev[reelId]
    }));
  };

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  return (
    <div id="main-feed-container" className="flex justify-center max-w-[935px] mx-auto py-6 px-4 gap-8 text-[#262626] dark:text-zinc-200 transition-colors duration-300">
      
      {/* 1. Main Posts & Stories column (Left side: 470px wide matching minimalism layout instructions) */}
      <section className="w-full md:max-w-[470px] flex flex-col gap-5 bg-transparent">
        
        {/* Guard-Core E2EE & Anti-Screenshot Clone Sandbox Panel */}
        <SecurityCloneCenter 
          currentUser={currentUser} 
          onAddNotification={onAddNotification} 
          onTriggerToast={onTriggerToast}
        />
        
        {/* MOOD / SECTION SELECTOR DOCK - PREMIUM HIGH INTEREST COMPONENT */}
        <div id="mood-selector-dock" className="bg-white dark:bg-black border border-gray-200 dark:border-zinc-800 rounded-2xl p-4 shadow-3xs flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400 dark:text-zinc-500">
              Vibe State: Switch based on your feeling
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Mood Filter active</span>
            </span>
          </div>

          {/* Scrolling horizontal tabs wrapper for mobile/dense displays */}
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-1">
            
            {/* ✨ ALL POSTS BUZZ TAB */}
            <button
              onClick={() => { setActiveMood("all"); setVisibleCount(3); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeMood === "all"
                  ? "bg-black text-white dark:bg-white dark:text-black shadow-xs scale-[1.02]"
                  : "bg-slate-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              <span>✨</span>
              <span>All Feed</span>
            </button>

            {/* 📌 FOLLOWING FEED TAB */}
            <button
              onClick={() => { setActiveMood("following"); setVisibleCount(3); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeMood === "following"
                  ? "bg-rose-500 text-white shadow-xs scale-[1.02]"
                  : "bg-slate-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Following</span>
            </button>

            {/* 📖 EDUCATIONAL FEED TAB */}
            <button
              onClick={() => { setActiveMood("educational"); setVisibleCount(3); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeMood === "educational"
                  ? "bg-indigo-600 text-white shadow-xs scale-[1.02]"
                  : "bg-slate-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Educational</span>
            </button>

            {/* 🎬 MOVIE FEED TAB */}
            <button
              onClick={() => { setActiveMood("movie"); setVisibleCount(3); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeMood === "movie"
                  ? "bg-amber-600 text-white shadow-xs scale-[1.02]"
                  : "bg-slate-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Cinema Lounge</span>
            </button>

            {/* 🍳 FOOD REELS TAB */}
            <button
              onClick={() => { setActiveMood("food_reels"); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeMood === "food_reels"
                  ? "bg-teal-600 text-white shadow-lg scale-[1.02]"
                  : "bg-slate-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              <ChefHat className="w-3.5 h-3.5 text-teal-200" />
              <span className="font-extrabold text-teal-100">Cooking ASMR</span>
            </button>

          </div>
        </div>

        {/* Stories top scrollbar frame wrapper - Only shown for standard feeds, not Food Reels mode */}
        {activeMood !== "food_reels" && (
          <div className="border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black rounded-2xl p-4 shadow-3xs overflow-hidden">
            <StoryView
              stories={stories}
              setStories={setStories}
              currentUser={currentUser}
              onSendDMReply={onSendDMReply}
            />
          </div>
        )}

        {/* 1. STANDARD POST FEEDS VIEW */}
        {activeMood !== "food_reels" ? (
          <div id="feed-posts-list" className="space-y-6">
            {visiblePosts.length === 0 ? (
              <div className="border border-gray-250 dark:border-zinc-850 rounded-2xl p-8 text-center bg-white dark:bg-black">
                <span className="text-3xl block mb-2">🎈</span>
                <h4 className="text-sm font-extrabold text-gray-900 dark:text-white">Empty Section</h4>
                <p className="text-xs text-gray-400 mt-1">There are no posts matching this mood category yet.</p>
              </div>
            ) : (
              visiblePosts.map((post) => {
                const isMyOwnPost = post.userId === "me" || post.username === currentUser.username;
                return (
                  <article
                    id={`feed-post-item-${post.id}`}
                    key={post.id}
                    className="border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black rounded-2xl overflow-hidden shadow-3xs transition-all duration-300"
                  >
                    {/* Header author info */}
                    <header className="flex items-center justify-between p-4 bg-white dark:bg-black">
                      <div className="flex items-center gap-3">
                        <img
                          src={post.userAvatar}
                          alt={post.username}
                          className="w-9 h-9 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs text-gray-900 dark:text-white truncate max-w-[150px]">
                              {post.username}
                            </span>
                            {post.isVerified && (
                              <span className="w-3.5 h-3.5 bg-blue-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold">✓</span>
                            )}
                            <span className="text-gray-400 dark:text-zinc-500 text-[10px]">•</span>
                            <span className="text-gray-400 dark:text-zinc-500 text-[10px]">{post.createdAt}</span>
                          </div>
                          <span className="text-[10px] text-zinc-450 uppercase flex items-center gap-1">
                            {post.category === "educational" && <span className="text-indigo-500 font-extrabold">📖 Educational</span>}
                            {post.category === "movie" && <span className="text-amber-500 font-extrabold">🎬 Film Critic</span>}
                            {(!post.category || post.category === "regular") && <span className="text-gray-400 text-[9px]">Creator Highlight</span>}
                          </span>
                        </div>
                      </div>

                      {/* Options button or delete post trigger */}
                      <div className="flex items-center gap-2">
                        {isMyOwnPost && (
                          <button
                            onClick={() => onDeletePost(post.id)}
                            className="text-[10px] font-bold text-rose-500 hover:bg-gray-100 dark:hover:bg-zinc-900 px-2 py-1 rounded-md cursor-pointer"
                            title="Delete this own post"
                          >
                            Delete
                          </button>
                        )}
                        <button className="text-gray-400 hover:text-black dark:hover:text-white cursor-pointer">
                          <Ellipsis className="w-5 h-5" />
                        </button>
                      </div>
                    </header>

                    {/* Primary Image card layout / Support horizontal Carousels */}
                    <div 
                      className="relative aspect-square w-full bg-slate-50 dark:bg-zinc-900 flex items-center justify-center overflow-hidden select-none group"
                      onDoubleClick={() => onPostLikeAction(post.id)}
                      title="Double tap to like"
                    >
                      {(() => {
                        const imgs = getPostImages(post);
                        const activeSlideIdx = carols[post.id] || 0;
                        return (
                          <>
                            <img
                              src={imgs[activeSlideIdx]}
                              alt={`Post slide ${activeSlideIdx}`}
                              className="w-full h-full object-cover transition-all duration-300"
                              referrerPolicy="no-referrer"
                            />

                            {/* Carousel Arrow Buttons */}
                            {imgs.length > 1 && (
                              <>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handlePrevCarouselImage(post.id, imgs.length);
                                  }}
                                  className="absolute left-3.5 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/85 text-white p-1.5 rounded-full z-10 transition opacity-0 group-hover:opacity-100 cursor-pointer"
                                >
                                  ‹
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleNextCarouselImage(post.id, imgs.length);
                                  }}
                                  className="absolute right-3.5 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/85 text-white p-1.5 rounded-full z-10 transition opacity-0 group-hover:opacity-100 cursor-pointer"
                                >
                                  ›
                                </button>

                                {/* Carousel Indicator Dots */}
                                <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 z-10">
                                  {imgs.map((_, dotIdx) => (
                                    <span
                                      key={dotIdx}
                                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                                        dotIdx === activeSlideIdx ? "bg-rose-500 scale-125" : "bg-white/50"
                                      }`}
                                    />
                                  ))}
                                </div>
                              </>
                            )}
                          </>
                        );
                      })()}
                    </div>

                    {/* Interaction icons */}
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          
                          {/* Like button */}
                          <button
                            onClick={() => onPostLikeAction(post.id)}
                            className="transition-transform active:scale-125 focus:outline-none cursor-pointer"
                          >
                            <Heart
                              className={`w-[26px] h-[26px] ${
                                post.hasLiked
                                  ? "fill-rose-500 text-rose-500 stroke-[2px]"
                                  : "text-black dark:text-white hover:text-rose-500 stroke-[1.8px]"
                              }`}
                            />
                          </button>

                          {/* Comment scroll icon */}
                          <button className="text-black dark:text-white hover:opacity-75 cursor-pointer">
                            <MessageCircle className="w-[26px] h-[26px] stroke-[1.8px]" />
                          </button>

                          {/* Message direct icon / Trigger sharing dialog */}
                          <button 
                            onClick={() => setSharingPost(post)}
                            className="text-black dark:text-white hover:opacity-75 cursor-pointer transition-transform active:scale-110"
                            title="Share this post"
                          >
                            <Send className="w-[24px] h-[24px] stroke-[1.8px] -rotate-12" />
                          </button>

                        </div>

                        {/* Bookmark Save icon */}
                        <button
                          onClick={() => onPostSaveAction(post.id)}
                          className="transition-transform active:scale-110 focus:outline-none text-black dark:text-white cursor-pointer"
                        >
                          <Bookmark
                            className={`w-[26px] h-[26px] ${
                              post.hasSaved ? "fill-black dark:fill-white" : "stroke-[1.8px]"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Likes description */}
                      <p className="text-xs font-extrabold text-gray-900 dark:text-white">
                        {post.likes.toLocaleString()} likes
                      </p>

                      {/* Caption statement */}
                      <div className="text-xs leading-relaxed select-text text-gray-800 dark:text-zinc-300">
                        <span className="font-extrabold text-gray-950 dark:text-white mr-2">
                          {post.username}
                        </span>
                        <span>{post.caption}</span>
                      </div>

                      {/* Comments lists display */}
                      {post.comments.length > 0 && (
                        <div className="pt-2 border-t border-gray-50 dark:border-zinc-900/60 space-y-2 max-h-36 overflow-y-auto">
                          {post.comments.map((comment) => (
                            <div key={comment.id} className="text-xs leading-relaxed flex items-start gap-2 select-text">
                              <span className="font-bold text-gray-950 dark:text-white mr-1.5 shrink-0 block">
                                @{comment.username}
                              </span>
                              <span className="text-gray-700 dark:text-zinc-300">{comment.text}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Form to append a comment */}
                      <form
                        onSubmit={(e) => handleAddComment(post.id, e)}
                        className="flex items-center gap-2 pt-3 border-t border-gray-150 dark:border-zinc-900/80 mt-1"
                      >
                        <input
                          type="text"
                          placeholder="Add a comment publicly..."
                          value={commentInputs[post.id] || ""}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          className="text-xs w-full outline-none bg-transparent text-gray-800 dark:text-white focus:outline-none"
                        />

                        <button
                          type="submit"
                          disabled={!(commentInputs[post.id]?.trim())}
                          className={`text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                            commentInputs[post.id]?.trim() ? "text-blue-500 hover:text-blue-600" : "text-gray-300 dark:text-zinc-700"
                          }`}
                        >
                          Post
                        </button>
                      </form>

                    </div>
                  </article>
                );
              })
            )}
          </div>
        ) : (
          /* 2. CULINARY ASMR REELS VIEW - PREMIUM INTEGRATED LAYOUT */
          <div id="culinary-food-reels" className="space-y-6">
            <div className="p-3 bg-teal-50 dark:bg-zinc-900 rounded-xl border border-teal-150 dark:border-teal-900/40 text-left">
              <h4 className="text-xs font-extrabold text-teal-800 dark:text-teal-300 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <ChefHat className="w-4 h-4 text-teal-600" />
                <span>Culinary ASMR Food Reels</span>
              </h4>
              <p className="text-[11px] text-teal-900/80 dark:text-zinc-400">
                A highly tactile culinary room. Explore vertical food loops with full recipe manuals, interactive audio, double-tap metrics, and commentary threads below!
              </p>
            </div>

            {foodReels.map((reel) => (
              <div 
                id={`food-reel-card-${reel.id}`}
                key={reel.id}
                className="border border-gray-200 dark:border-zinc-800 bg-white dark:bg-black rounded-2xl overflow-hidden shadow-xs relative flex flex-col"
              >
                {/* Creator Header block */}
                <div className="flex items-center justify-between p-4 border-b border-gray-50 dark:border-zinc-900">
                  <div className="flex items-center gap-3">
                    <img
                      src={reel.userAvatar}
                      alt={reel.username}
                      className="w-9 h-9 rounded-full object-cover border border-gray-200 dark:border-zinc-850"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-extrabold text-xs text-gray-900 dark:text-white">@{reel.username}</span>
                        {reel.isVerified && <span className="w-3.5 h-3.5 bg-blue-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold">✓</span>}
                      </div>
                      <span className="text-[10px] text-teal-600 dark:text-teal-400 font-extrabold tracking-wide uppercase">Gourmet Chef Artist</span>
                    </div>
                  </div>

                  <span className="text-[10px] bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-teal-600 text-teal-600" />
                    <span>ASMR video loops</span>
                  </span>
                </div>

                {/* Vertical Food Media Cover */}
                <div 
                  onClick={() => handleFoodReelLike(reel.id)}
                  className="aspect-[4/5] relative bg-black flex items-center justify-center cursor-pointer group"
                  title="Double tap to like"
                >
                  <img
                    src={reel.image}
                    alt={reel.caption}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  {/* Vignettes overlays */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                  
                  {/* Floating Sound indicator with adaptive live visual equalizer */}
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[9px] font-semibold flex items-center gap-1.5 z-10">
                    {!mutedReels[reel.id] ? (
                      <div className="flex gap-0.5 items-end h-2.5 w-3 mx-0.5 shrink-0">
                        <span className="w-0.5 bg-emerald-400 h-1 animate-bounce" style={{ animationDelay: '0.1s', animationDuration: '0.6s' }} />
                        <span className="w-0.5 bg-emerald-400 h-2.5 animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '0.8s' }} />
                        <span className="w-0.5 bg-emerald-400 h-1.5 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '0.5s' }} />
                      </div>
                    ) : (
                      <span>🔈</span>
                    )}
                    <span className="truncate max-w-[190px]">{reel.soundName}</span>
                  </div>

                  {/* Audio Mute controller */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMuteReel(reel.id);
                    }}
                    className="absolute top-3 right-3 bg-black/50 p-1.5 rounded-full text-white hover:bg-black/80 transition-colors z-10"
                  >
                    {mutedReels[reel.id] ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>

                  {/* Play circle overlay button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-black/60 rounded-full p-4 text-white">
                      <Play className="w-8 h-8 fill-white" />
                    </div>
                  </div>
                </div>

                {/* Interaction & metric stats */}
                <div className="p-4 space-y-3.5 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4.5">
                      {/* Like */}
                      <button 
                        onClick={() => handleFoodReelLike(reel.id)}
                        className="flex items-center gap-1.5 text-gray-700 dark:text-zinc-200 hover:text-rose-500 cursor-pointer"
                      >
                        <Heart className={`w-6 h-6 ${reel.hasLiked ? "fill-rose-500 text-rose-500 stroke-[2px]" : ""}`} />
                        <span className="text-[11px] font-bold">{reel.likesCount.toLocaleString()}</span>
                      </button>

                      {/* Bookmark Save */}
                      <button 
                        onClick={() => handleFoodReelSave(reel.id)}
                        className="flex items-center gap-1.5 text-gray-700 dark:text-zinc-200 hover:text-amber-500 cursor-pointer"
                      >
                        <Bookmark className={`w-6 h-6 ${reel.hasSaved ? "fill-amber-400 text-amber-400" : ""}`} />
                        <span className="text-[11px] font-bold">{reel.savesCount.toLocaleString()}</span>
                      </button>

                      {/* Direct Message */}
                      <button 
                        onClick={() => setSharingFoodReel(reel)}
                        className="flex items-center gap-1.5 text-gray-700 dark:text-zinc-200 hover:text-teal-500 cursor-pointer"
                        title="Share culinary reel with inbox"
                      >
                        <Send className="w-5 h-5 -rotate-12" />
                        <span className="text-[11px] font-bold">Share</span>
                      </button>
                    </div>

                    {/* EXPAND RECIPE ACCORDION DROPDOWN TRIGGER */}
                    <button 
                      onClick={() => toggleRecipeExpanded(reel.id)}
                      className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-lg flex items-center gap-1 active:scale-95 transition-all cursor-pointer shadow-xs"
                    >
                      {expandedRecipe[reel.id] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      <span>{expandedRecipe[reel.id] ? "Hide Guide" : "View Recipe"}</span>
                    </button>
                  </div>

                  {/* Caption */}
                  <p className="text-xs text-zinc-800 dark:text-zinc-300 leading-normal">
                    <span className="font-extrabold text-black dark:text-white mr-2">@{reel.username}</span>
                    {reel.caption}
                  </p>

                  {/* RECIPE INSTRUCTION STEP LIST CARD */}
                  {expandedRecipe[reel.id] && (
                    <div className="bg-teal-50/40 dark:bg-zinc-950 p-4.5 rounded-2xl border border-teal-100 dark:border-teal-950/60 animate-fade-in text-left space-y-4">
                      <div className="flex items-center justify-between border-b border-teal-150/40 dark:border-zinc-900 pb-2 mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <ChefHat className="w-4 h-4 text-teal-650" />
                          <h5 className="text-[11px] font-black uppercase text-teal-800 dark:text-teal-300 tracking-wider">
                            Tactile Cook Steps
                          </h5>
                        </div>
                        <span className="text-[9px] uppercase font-bold text-teal-600 dark:text-teal-400 tracking-widest px-1.5 py-0.5 bg-teal-500/10 rounded-sm">
                          Click to check off
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        {reel.recipeSteps.map((step, idx) => {
                          const key = `${reel.id}-${idx}`;
                          const isChecked = !!checkedIngredients[key];
                          return (
                            <div 
                              key={idx} 
                              onClick={() => {
                                setCheckedIngredients(prev => ({
                                  ...prev,
                                  [key]: !prev[key]
                                }));
                              }}
                              className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer select-none ${
                                isChecked 
                                  ? "bg-emerald-500/5 border-emerald-500/20 text-gray-400 dark:text-zinc-650" 
                                  : "bg-white dark:bg-black border-gray-100 dark:border-zinc-900 hover:border-teal-400 dark:hover:border-teal-850 hover:bg-neutral-50/50 dark:hover:bg-zinc-950/50"
                              }`}
                            >
                              <button type="button" className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                                isChecked ? "bg-emerald-500 border-emerald-500 text-white" : "border-gray-300 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                              }`}>
                                {isChecked && <Check className="w-2.5 h-2.5 stroke-[3px]" />}
                              </button>
                              <span className={`text-xs font-medium leading-relaxed ${isChecked ? "line-through" : "text-zinc-800 dark:text-zinc-200"}`}>
                                <span className={`inline-block mr-1.5 text-[10px] font-black ${isChecked ? "text-gray-400" : "text-teal-650 dark:text-teal-400"}`}>
                                  STEP {idx + 1}.
                                </span>
                                {step}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Culinary Tech Simulator integration */}
                      <div className="border-t border-gray-150/45 dark:border-zinc-900 pt-3.5 space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#262626] dark:text-zinc-300">
                            <Flame className={`w-4 h-4 ${isSimulatingPrep && activeFoodIdx === foodReels.findIndex(r => r.id === reel.id) ? "text-orange-500 animate-pulse" : "text-gray-450"}`} />
                            <span>Technique Simulator</span>
                          </div>
                          
                          {isSimulatingPrep && activeFoodIdx === foodReels.findIndex(r => r.id === reel.id) && (
                            <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest animate-pulse">
                              Simulating technique...
                            </span>
                          )}
                        </div>

                        {/* Sim box feedback */}
                        <div className="p-3 bg-neutral-50 dark:bg-black border border-gray-100 dark:border-zinc-900 rounded-xl relative min-h-[58px] flex items-center">
                          {isSimulatingPrep && activeFoodIdx === foodReels.findIndex(r => r.id === reel.id) ? (
                            <div className="w-full text-left">
                              <div className="flex justify-between items-baseline mb-1">
                                <span className="text-[9.5px] font-bold text-orange-500">
                                  {simulationStepIndex < reel.recipeSteps.length ? `Technique Chef Study ${simulationStepIndex + 1}...` : "Perfect Finish!"}
                                </span>
                                <span className="text-xs font-black text-zinc-800 dark:text-zinc-200">{Math.round(simulationProgress)}%</span>
                              </div>
                              <div className="h-1.5 bg-gray-200 dark:bg-zinc-900 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-teal-500 via-rose-500 to-orange-500 transition-all duration-75" style={{ width: `${simulationProgress}%` }} />
                              </div>
                            </div>
                          ) : (
                            <div className="text-left text-xs text-gray-500 dark:text-zinc-400 flex items-center gap-2">
                              <span>🧠</span>
                              <span>Click the simulator below to run a high-fidelity visual/ASMR training pass of these recipe steps.</span>
                            </div>
                          )}
                        </div>

                        {/* Simulator Button */}
                        <button
                          type="button"
                          onClick={() => {
                            const crIdx = foodReels.findIndex(r => r.id === reel.id);
                            setActiveFoodIdx(crIdx);
                            if (isSimulatingPrep && activeFoodIdx === crIdx) {
                              setIsSimulatingPrep(false);
                              setSimulationProgress(0);
                            } else {
                              setSimulationProgress(0);
                              setSimulationStepIndex(0);
                              setIsSimulatingPrep(true);
                            }
                          }}
                          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black hover:opacity-90 active:scale-98 transition duration-200 cursor-pointer"
                        >
                          {isSimulatingPrep && activeFoodIdx === foodReels.findIndex(r => r.id === reel.id) ? (
                            <>
                              <RotateCcw className="w-4 h-4" />
                              <span>Stop Tech Simulation</span>
                            </>
                          ) : (
                            <>
                              <Flame className="w-4 h-4" />
                              <span>Simulate Culinary Prep</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Comments Block Drawer listing */}
                  {reel.comments.length > 0 && (
                    <div className="border-t border-gray-50 dark:border-zinc-900/50 pt-3 space-y-2 max-h-40 overflow-y-auto">
                      {reel.comments.map((frc) => (
                        <div key={frc.id} className="text-xs flex gap-2 items-start shrink-0">
                          <span className="font-extrabold text-black dark:text-white shrink-0">@{frc.username}</span>
                          <span className="text-zinc-600 dark:text-zinc-400">{frc.text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add comment Form */}
                  <form onSubmit={(e) => handleAddFoodComment(reel.id, e)} className="border-t border-gray-100 dark:border-zinc-900 pt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Comment on recipes publicly..."
                      value={foodCommentInputs[reel.id] || ""}
                      onChange={(e) => setFoodCommentInputs(prev => ({ ...prev, [reel.id]: e.target.value }))}
                      className="text-xs flex-1 bg-slate-50 dark:bg-zinc-900 text-gray-800 dark:text-white border border-gray-100 dark:border-zinc-800 rounded-xl px-3.5 py-2 outline-none focus:border-teal-500"
                    />
                    <button 
                      type="submit"
                      disabled={!foodCommentInputs[reel.id]?.trim()}
                      className="text-teal-600 hover:text-teal-700 dark:text-teal-400 font-extrabold text-xs px-2 cursor-pointer disabled:opacity-40"
                    >
                      Comment
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load more / Infinite scroll pagination triggers - Only for standard feed lists */}
        {activeMood !== "food_reels" && visibleCount < filteredPosts.length && (
          <div className="text-center py-4">
            <button
              onClick={handleLoadMore}
              disabled={isLoadingMore}
              className="px-6 py-2.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-xs font-semibold rounded-lg transition-all dark:text-zinc-200 cursor-pointer"
            >
              {isLoadingMore ? "Scrolling feed posts..." : "Load Older Posts"}
            </button>
          </div>
        )}

      </section>

      {/* 2. Side Panel Suggestions block (Right side: 320px wide matching clean minimalism design code) */}
      <aside className="w-[320px] hidden xl:block pt-4 text-left">
        
        {/* Current user switch bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3.5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-12 h-12 rounded-full object-cover border border-gray-150"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="text-xs font-bold text-gray-900 dark:text-white">
                {currentUser.username}
              </div>
              <div className="text-[11px] text-gray-400 truncate max-w-[150px]">
                {currentUser.name}
              </div>
            </div>
          </div>
          <button className="text-[11px] font-bold text-blue-500 hover:text-blue-600 uppercase tracking-wide cursor-pointer">
            Switch
          </button>
        </div>

        {/* Real Suggested follow list box */}
        <div className="flex justify-between items-baseline mb-4">
          <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
            Suggested for you
          </span>
          <button className="text-[10px] font-bold text-gray-700 dark:text-zinc-300 cursor-pointer">
            See All
          </button>
        </div>

        <div className="space-y-4">
          {seedUsers.slice(0, 4).map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-9 h-9 rounded-full object-cover border border-gray-100"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-gray-900 dark:text-white truncate max-w-[120px]">
                      {user.username}
                    </span>
                    {user.isVerified && (
                      <span className="w-3 h-3 bg-blue-500 text-white rounded-full flex items-center justify-center text-[7px]">✓</span>
                    )}
                  </div>
                  <div className="text-[10px] text-gray-450 dark:text-zinc-500 truncate max-w-[140px]">
                    {user.isFollowing ? "Follows you" : "New to Instagram"}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onFollowUserToggle(user.id)}
                className={`text-[10px] font-bold hover:opacity-85 cursor-pointer ${
                  user.isFollowing ? "text-gray-900 dark:text-white font-medium" : "text-blue-500"
                }`}
              >
                {user.isFollowing ? "Following" : "Follow"}
              </button>
            </div>
          ))}
        </div>

        {/* Footer Meta Credits */}
        <div className="mt-8 text-[10px] text-gray-300 dark:text-zinc-700 uppercase tracking-wider space-y-3 font-sans">
          <div>About • Help • Press • API • Jobs • Privacy • Terms</div>
          <div className="font-bold flex items-center gap-1 text-gray-400">
            <Sparkles className="w-3 h-3 text-rose-500" />
            <span>INSTAGRAM MINIMALIST ENGINE</span>
          </div>
        </div>

      </aside>

      {/* SHARE DIALOG MODAL PANEL (Standard Post OR Food Reel) */}
      {(sharingPost || sharingFoodReel) && (
        <div 
          onClick={() => { setSharingPost(null); setSharingFoodReel(null); }}
          className="fixed inset-0 bg-black/60 z-50 flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-zinc-950 p-6 rounded-t-3xl md:rounded-2xl shadow-2xl flex flex-col text-left border border-gray-150 dark:border-zinc-850 max-h-[50vh]"
          >
            <div className="flex justify-between items-center border-b border-gray-150 dark:border-zinc-900 pb-3 mb-4">
              <h3 className="font-bold text-xs text-rose-500 uppercase tracking-widest">
                Send {sharingPost ? "Post" : "Food Reel"} to Chat
              </h3>
              <button 
                onClick={() => { setSharingPost(null); setSharingFoodReel(null); }}
                className="text-xs font-black uppercase text-zinc-400 hover:text-black dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 no-scrollbar pb-3">
              {seedUsers.slice(0, 8).map((user) => (
                <div 
                  key={user.id}
                  className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-zinc-900 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <span className="font-bold text-xs text-gray-900 dark:text-white block truncate">
                        {user.name}
                      </span>
                      <span className="text-[10px] text-gray-450 block truncate">@{user.username}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSharePostSubmit(user.id, user.username)}
                    className="bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold uppercase py-1.5 px-3.5 rounded-lg active:scale-95 transition-all cursor-pointer"
                  >
                    Send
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
