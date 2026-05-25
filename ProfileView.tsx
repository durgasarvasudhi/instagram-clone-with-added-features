import React, { useState } from "react";
import { Grid, Bookmark, Edit, Globe, Plus, Trash2, Heart, MessageCircle } from "lucide-react";
import { User, Post } from "../types";

interface ProfileViewProps {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  onDeletePost: (postId: string) => void;
}

export default function ProfileView({ user, setUser, posts, setPosts, onDeletePost }: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<"posts" | "saved">("posts");
  const [isEditing, setIsEditing] = useState(false);
  
  // Editorial fields
  const [editName, setEditName] = useState(user.name);
  const [editBio, setEditBio] = useState(user.bio);
  const [editWebsite, setEditWebsite] = useState(user.website || "");
  const [editAvatar, setEditAvatar] = useState(user.avatar);

  // Filter posts belonging to 'me'
  const myPosts = posts.filter((p) => p.userId === "me" || p.userId === "sarah_travels" || p.username === "sarah_travels");
  // Filter bookmarked posts
  const savedPosts = posts.filter((p) => p.hasSaved);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: editName,
      bio: editBio,
      website: editWebsite,
      avatar: editAvatar,
    }));
    setIsEditing(false);
  };

  return (
    <div id="profile-container" className="max-w-4xl mx-auto py-8 px-4 text-[#262626] dark:text-zinc-200 transition-colors duration-300">
      
      {/* 1. Profile Header Stats & Info */}
      <div id="profile-header" className="flex flex-col md:flex-row gap-8 items-center md:items-start pb-8 border-b border-gray-200 dark:border-zinc-800">
        
        {/* Avatar with Ring */}
        <div className="relative shrink-0 select-none">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-26 h-26 md:w-34 md:h-34 rounded-full object-cover border-[4px] border-white dark:border-black bg-zinc-100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* User Stats & Info */}
        <div className="flex-grow text-center md:text-left space-y-4 w-full">
          {/* Identity & Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white">
              @{user.username}
            </h2>
            
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors cursor-pointer text-gray-900 dark:text-white"
            >
              <Edit className="w-3.5 h-3.5" />
              {isEditing ? "Close Editor" : "Edit Profile"}
            </button>
          </div>

          {/* Followers counts etc */}
          <div className="flex justify-center md:justify-start gap-8 py-1.5 text-sm">
            <div>
              <span className="font-bold text-gray-950 dark:text-white mr-1">{myPosts.length}</span>
              <span className="text-gray-500 dark:text-zinc-400 text-xs">posts</span>
            </div>
            <div>
              <span className="font-bold text-gray-950 dark:text-white mr-1">{user.followersCount}</span>
              <span className="text-gray-500 dark:text-zinc-400 text-xs">followers</span>
            </div>
            <div>
              <span className="font-bold text-gray-950 dark:text-white mr-1">{user.followingCount}</span>
              <span className="text-gray-500 dark:text-zinc-400 text-xs">following</span>
            </div>
          </div>

          {/* Bio block containing website */}
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">
              {user.name}
            </h3>
            <p className="text-xs text-gray-700 dark:text-zinc-350 max-w-md mx-auto md:mx-0 leading-relaxed whitespace-pre-line select-text">
              {user.bio}
            </p>
            {user.website && (
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-500 hover:underline font-semibold"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{user.website}</span>
              </a>
            )}
          </div>
        </div>

      </div>

      {/* 2. Direct Profile Quick Info Edit Form */}
      {isEditing && (
        <form onSubmit={handleSaveProfile} className="my-6 p-6 bg-slate-50 dark:bg-zinc-900/50 rounded-2xl border border-gray-150 dark:border-zinc-800/80 space-y-4 animate-fade-in text-left">
          <h3 className="font-bold text-xs text-rose-500 uppercase tracking-widest">
            Profile Settings Editor
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Display Name</label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Website link (without https://)</label>
              <input
                type="text"
                value={editWebsite}
                onChange={(e) => setEditWebsite(e.target.value)}
                placeholder="yoursite.com"
                className="w-full text-xs px-3.5 py-2.5 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Custom Photo URL</label>
            <input
              type="url"
              required
              value={editAvatar}
              onChange={(e) => setEditAvatar(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Interactive Bio</label>
            <textarea
              rows={3}
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none resize-none"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-lg text-xs font-semibold border border-gray-200 dark:border-zinc-800 hover:bg-white text-gray-500 dark:text-zinc-400 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-600 cursor-pointer"
            >
              Apply Updates
            </button>
          </div>
        </form>
      )}

      {/* 3. Toggles Grid or Bookmarks */}
      <div className="flex justify-center gap-12 border-b border-gray-100 dark:border-zinc-900 mt-6 md:mt-2">
        <button
          onClick={() => setActiveTab("posts")}
          className={`flex items-center gap-2 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-t-2 -mt-[2px] ${
            activeTab === "posts" 
              ? "border-black dark:border-white text-black dark:text-white" 
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>Posts ({myPosts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("saved")}
          className={`flex items-center gap-2 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-t-2 -mt-[2px] ${
            activeTab === "saved" 
              ? "border-black dark:border-white text-black dark:text-white" 
              : "border-transparent text-gray-400 hover:text-gray-600"
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved ({savedPosts.length})</span>
        </button>
      </div>

      {/* 4. Display Render Grid */}
      <div className="mt-6">
        {activeTab === "posts" ? (
          myPosts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Grid className="w-10 h-10 mx-auto text-gray-300 stroke-[1.2]" />
              <h4 className="font-semibold text-sm">No Published Posts Yet</h4>
              <p className="text-xs text-gray-400">Click the '+' button in the navigation bar to post your first photo with AI captions!</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1 md:gap-4">
              {myPosts.map((post) => (
                <div key={post.id} className="relative aspect-square bg-slate-50 dark:bg-zinc-900 rounded-sm overflow-hidden group select-none shadow-xs border border-gray-100 dark:border-zinc-850">
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover stats overlays */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-200 flex flex-col justify-between p-3">
                    
                    {/* Delete button (only me) */}
                    <div className="flex justify-end">
                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="p-1 px-2 text-[10px] bg-red-600 text-white font-bold rounded-md hover:bg-red-750 transition-colors cursor-pointer"
                        title="Delete this own post"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-4 text-white text-xs font-bold">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4 fill-white" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>{post.comments.length}</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-white/80 line-clamp-1">
                      {post.caption}
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          savedPosts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Bookmark className="w-10 h-10 mx-auto text-gray-300 stroke-[1.2]" />
              <h4 className="font-semibold text-sm">No Bookmarked Media</h4>
              <p className="text-xs text-gray-400 text-center max-w-xs mx-auto">
                Any posts you save or bookmark by clicking the bookmark flag will appear in this private drawer.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1 md:gap-4">
              {savedPosts.map((post) => (
                <div key={post.id} className="relative aspect-square bg-slate-50 dark:bg-zinc-900 rounded-sm overflow-hidden group">
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Stats tooltip display */}
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4 text-white text-xs font-bold">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4 fill-white" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>{post.comments.length}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

    </div>
  );
}
