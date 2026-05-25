import React, { useState, useEffect } from "react";
import { User, Post, Story, Chat, NotificationItem } from "./types";
import { 
  INITIAL_ME, 
  SEED_USERS, 
  SEED_POSTS, 
  SEED_STORIES, 
  SEED_CHATS, 
  SEED_NOTIFICATIONS 
} from "./data/initialData";

import Sidebar from "./components/Sidebar";
import BottomNav from "./components/BottomNav";
import FeedView from "./components/FeedView";
import ExploreView from "./components/ExploreView";
import MessagesView from "./components/MessagesView";
import NotificationsView from "./components/NotificationsView";
import ProfileView from "./components/ProfileView";
import WelcomeScreen from "./components/WelcomeScreen";
import CreatePostModal from "./components/CreatePostModal";
import ReelsView from "./components/ReelsView";
import SecurityCloneCenter from "./components/SecurityCloneCenter";
import { PlusSquare, Sun, Moon, LogOut, Instagram, ShieldAlert, Camera, Search, Lock, BellRing } from "lucide-react";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_ME);
  const [activeTab, setActiveTab] = useState<string>("feed");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("instagram-theme");
    return (saved === "dark" || saved === "light") ? saved : "light";
  });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Core Data States
  const [posts, setPosts] = useState<Post[]>(SEED_POSTS);
  const [stories, setStories] = useState<Story[]>(SEED_STORIES);
  const [chats, setChats] = useState<Chat[]>(SEED_CHATS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(SEED_NOTIFICATIONS);
  const [seedUsers, setSeedUsers] = useState<User[]>(SEED_USERS);

  // Security Toast overlay state
  const [securityToast, setSecurityToast] = useState<{
    visible: boolean;
    title: string;
    subtitle: string;
    icon: "screenshot" | "search" | "e2ee";
  } | null>(null);

  const handleTriggerSecurityToast = (title: string, subtitle: string, icon: "screenshot" | "search" | "e2ee") => {
    setSecurityToast({
      visible: true,
      title,
      subtitle,
      icon
    });
  };

  // Auto-dismiss toast
  useEffect(() => {
    if (securityToast?.visible) {
      const timer = setTimeout(() => {
        setSecurityToast(prev => prev ? { ...prev, visible: false } : null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [securityToast]);

  // Native Screenshot print screen listener keyup/keydown hook representation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "PrintScreen" || 
        e.key === "F12" || 
        (e.shiftKey && (e.metaKey || e.ctrlKey)) || 
        e.code === "PrintScreen"
      ) {
        // Trigger mock alert
        const newNotif: NotificationItem = {
          id: `notif_native_ss_${Date.now()}`,
          type: "screenshot",
          user: {
            name: "HARDWARE SCREEN SHIELD",
            username: "device_firmware",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
          },
          createdAt: "Just now",
          isRead: false
        };
        setNotifications(prev => [newNotif, ...prev]);
        handleTriggerSecurityToast(
          "📸 Screen Protection Intercepted!",
          "System caught a PrintScreen or F12 viewport frame capture attempt. Metadata stripped.",
          "screenshot"
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Sync theme to root class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("instagram-theme", theme);
  }, [theme]);

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Login handler
  const handleLoginSuccess = (customMeDetails: { name: string; username: string; avatar: string; bio: string; website?: string }) => {
    setCurrentUser({
      id: "me",
      name: customMeDetails.name,
      username: customMeDetails.username,
      avatar: customMeDetails.avatar,
      bio: customMeDetails.bio,
      website: customMeDetails.website || "",
      followersCount: 154,
      followingCount: 320,
      postsCount: 0,
    });
    setActiveTab("feed");
  };

  // 1. Follow / Unfollow User State Handler
  const handleFollowUserToggle = (targetUserId: string) => {
    setSeedUsers((prevUsers) =>
      prevUsers.map((u) => {
        if (u.id === targetUserId) {
          const isNowFollowing = !u.isFollowing;
          
          // Trigger mock follow notification
          if (isNowFollowing) {
            const followNotif: NotificationItem = {
              id: `notif_${Date.now()}`,
              type: "follow",
              user: {
                name: u.name,
                username: u.username,
                avatar: u.avatar
              },
              createdAt: "Just now",
              isRead: false
            };
            setNotifications(prev => [followNotif, ...prev]);
          }

          return {
            ...u,
            isFollowing: isNowFollowing,
            followersCount: isNowFollowing ? u.followersCount + 1 : u.followersCount - 1,
          };
        }
        return u;
      })
    );
  };

  // 2. Post Like action handler
  const handlePostLikeAction = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((p) => {
        if (p.id === postId) {
          const liked = !p.hasLiked;
          const currentLikes = liked ? p.likes + 1 : p.likes - 1;

          // Trigger mock notification on Like
          if (liked) {
            const likeNotif: NotificationItem = {
              id: `notif_${Date.now()}`,
              type: "like",
              user: {
                name: currentUser?.name || "Viewer",
                username: currentUser?.username || "anonymous",
                avatar: currentUser?.avatar || ""
              },
              postImage: p.image,
              createdAt: "Just now",
              isRead: false
            };
            setNotifications(prev => [likeNotif, ...prev]);
          }

          return {
            ...p,
            hasLiked: liked,
            likes: currentLikes,
          };
        }
        return p;
      })
    );
  };

  // 3. Post Save bookmark action handler
  const handlePostSaveAction = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            hasSaved: !p.hasSaved,
          };
        }
        return p;
      })
    );
  };

  // 4. Delete Own Post Option
  const handleDeletePost = (postId: string) => {
    setPosts((currentPosts) => currentPosts.filter((p) => p.id !== postId));
  };

  // 5. Publish newly created post
  const handleCreatePostSubmit = (imgUrl: string, captionText: string) => {
    if (!currentUser) return;

    const newPostItem: Post = {
      id: `post_${Date.now()}`,
      userId: "me",
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      image: imgUrl,
      caption: captionText,
      likes: 0,
      comments: [],
      saves: 0,
      createdAt: "1s ago",
    };

    setPosts((prevPosts) => [newPostItem, ...prevPosts]);
    
    // Increment local post counter dynamically
    setCurrentUser((prevMe) => {
      if (!prevMe) return null;
      return {
        ...prevMe,
        postsCount: prevMe.postsCount + 1,
      };
    });

    // Go back to the news feed to see the newly made post!
    setActiveTab("feed");
  };

  // 6. Support replying to stories with real-time feedback
  const handleSendStoryDMReply = (targetUserId: string, messageText: string) => {
    const targetUser = seedUsers.find(u => u.id === targetUserId);
    if (!targetUser) return;

    // Check if chat already exists
    const chatExists = chats.find(c => c.user.id === targetUserId);

    if (chatExists) {
      // Append message
      setChats(prev => prev.map(c => {
        if (c.user.id === targetUserId) {
          return {
            ...c,
            messages: [...c.messages, {
              id: `m_${Date.now()}`,
              chatId: c.id,
              sender: "me",
              text: messageText,
              createdAt: "Just now"
            }]
          };
        }
        return c;
      }));
    } else {
      // Create new chat
      const newChat: Chat = {
        id: `chat_${Date.now()}`,
        user: targetUser,
        isOnline: true,
        unread: false,
        messages: [{
          id: `m_${Date.now()}`,
          chatId: `chat_${Date.now()}`,
          sender: "me",
          text: messageText,
          createdAt: "Just now"
        }]
      };
      setChats(prev => [newChat, ...prev]);
    }
  };

  // Filter Badge counters
  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;
  const unreadMessagesCount = chats.filter(c => c.unread).length;

  if (!currentUser) {
    return <WelcomeScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-black text-[#262626] dark:text-zinc-200 transition-colors duration-300">
      
      {/* Sidebar - Desktop Only with unread dynamic states */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openCreateModal={() => setIsCreateModalOpen(true)}
        currentUser={currentUser}
        theme={theme}
        setTheme={setTheme}
        unreadMessagesCount={unreadMessagesCount}
        unreadNotifsCount={unreadNotifsCount}
      />

      {/* Mobile-only header displaying logo, toggle theme & logout */}
      <header className="md:hidden sticky top-0 bg-white dark:bg-black border-b border-gray-150 dark:border-zinc-900 z-40 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setActiveTab("feed")}>
          <h1 className="text-xl font-black italic tracking-tight font-sans text-black dark:text-white select-none">
            Instagram
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="text-gray-500 hover:text-black dark:hover:text-white"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-500" />}
          </button>
          
          <button
            onClick={handleLogout}
            className="text-gray-400 hover:text-rose-500 transition-colors"
            title="Log out of custom account"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main container column wrapper */}
      <main className="md:pl-64 min-h-screen pb-16 md:pb-0">
        
        {/* Render selected view content dynamically */}
        <div className="fade-in duration-200">
          
          {activeTab === "feed" && (
            <FeedView
              posts={posts}
              setPosts={setPosts}
              stories={stories}
              setStories={setStories}
              currentUser={currentUser}
              seedUsers={seedUsers}
              onFollowUserToggle={handleFollowUserToggle}
              onPostLikeAction={handlePostLikeAction}
              onPostSaveAction={handlePostSaveAction}
              onSendDMReply={handleSendStoryDMReply}
              onDeletePost={handleDeletePost}
              onAddNotification={(n) => setNotifications(prev => [n, ...prev])}
              onTriggerToast={handleTriggerSecurityToast}
            />
          )}

          {activeTab === "search" && (
            <ExploreView
              posts={posts}
              setPosts={setPosts}
              seedUsers={seedUsers}
              setSeedUsers={setSeedUsers}
              onFollowUserToggle={handleFollowUserToggle}
              onPostLikeAction={handlePostLikeAction}
              onAddNotification={(n) => setNotifications(prev => [n, ...prev])}
              onTriggerToast={handleTriggerSecurityToast}
            />
          )}

          {activeTab === "explore" && (
            <ExploreView
              posts={posts}
              setPosts={setPosts}
              seedUsers={seedUsers}
              setSeedUsers={setSeedUsers}
              onFollowUserToggle={handleFollowUserToggle}
              onPostLikeAction={handlePostLikeAction}
              onAddNotification={(n) => setNotifications(prev => [n, ...prev])}
              onTriggerToast={handleTriggerSecurityToast}
            />
          )}

          {activeTab === "messages" && (
            <MessagesView
              chats={chats}
              setChats={setChats}
              currentUser={currentUser}
            />
          )}

          {activeTab === "notifications" && (
            <NotificationsView
              notifications={notifications}
              setNotifications={setNotifications}
            />
          )}

          {activeTab === "profile" && (
            <ProfileView
              user={currentUser}
              setUser={setCurrentUser}
              posts={posts}
              setPosts={setPosts}
              onDeletePost={handleDeletePost}
            />
          )}

          {activeTab === "reels" && (
            <ReelsView
              currentUser={currentUser}
              seedUsers={seedUsers}
              onFollowUserToggle={handleFollowUserToggle}
              onSendDMReply={handleSendStoryDMReply}
            />
          )}

        </div>

      </main>

      {/* Mobile Navigation bar at the bottom */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openCreateModal={() => setIsCreateModalOpen(true)}
        currentUser={currentUser}
        unreadMessagesCount={unreadMessagesCount}
        unreadNotifsCount={unreadNotifsCount}
      />

      {/* Create New Post Composer Overlay */}
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreatePostSubmit}
      />

      {/* Quick desktop-only bottom-right manual logout */}
      <div className="hidden md:block fixed bottom-4 right-4 z-40">
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-extrabold bg-white dark:bg-zinc-950 hover:bg-red-50 hover:text-red-600 dark:hover:bg-rose-950/20 border border-gray-150 dark:border-zinc-800 transition-colors shadow-xs text-gray-500 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit Account</span>
        </button>
      </div>

      {/* Floating Real-Time Security Warning Toast HUD */}
      {securityToast && securityToast.visible && (
        <div id="realtime-security-toast" className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-4 md:max-w-md bg-zinc-950 text-white p-4 rounded-xl border-2 border-emerald-500/40 shadow-2xl z-55 animate-fade-in flex items-start gap-3.5 select-none text-left">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 shrink-0 mt-0.5">
            {securityToast.icon === "screenshot" && <Camera className="w-4 h-4 text-orange-400 animate-pulse" />}
            {securityToast.icon === "search" && <Search className="w-4 h-4 text-indigo-400" />}
            {securityToast.icon === "e2ee" && <Lock className="w-4 h-4 text-emerald-400" />}
          </div>
          <div className="flex-grow space-y-1 text-left min-w-0">
            <h5 className="font-sans font-black text-[9px] uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
              <span>Security Event Broadcast</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </h5>
            <p className="text-xs font-bold text-white leading-snug">
              {securityToast.title}
            </p>
            <p className="text-[10px] text-zinc-400 leading-normal font-medium">
              {securityToast.subtitle}
            </p>
          </div>
          <button 
            onClick={() => setSecurityToast(prev => prev ? { ...prev, visible: false } : null)}
            className="text-xs text-zinc-500 hover:text-white shrink-0 self-start cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

    </div>
  );
}
