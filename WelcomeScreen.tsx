import React, { useState } from "react";
import { User, ShieldAlert, Sparkles, CheckCircle } from "lucide-react";

interface WelcomeScreenProps {
  onLoginSuccess: (customUser: { name: string; username: string; avatar: string; bio: string; website?: string }) => void;
}

export default function WelcomeScreen({ onLoginSuccess }: WelcomeScreenProps) {
  const [name, setName] = useState("Sarah Jenkins");
  const [username, setUsername] = useState("sarah_travels");
  const [avatar, setAvatar] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=350&auto=format&fit=crop&q=80");
  const [bio, setBio] = useState("Photographer & Adventure Seeker ✈️✨ Exploring the world one shutter speed at a time.");
  const [website, setWebsite] = useState("sarahjenkins.photography");

  const [email, setEmail] = useState("sarah@example.com");
  const [password, setPassword] = useState("password123");

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const avatarsList = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", // Female blonde
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80", // Female brunette
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80", // Male smiling
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80", // Male trendy
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"  // Female brunette glasses
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all email and password fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }
    if (mode === "signup" && !username.trim()) {
      setError("Please pick a valid unique username.");
      return;
    }

    setIsSuccess(true);
    setTimeout(() => {
      onLoginSuccess({
        name,
        username: username.toLowerCase().replace(/\s+/g, "_"),
        avatar,
        bio,
        website
      });
    }, 1200);
  };

  return (
    <div id="welcome-container" className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl p-8 shadow-sm text-[#262626]">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold italic tracking-tight font-sans mb-1 select-none text-black">
            Instagram
          </h1>
          <p className="text-xs text-gray-450 uppercase font-medium tracking-widest mt-2">
            {mode === "login" ? "Welcome back" : "Create new account"}
          </p>
        </div>

        {isSuccess ? (
          <div className="text-center py-8 space-y-3 animate-fade-in">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h3 className="font-bold text-lg">Authenticating...</h3>
            <p className="text-xs text-gray-500">Preparing your personalized feed dashboard.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Quick credentials instructions */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-[11px] text-gray-500 leading-relaxed">
              <strong>💡 Live Mock Demo Authentication:</strong> You can enter any mock email and password to instantly access the fully-functional simulator dashboard.
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="me@example.com"
                className="w-full text-sm px-3.5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-sm px-3.5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black bg-white"
              />
            </div>

            {/* Extra profile fields in Sign-Up mode */}
            {mode === "signup" && (
              <div className="space-y-4 pt-2 border-t border-dashed border-gray-100 mt-2 animate-fade-in">
                
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Clara Oswald"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-black bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="E.g. clara_travels"
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-black bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Short Bio
                  </label>
                  <input
                    type="text"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us what you make/do..."
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-black bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Choose Profile picture
                  </label>
                  <div className="flex gap-2.5 justify-between">
                    {avatarsList.map((avUrl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setAvatar(avUrl)}
                        className={`p-[2px] rounded-full border-2 ${
                          avatar === avUrl ? "border-rose-500 scale-110" : "border-transparent"
                        } transition-transform`}
                      >
                        <img
                          src={avUrl}
                          alt="Avatar Option"
                          className="w-10 h-10 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-rose-500 text-xs bg-rose-50 p-3 rounded-lg border border-rose-100">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#1e1e1e] hover:bg-black text-white text-sm font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer active:scale-95"
            >
              {mode === "login" ? "Log In" : "Sign Up"}
            </button>

            <div className="text-center pt-3 text-xs">
              {mode === "login" ? (
                <p className="text-gray-500">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="font-bold text-blue-500 hover:underline cursor-pointer"
                  >
                    Sign up
                  </button>
                </p>
              ) : (
                <p className="text-gray-500">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="font-bold text-blue-500 hover:underline cursor-pointer"
                  >
                    Log on
                  </button>
                </p>
              )}
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
