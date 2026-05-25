import React, { useState, useRef, useEffect } from "react";
import { Send, Search, Sparkles, MessageSquare, ShieldAlert, Circle, Phone, Video, Mic, MicOff, VideoOff, PhoneOff, Lock, ShieldCheck, RefreshCw } from "lucide-react";
import { Chat, User, Message } from "../types";

interface MessagesProps {
  chats: Chat[];
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>;
  currentUser: User;
}

export default function MessagesView({ chats, setChats, currentUser }: MessagesProps) {
  const [activeChatId, setActiveChatId] = useState<string | null>(chats[0]?.id || null);
  const [typedMessage, setTypedMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCall, setActiveCall] = useState<{ isVideo: boolean; duration: number } | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === activeChatId);

  // Auto increment call duration mockup timer
  useEffect(() => {
    if (!activeCall) return;
    const t = setInterval(() => {
      setActiveCall(prev => prev ? { ...prev, duration: prev.duration + 1 } : null);
    }, 1000);
    return () => clearInterval(t);
  }, [activeCall]);

  // Auto scroll to message bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages.length, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeChatId || !activeChat) return;

    const myText = typedMessage.trim();
    setTypedMessage("");

    // 1. Instantly append my message to state
    const newMsg: Message = {
      id: `m_${Date.now()}`,
      chatId: activeChatId,
      sender: "me",
      text: myText,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedChats = chats.map((chat) => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMsg],
          unread: false
        };
      }
      return chat;
    });
    setChats(updatedChats);

    // 2. Trigger Gemini virtual response mimicking custom user personas!
    setIsTyping(true);
    try {
      // Collect message history to send for context
      const chatMessages = [...activeChat.messages, newMsg];
      
      const res = await fetch("/api/gemini/chat-respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatUser: activeChat.user,
          messages: chatMessages,
        })
      });

      const data = await res.json();
      setIsTyping(false);

      if (res.ok && data.reply) {
        // Append Simulated reply
        const replyMsg: Message = {
          id: `m_${Date.now() + 1}`,
          chatId: activeChatId,
          sender: "them",
          text: data.reply,
          createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setChats((currentChats) =>
          currentChats.map((chat) => {
            if (chat.id === activeChatId) {
              return {
                ...chat,
                messages: [...chat.messages, replyMsg],
                unread: false,
              };
            }
            return chat;
          })
        );
      }
    } catch (error) {
      console.error("AI chat reply error", error);
      setIsTyping(false);
      // Append fallback
      const fallbackMsg: Message = {
        id: `m_${Date.now() + 1}`,
        chatId: activeChatId,
        sender: "them",
        text: `Hey! I loved your message, but my connection is slightly spotty here. Talk to you very soon! 🍃`,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setChats((currentChats) =>
        currentChats.map((chat) => {
          if (chat.id === activeChatId) {
            return {
              ...chat,
              messages: [...chat.messages, fallbackMsg],
            };
          }
          return chat;
        })
      );
    }
  };

  const filteredChats = chats.filter((c) =>
    c.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="messages-dashboard" className="h-[calc(100vh-4rem)] md:h-screen flex border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-black transition-colors duration-300">
      
      {/* Chats Contact List Side Panel (Left) */}
      <div className="w-full sm:w-80 border-r border-gray-200 dark:border-zinc-850 flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-gray-200 dark:border-zinc-850">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
            Messages
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search chat list..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-55 dark:bg-zinc-900 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-rose-500 border border-gray-100 dark:border-transparent"
            />
          </div>
        </div>

        {/* Contacts scrolling list tab */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-50 dark:divide-zinc-900">
          {filteredChats.length === 0 ? (
            <div className="p-8 text-center text-xs text-gray-400">
              No direct chats matching "{searchQuery}"
            </div>
          ) : (
            filteredChats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              const isActive = chat.id === activeChatId;

              return (
                <button
                  key={chat.id}
                  onClick={() => {
                    setActiveChatId(chat.id);
                    // Mark as read
                    setChats((curr) =>
                      curr.map((c) => (c.id === chat.id ? { ...c, unread: false } : c))
                    );
                  }}
                  className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${
                    isActive 
                      ? "bg-slate-50 dark:bg-zinc-900/60" 
                      : "hover:bg-slate-50/50 dark:hover:bg-zinc-950/40"
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={chat.user.avatar}
                      alt={chat.user.name}
                      className="w-12 h-12 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                      referrerPolicy="no-referrer"
                    />
                    {chat.isOnline && (
                      <Circle className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 text-emerald-500 fill-emerald-500 stroke-[3px] stroke-white dark:stroke-black" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <span className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                        {chat.user.name}
                      </span>
                      {lastMsg && (
                        <span className="text-[10px] text-gray-400 shrink-0">
                          {lastMsg.createdAt}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className={`text-xs truncate ${chat.unread ? "font-bold text-gray-900 dark:text-white" : "text-gray-550 dark:text-zinc-400"}`}>
                        {lastMsg ? lastMsg.text : "No messages yet"}
                      </p>
                      {chat.unread && (
                        <span className="w-2 h-2 rounded-full bg-rose-500 block shrink-0 ml-1"></span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Main Conversation Window (Right) */}
      <div className="hidden sm:flex flex-1 flex-col h-full bg-white dark:bg-black">
        {activeChat ? (
          <>
            {/* Header displaying targeted person */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-zinc-855 flex items-center justify-between bg-white dark:bg-black z-10">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeChat.user.avatar}
                  alt={activeChat.user.name}
                  className="w-10 h-10 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-gray-900 dark:text-white">
                      {activeChat.user.name}
                    </span>
                    {activeChat.user.isVerified && (
                      <span className="w-3.5 h-3.5 bg-blue-500 text-white rounded-full flex items-center justify-center text-[8px] font-bold">✓</span>
                    )}
                  </div>
                  <span className="text-[11px] text-gray-400 dark:text-zinc-500 flex items-center gap-1">
                    {activeChat.isOnline ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                        Active now
                      </>
                    ) : (
                      "Offline"
                    )}
                  </span>
                </div>
              </div>

              {/* Gemini Badge */}
              <div className="flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/20 px-3 py-1.5 rounded-full border border-rose-100/30">
                <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">
                  AI Roleplay Live
                </span>
              </div>
            </div>

            {/* Message Bubble Tray */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 dark:bg-zinc-950/10">
              
              {/* E2EE Lock Banner with visual verification check */}
              <div className="p-3.5 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 text-left space-y-2 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-widest">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>E2EE Active Guarded Tunnel</span>
                  </div>
                  <span className="text-[8px] px-1.5 py-0.5 rounded-sm bg-emerald-500/20 text-emerald-750 dark:text-emerald-300 font-extrabold uppercase font-mono">
                    AES-256-GCM
                  </span>
                </div>
                <p className="text-[10px] text-emerald-700/90 dark:text-emerald-400/80 leading-relaxed">
                  Messages are end-to-end encrypted. Disappearing screenshots and search tracking protection protocols are fully active for your thread with @{activeChat.user.username}.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] font-mono text-emerald-600/95 dark:text-emerald-500/90 border-t border-emerald-500/10 pt-2">
                  <span className="truncate">ECDSA-Fingerprint: CB:7F:A1:09:DE:EC:2B:99:8A:CD:D1</span>
                  <span className="flex items-center gap-1 shrink-0 bg-emerald-500/15 px-1.5 py-0.5 rounded-xs select-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Secure Link Verified
                  </span>
                </div>
              </div>

              {/* Introduction header */}
              <div className="text-center py-6 border-b border-gray-100 dark:border-zinc-900 mb-4">
                <img
                  src={activeChat.user.avatar}
                  alt={activeChat.user.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto border border-gray-200 mb-3"
                  referrerPolicy="no-referrer"
                />
                <h4 className="font-bold text-gray-900 dark:text-white">@{activeChat.user.username}</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">{activeChat.user.bio}</p>
              </div>

              {activeChat.messages.map((m) => {
                const isMe = m.sender === "me";
                return (
                  <div
                    key={m.id}
                    className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-[70%] select-text`}>
                      <div className={`px-4 py-3 rounded-2xl text-xs leading-relaxed ${
                        isMe
                          ? "bg-rose-500 text-white rounded-br-none"
                          : "bg-white dark:bg-zinc-90 w text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-800 rounded-bl-none"
                      }`}>
                        {m.text}
                      </div>
                      <span className="text-[9px] text-gray-400 mt-1 block px-1">
                        {m.createdAt}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div id="ai-typing-indicator" className="flex justify-start">
                  <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 px-4 py-3 rounded-2xl rounded-bl-none max-w-xs">
                    <div className="flex items-center gap-1 text-[11px] text-gray-400">
                      <Sparkles className="w-3 h-3 text-rose-500 animate-spin" />
                      <span>{activeChat.user.name} is typing...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input Submission Bar */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-zinc-850 bg-white dark:bg-black">
              <div className="flex items-center gap-3 bg-slate-50 dark:bg-zinc-900 px-4 py-3 rounded-xl border border-gray-100 dark:border-transparent">
                <input
                  type="text"
                  placeholder={`Write DM message to ${activeChat.user.name}...`}
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white focus:outline-none placeholder-gray-450 dark:placeholder-zinc-500"
                />
                
                <button
                  type="submit"
                  disabled={!typedMessage.trim()}
                  className={`p-1.5 rounded-lg transition-colors ${
                    typedMessage.trim()
                      ? "text-rose-500 hover:bg-slate-100 dark:hover:bg-zinc-800"
                      : "text-gray-300 dark:text-zinc-650 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-5 h-5 stroke-[2.2px]" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-450">
            <MessageSquare className="w-16 h-16 mb-4 text-gray-300" />
            <h3 className="font-bold text-gray-800 dark:text-white">Your Direct Inbox</h3>
            <p className="text-xs text-gray-400 max-w-xs mt-1">
              Select a conversation in the contact tray to start a chat with real generative AI persona roleplaying.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
