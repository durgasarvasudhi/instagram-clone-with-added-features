import React from "react";
import { 
  Home, 
  Search, 
  Compass, 
  MessageCircle, 
  Heart, 
  PlusSquare, 
  User as UserIcon, 
  LogOut, 
  Sun, 
  Moon,
  Instagram,
  Film
} from "lucide-react";
import { User } from "../types";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openCreateModal: () => void;
  currentUser: User;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  unreadMessagesCount: number;
  unreadNotifsCount: number;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  openCreateModal,
  currentUser,
  theme,
  setTheme,
  unreadMessagesCount,
  unreadNotifsCount,
}: SidebarProps) {
  const menuItems = [
    { id: "feed", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "reels", label: "Reels", icon: Film },
    { id: "explore", label: "Explore", icon: Compass },
    { 
      id: "messages", 
      label: "Messages", 
      icon: MessageCircle,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined 
    },
    { 
      id: "notifications", 
      label: "Notifications", 
      icon: Heart,
      badge: unreadNotifsCount > 0 ? unreadNotifsCount : undefined 
    },
    { id: "create", label: "Create", icon: PlusSquare, action: openCreateModal },
    { id: "profile", label: "Profile", icon: UserIcon },
  ];

  return (
    <aside id="app-sidebar" className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-64 border-r border-gray-200 dark:border-zinc-800 bg-white dark:bg-black p-6 z-30 transition-colors duration-300">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => setActiveTab("feed")}>
        <Instagram id="sidebar-instagram-icon" className="w-8 h-8 text-black dark:text-white" />
        <span id="sidebar-app-title" className="font-sans font-bold text-xl tracking-tight text-gray-900 dark:text-white select-none">
          Instagram
        </span>
      </div>

      {/* Navigation List */}
      <nav id="sidebar-nav" className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              id={`sidebar-item-${item.id}`}
              key={item.id}
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  setActiveTab(item.id);
                }
              }}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl text-left transition-all duration-200 group relative ${
                isActive 
                  ? "bg-slate-100 dark:bg-zinc-900 text-black dark:text-white font-semibold" 
                  : "text-zinc-630 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-950 hover:text-black dark:hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <IconComponent 
                  className={`w-6 h-6 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? "text-rose-500 stroke-[2.5px]" : "stroke-[1.8px]"
                  }`} 
                />
                <span className="text-[15px]">{item.label}</span>
              </div>

              {/* Badges for Notifications and Chats */}
              {item.badge !== undefined && (
                <span className="flex items-center justify-center bg-rose-500 text-white text-[11px] font-bold h-5 min-w-5 px-1 rounded-full animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer Controls */}
      <div id="sidebar-footer" className="mt-auto space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-900">
        {/* Dark Mode Switcher */}
        <button
          id="toggle-theme-btn"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="w-full flex items-center gap-3.5 p-3 rounded-xl text-zinc-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-950 hover:text-black dark:hover:text-white text-left transition-colors duration-200"
        >
          {theme === "light" ? (
            <>
              <Moon className="w-6 h-6 stroke-[1.8px]" />
              <span className="text-[15px]">Dark Mode</span>
            </>
          ) : (
            <>
              <Sun className="w-6 h-6 stroke-[1.8px] text-amber-500" />
              <span className="text-[15px]">Light Mode</span>
            </>
          )}
        </button>

        {/* Current logged in user button */}
        <button
          id="sidebar-profile-link"
          onClick={() => setActiveTab("profile")}
          className="w-full flex items-center gap-3.5 p-2 rounded-xl text-left transition-colors hover:bg-slate-50 dark:hover:bg-zinc-950"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-zinc-800"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-medium text-sm text-gray-900 dark:text-white truncate">
              {currentUser.name}
            </span>
            <span className="text-xs text-gray-400 dark:text-zinc-500 truncate">
              @{currentUser.username}
            </span>
          </div>
        </button>
      </div>
    </aside>
  );
}
