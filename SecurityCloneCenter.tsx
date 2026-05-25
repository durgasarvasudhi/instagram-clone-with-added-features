import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Camera, 
  Search, 
  Lock, 
  RefreshCw, 
  Play, 
  Pause, 
  AlertCircle, 
  Eye, 
  Check, 
  LockKeyhole,
  FileVideo,
  MonitorCheck
} from "lucide-react";
import { NotificationItem, User } from "../types";

interface SecurityCloneCenterProps {
  currentUser: User;
  onAddNotification: (notif: NotificationItem) => void;
  onTriggerToast: (message: string, subtitle: string, icon: "screenshot" | "search" | "e2ee") => void;
}

export default function SecurityCloneCenter({ 
  currentUser, 
  onAddNotification, 
  onTriggerToast 
}: SecurityCloneCenterProps) {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoStep, setDemoStep] = useState<"idle" | "handshake" | "breach_attempt" | "secure_alert_dispatched" | "complete">("idle");
  const [keysExchanged, setKeysExchanged] = useState(false);
  const [activeHandshakeKey, setActiveHandshakeKey] = useState("0x4A7B...9E1F");
  const [dismissed, setDismissed] = useState(false);

  // Auto demonstration video play simulation timings
  useEffect(() => {
    let t: any;
    if (isPlayingDemo) {
      setDemoStep("handshake");
      t = setTimeout(() => {
        setDemoStep("breach_attempt");
        t = setTimeout(() => {
          setDemoStep("secure_alert_dispatched");
          
          // Dispatch a real simulated notification to the user
          const mockAttacker = "cozy_bites";
          onAddNotification({
            id: `ss_notif_${Date.now()}`,
            type: "screenshot",
            user: {
              name: "Cozy Bites Feed",
              username: mockAttacker,
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
            },
            createdAt: "Just now",
            isRead: false
          });
          onTriggerToast(
            "Security Breach Caught!",
            `@${mockAttacker} attempted a screenshot of your private recipe. Metadata wiped.`,
            "screenshot"
          );

          t = setTimeout(() => {
            setDemoStep("complete");
            setIsPlayingDemo(false);
          }, 3000);
        }, 3000);
      }, 3000);
    } else {
      setDemoStep("idle");
    }
    return () => clearTimeout(t);
  }, [isPlayingDemo]);

  // Handle manual mock screenshot trigger
  const handleSimulateScreenshot = () => {
    const attackers = ["cozy_bites", "minimalist_cook", "matcha_ritual", "waffles_emperor"];
    const chosenAttacker = attackers[Math.floor(Math.random() * attackers.length)];
    
    const newNotif: NotificationItem = {
      id: `m_ss_${Date.now()}`,
      type: "screenshot",
      user: {
        name: chosenAttacker.replace("_", " ").toUpperCase(),
        username: chosenAttacker,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
      },
      createdAt: "Just now",
      isRead: false
    };

    onAddNotification(newNotif);
    onTriggerToast(
      "📸 Screenshot Taken!",
      `@${chosenAttacker} screenshotted your secure story page. Protection notified.`,
      "screenshot"
    );
  };

  // Handle manual mock profile search trigger
  const handleSimulateSearch = () => {
    const searchers = ["matcha_ritual", "minimalist_cook", "anonymous_watcher"];
    const chosenSearcher = searchers[Math.floor(Math.random() * searchers.length)];

    const newNotif: NotificationItem = {
      id: `m_se_${Date.now()}`,
      type: "search",
      user: {
        name: chosenSearcher.replace("_", " ").toUpperCase(),
        username: chosenSearcher,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
      },
      createdAt: "Just now",
      isRead: false
    };

    onAddNotification(newNotif);
    onTriggerToast(
      "🔍 Profile Lookup Alert",
      `@${chosenSearcher} searched your encrypted profile records directly.`,
      "search"
    );
  };

  // Renew E2EE Keys
  const handleRenewKeys = () => {
    const hex = "0123456789ABCDEF";
    let newKey = "0x";
    for (let i = 0; i < 4; i++) {
      newKey += hex[Math.floor(Math.random() * 16)];
    }
    newKey += "...";
    for (let i = 0; i < 4; i++) {
      newKey += hex[Math.floor(Math.random() * 16)];
    }
    setActiveHandshakeKey(newKey);
    setKeysExchanged(true);

    const newNotif: NotificationItem = {
      id: `m_key_${Date.now()}`,
      type: "security_alert",
      user: {
        name: "Security Engine",
        username: "system_guard",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
      },
      createdAt: "Just now",
      isRead: false
    };

    onAddNotification(newNotif);
    onTriggerToast(
      "🔑 Trust Keys Renewed!",
      `New cryptographic envelope negotiated with server index. Identifier: ${newKey}`,
      "e2ee"
    );
  };

  if (dismissed) return null;

  return (
    <div 
      id="security-sandbox-dock"
      className="bg-gradient-to-br from-indigo-900/10 via-teal-900/10 to-slate-900/15 dark:from-zinc-950 dark:via-emerald-950/20 dark:to-zinc-950 border-2 border-emerald-500/30 dark:border-emerald-500/20 p-5 rounded-2xl shadow-md text-left transition-all max-w-[470px] mx-auto space-y-4"
    >
      {/* ⚠️ DEVELOPER HIGHLIGHT BANNER */}
      <div className="flex items-center justify-between border-b border-indigo-500/20 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-1.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 px-2.5 py-1 rounded-md text-[9px] font-black tracking-widest uppercase">
          <AlertCircle className="w-3.5 h-3.5 text-rose-500 stroke-[3px]" />
          <span>Clone Security Highlight</span>
        </div>
        <button 
          onClick={() => setDismissed(true)}
          className="text-[10px] text-gray-400 hover:text-black dark:hover:text-white"
          title="Dismiss block"
        >
          ✕ Dismiss Demo
        </button>
      </div>

      <div className="space-y-1">
        <h4 className="text-sm font-black tracking-tight text-slate-900 dark:text-zinc-100 flex items-center gap-1.5 font-sans">
          <ShieldCheck className="w-5 h-5 text-emerald-500 animate-pulse fill-emerald-500/20" />
          <span>Guard-Core Security Sandbox</span>
        </h4>
        <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-relaxed">
          This system is a fully functional security simulation demonstrator built specifically for this <strong>Instagram Clone</strong>. Standard browser window screenshot hooks, lookup tracking, and 256-bit E2EE protocols are active.
        </p>
      </div>

      {/* INTERACTIVE VIDEO EMULATOR DISPLAY */}
      <div className="bg-black rounded-xl border border-zinc-850 p-4 relative overflow-hidden transition-all shadow-inner">
        {/* Glowing Matrix background lines */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />

        <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-3">
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono">
            <FileVideo className="w-4 h-4 text-emerald-400" />
            <span>Interactive Demo Video Screen</span>
          </div>
          <span className="text-[8px] font-bold text-rose-400 tracking-wider uppercase bg-rose-500/10 px-1.5 py-0.5 rounded-sm">
            Live Simulator Video
          </span>
        </div>

        {/* Video Frame Canvas Screen */}
        <div className="aspect-[16/9] bg-zinc-950 rounded-lg flex items-center justify-center relative overflow-hidden border border-zinc-900/60 font-mono">
          
          {demoStep === "idle" && (
            <div className="text-center p-3 space-y-2">
              <Lock className="w-8 h-8 mx-auto text-emerald-400/80 animate-bounce" />
              <p className="text-[10px] text-zinc-400">Security Tutorial Demonstration</p>
              <button 
                onClick={() => setIsPlayingDemo(true)}
                className="mx-auto flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-black px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest cursor-pointer transition-colors"
              >
                <Play className="w-2.5 h-2.5 fill-black" />
                <span>Play Secure Demo</span>
              </button>
            </div>
          )}

          {demoStep === "handshake" && (
            <div className="text-left w-full p-4 space-y-2 animate-pulse">
              <div className="flex items-center justify-between">
                <span className="text-[9px] text-emerald-400 font-bold uppercase">Exchange handshake envelopes...</span>
                <RefreshCw className="w-3 h-3 text-emerald-400 animate-spin" />
              </div>
              <div className="text-[8px] text-zinc-500 space-y-0.5 font-mono">
                <p>&gt; openssl dhparam -out dh_params.pem 2048</p>
                <p>&gt; client_pair = DiffieHellmanKeypair()</p>
                <p>&gt; public_handshake: {activeHandshakeKey}</p>
                <p className="text-emerald-500/90">&gt; E2EE connection lock established successfully ✅</p>
              </div>
              <div className="h-1 bg-emerald-500/20 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 animate-[pulse_1.5s_infinite]" style={{ width: "60%" }} />
              </div>
            </div>
          )}

          {demoStep === "breach_attempt" && (
            <div className="text-center w-full p-4 space-y-2 flex flex-col items-center justify-center bg-rose-950/20">
              <Camera className="w-10 h-10 text-rose-500 animate-[ping_1.5s_infinite]" />
              <p className="text-[9.5px] text-rose-400 font-bold uppercase tracking-wider">
                SCREENSHOT BREACH DETECTED
              </p>
              <p className="text-[8.5px] text-zinc-400 max-w-xs leading-normal">
                Virtual malicious peer @cozy_bites tried a screen buffer capture on your message thread. Envelopes scrambled!
              </p>
              <div className="text-[8px] font-mono text-zinc-650">Ref: ERR_CAPT_SCREEN_BLOCKED_403</div>
            </div>
          )}

          {demoStep === "secure_alert_dispatched" && (
            <div className="text-left w-full p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-indigo-400">
                <MonitorCheck className="w-4 h-4 animate-pulse" />
                <span className="font-extrabold uppercase text-[9px] tracking-wider">Alert dispatched to Inbox</span>
              </div>
              <p className="text-[8.5px] text-zinc-300 leading-normal">
                Clone notification server synced the security payload. System successfully logged alert in client directory storage.
              </p>
              <div className="p-1.5 rounded bg-zinc-900 border border-zinc-800 text-[8px] text-green-400">
                &gt; Payload: screenshot_blocked_notification dispatched
              </div>
            </div>
          )}

          {demoStep === "complete" && (
            <div className="text-center p-4 space-y-2">
              <Check className="w-8 h-8 text-emerald-500 mx-auto rounded-full bg-emerald-500/20 p-1" />
              <p className="text-[10px] font-mono text-emerald-400 font-bold">Simulated Security Run Complete</p>
              <button 
                onClick={() => setIsPlayingDemo(true)}
                className="text-[9px] text-zinc-400 underline hover:text-white"
              >
                Replay demonstration video
              </button>
            </div>
          )}

        </div>

        {/* Video Control Bar Info display */}
        <div className="flex items-center justify-between mt-2.5">
          <span className="text-[9.5px] text-zinc-550 truncate max-w-[280px]">
            {demoStep === "idle" && "Demonstrates how client intercepts screen snaps."}
            {demoStep === "handshake" && "Exchanging ephemeral DH keys..."}
            {demoStep === "breach_attempt" && "Securing against video capture attempt..."}
            {demoStep === "secure_alert_dispatched" && "Pushing notification to reader..."}
            {demoStep === "complete" && "Completed visual security representation!"}
          </span>
          <button
            onClick={() => setIsPlayingDemo(!isPlayingDemo)}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[9px] font-bold uppercase tracking-wider"
          >
            {isPlayingDemo ? (
              <>
                <Pause className="w-2.5 h-2.5 fill-current" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>Demo Video</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* QUICK SECURITY ACTION LAB (Simulate screenshot/search) */}
      <div className="bg-white/55 dark:bg-zinc-900/40 p-3 rounded-xl border border-gray-150 dark:border-zinc-850/80 space-y-2.5">
        <span className="text-[9.5px] font-black uppercase text-slate-500 dark:text-zinc-500 tracking-wider">
          Security Sandbox Action Console
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Snap */}
          <button
            onClick={handleSimulateScreenshot}
            className="flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 dark:bg-orange-600/20 dark:border dark:border-orange-500/20 text-white dark:text-orange-400 py-2 px-2.5 rounded-lg text-[9.5px] font-bold tracking-tight cursor-pointer"
            title="Simulate someone screenshotted your content"
          >
            <Camera className="w-3.5 h-3.5 shrink-0" />
            <span>Mock Screenshot</span>
          </button>

          {/* Search */}
          <button
            onClick={handleSimulateSearch}
            className="flex items-center justify-center gap-1 bg-indigo-500 hover:bg-indigo-600 dark:bg-indigo-600/20 dark:border dark:border-indigo-500/20 text-white dark:text-indigo-400 py-2 px-2.5 rounded-lg text-[9.5px] font-bold tracking-tight cursor-pointer"
            title="Simulate someone searched for your profile"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span>Mock Search</span>
          </button>

          {/* Handshake */}
          <button
            onClick={handleRenewKeys}
            className="flex items-center justify-center gap-1 bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-605/20 dark:border dark:border-emerald-500/20 text-white dark:text-emerald-400 py-2 px-2.5 rounded-lg text-[9.5px] font-bold tracking-tight cursor-pointer"
            title="Perform fresh cryptographic trust verification"
          >
            <RefreshCw className="w-3.5 h-3.5 shrink-0" />
            <span>Rotate Keys</span>
          </button>
        </div>

        <div className="flex justify-between items-center text-[9px] text-gray-400 dark:text-zinc-500 font-mono">
          <span className="flex items-center gap-1">
            <LockKeyhole className="w-3 h-3 text-emerald-500" />
            <span>Key: {activeHandshakeKey}</span>
          </span>
          <span>Status: Protected</span>
        </div>
      </div>
    </div>
  );
}
