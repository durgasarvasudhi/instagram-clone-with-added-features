import React from "react";
import { Heart, MessageCircle, UserPlus, Sparkles, Check, ShieldAlert, Camera, Search, Lock } from "lucide-react";
import { NotificationItem } from "../types";

interface NotificationsViewProps {
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
}

export default function NotificationsView({ notifications, setNotifications }: NotificationsViewProps) {
  
  const handleMarkAllRead = () => {
    setNotifications((curr) => curr.map((n) => ({ ...n, isRead: true })));
  };

  const handleClearNotif = (notifId: string) => {
    setNotifications((curr) => curr.filter((n) => n.id !== notifId));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div id="notifications-panel" className="max-w-xl mx-auto py-8 px-4 bg-white dark:bg-black transition-colors duration-300">
      
      {/* Title block */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-zinc-900">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Notifications
          </h2>
          {unreadCount > 0 && (
            <p className="text-xs text-rose-500 font-medium">
              You have {unreadCount} unread update{unreadCount > 1 ? "s" : ""}
            </p>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-950 transition-colors cursor-pointer"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Notifications list queue */}
      <div id="notifications-list" className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-16 space-y-3 text-gray-400 dark:text-zinc-600">
            <Heart className="w-12 h-12 stroke-[1.2px] mx-auto text-gray-300" />
            <h3 className="font-semibold text-sm">Quiet in here</h3>
            <p className="text-xs max-w-xs mx-auto">
              Any likes, comments, or follow counts will appear right here as users browse your posts.
            </p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                notif.isRead 
                  ? "bg-white dark:bg-black border-gray-100 dark:border-zinc-90 w" 
                  : "bg-rose-50/30 dark:bg-zinc-900/40 border-rose-100/40 dark:border-zinc-800"
              }`}
            >
              <div className="flex items-start gap-3.5">
                {/* User avatar indicator */}
                <div className="relative shrink-0">
                  <img
                    src={notif.user.avatar}
                    alt={notif.user.username}
                    className="w-11 h-11 rounded-full object-cover border border-gray-100 dark:border-zinc-850"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category icon overlay */}
                  <div className={`absolute -bottom-1 -right-1 p-1 rounded-full text-white shadow-sm ${
                    notif.type === "like" 
                      ? "bg-rose-500" 
                      : notif.type === "comment" 
                      ? "bg-blue-500" 
                      : notif.type === "screenshot"
                      ? "bg-orange-500"
                      : notif.type === "search"
                      ? "bg-indigo-500"
                      : notif.type === "security_alert"
                      ? "bg-teal-500"
                      : "bg-emerald-500"
                  }`}>
                    {notif.type === "like" && <Heart className="w-2.5 h-2.5 fill-current" />}
                    {notif.type === "comment" && <MessageCircle className="w-2.5 h-2.5 fill-current" />}
                    {notif.type === "follow" && <UserPlus className="w-2.5 h-2.5" />}
                    {notif.type === "screenshot" && <Camera className="w-2.5 h-2.5" />}
                    {notif.type === "search" && <Search className="w-2.5 h-2.5" />}
                    {notif.type === "security_alert" && <Lock className="w-2.5 h-2.5" />}
                  </div>
                </div>

                {/* Text explanation */}
                <div className="text-xs leading-relaxed text-gray-700 dark:text-zinc-300 select-text">
                  <span className="font-bold text-gray-900 dark:text-white mr-1">
                    @{notif.user.username}
                  </span>
                  <span>
                    {notif.type === "like" && "liked your recent photo submission."}
                    {notif.type === "comment" && `commented: "${notif.commentText}"`}
                    {notif.type === "follow" && "started following your creative portfolio."}
                    {notif.type === "screenshot" && "took high-fidelity screenshot of your profile page! Device protect alert triggered."}
                    {notif.type === "search" && "searched and viewed your secure profile records folder."}
                    {notif.type === "security_alert" && "successfully completed an end-to-end encrypted handshake tunnel validation."}
                  </span>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-gray-400">{notif.createdAt}</span>
                    {!notif.isRead && (
                      <span className="text-[9px] font-bold tracking-wider text-rose-500 uppercase">
                        • New update
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Target Image preview or dismiss button */}
              <div className="flex items-center gap-3 shrink-0">
                {notif.postImage && (
                  <img
                    src={notif.postImage}
                    alt="Target Post"
                    className="w-10 h-10 rounded-lg object-cover border border-gray-100 dark:border-zinc-800"
                    referrerPolicy="no-referrer"
                  />
                )}
                
                <button
                  onClick={() => handleClearNotif(notif.id)}
                  className="p-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-zinc-900 text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                  title="Dismiss update"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}
