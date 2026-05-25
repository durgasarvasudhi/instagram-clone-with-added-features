import React from "react";
import { Home, Search, PlusSquare, MessageCircle, Heart, User as UserIcon, Film } from "lucide-react";
import { User } from "../types";

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openCreateModal: () => void;
  currentUser: User;
  unreadMessagesCount: number;
  unreadNotifsCount: number;
}

export default function BottomNav({
  activeTab,
  setActiveTab,
  openCreateModal,
  currentUser,
  unreadMessagesCount,
  unreadNotifsCount,
}: BottomNavProps) {
  return (
    <nav id="app-bottom-nav" className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-black flex items-center justify-around px-2 py-1 z-35 transition-colors duration-300">
      
      {/* Home tab */}
      <button
        id="bottom-nav-feed"
        onClick={() => setActiveTab("feed")}
        className={`flex flex-col items-center justify-center p-2 rounded-xl text-zinc-500 dark:text-zinc-400`}
      >
        <Home 
          className={`w-6 h-6 transition-all ${
            activeTab === "feed" ? "text-rose-500 stroke-[2.5px] scale-110" : "stroke-[2px]"
          }`} 
        />
      </button>

      {/* Search / Explore */}
      <button
        id="bottom-nav-search"
        onClick={() => setActiveTab("search")}
        className={`flex flex-col items-center justify-center p-2 rounded-xl text-zinc-500 dark:text-zinc-400`}
      >
        <Search 
          className={`w-6 h-6 transition-all ${
            activeTab === "search" || activeTab === "explore" ? "text-rose-500 stroke-[2.5px] scale-110" : "stroke-[2px]"
          }`} 
        />
      </button>

      {/* Reels */}
      <button
        id="bottom-nav-reels"
        onClick={() => setActiveTab("reels")}
        className={`flex flex-col items-center justify-center p-2 rounded-xl text-zinc-500 dark:text-zinc-400`}
      >
        <Film 
          className={`w-6 h-6 transition-all ${
            activeTab === "reels" ? "text-rose-500 stroke-[2.5px] scale-110" : "stroke-[2px]"
          }`} 
        />
      </button>

      {/* Create, floating style */}
      <button
        id="bottom-nav-create"
        onClick={openCreateModal}
        className="flex flex-col items-center justify-center p-2 rounded-full text-zinc-500 dark:text-zinc-400 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:scale-110 active:scale-95 transition-all"
      >
        <PlusSquare className="w-6 h-6 text-black dark:text-white stroke-[2px]" />
      </button>

      {/* Messages */}
      <button
        id="bottom-nav-messages"
        onClick={() => setActiveTab("messages")}
        className="flex flex-col items-center justify-center p-2 rounded-xl text-zinc-500 dark:text-zinc-400 relative"
      >
        <MessageCircle 
          className={`w-6 h-6 transition-all ${
            activeTab === "messages" ? "text-rose-500 stroke-[2.5px] scale-110" : "stroke-[2px]"
          }`} 
        />
        {unreadMessagesCount > 0 && (
          <span className="absolute top-1 right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
          </span>
        )}
      </button>

      {/* Notifications tab (Mobile merge or separate trigger) */}
      <button
        id="bottom-nav-notifications"
        onClick={() => setActiveTab("notifications")}
        className="flex flex-col items-center justify-center p-2 rounded-xl text-zinc-500 dark:text-zinc-400 relative"
      >
        <Heart 
          className={`w-6 h-6 transition-all ${
            activeTab === "notifications" ? "text-rose-500 stroke-[2.5px] scale-110" : "stroke-[2px]"
          }`} 
        />
        {unreadNotifsCount > 0 && (
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
        )}
      </button>

      {/* Profile */}
      <button
        id="bottom-nav-profile"
        onClick={() => setActiveTab("profile")}
        className={`flex items-center justify-center p-1 rounded-full border-2 ${
          activeTab === "profile" ? "border-rose-500" : "border-transparent"
        }`}
      >
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-7 h-7 rounded-full object-cover"
          referrerPolicy="no-referrer"
        />
      </button>

    </nav>
  );
}
