"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 md:p-12 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 max-w-6xl w-full min-h-[720px] rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/5 z-10">
        {/* Left Side: Visual/Branding */}
        <div className="hidden lg:flex flex-col justify-between p-16 relative bg-surface-container-lowest overflow-hidden">
          <div className="relative z-10">
            <h1 className="font-headline text-4xl font-black tracking-tighter text-primary mb-2">Eventra</h1>
            <p className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary">The Celestial Architect</p>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="space-y-4">
              <h2 className="font-headline text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
                Design the <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary">Extraordinary.</span>
              </h2>
              <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
                Join the galactic network for high-end events, venues, and experiences across India’s most iconic cities.
              </p>
            </div>

            <div className="flex items-center gap-6 pt-8">
              <div className="flex -space-x-4 font-bold text-xs">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-surface-container bg-surface-variant flex items-center justify-center text-primary-container">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
                Trusted by 5k+ Indian Planners
              </p>
            </div>
          </div>

          {/* Abstract Parallax Image Decoration */}
          <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
          </div>
        </div>

        {/* Right Side: Auth Forms */}
        <div className="flex flex-col justify-center p-8 md:p-16 bg-surface-container relative">
          {/* Form Switcher */}
          <div className="absolute top-12 right-8 md:right-16 flex items-center gap-2">
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Access Node:</span>
            <div className="flex bg-surface-container-low p-1 rounded-full border border-outline-variant/20 font-bold">
              <button className="px-4 py-1.5 rounded-full text-[11px] font-label uppercase tracking-widest bg-primary text-on-primary shadow-[0_0_15px_rgba(218,185,255,0.3)]">Login</button>
              <Link href="/signup" className="px-4 py-1.5 rounded-full text-[11px] font-label uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Sign Up</Link>
            </div>
          </div>

          <div className="w-full max-w-sm mx-auto">
            <div className="mb-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-surface-container-high border border-outline-variant/30 mb-6 group">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform duration-300">lock_open</span>
              </div>
              <h3 className="font-headline text-3xl font-bold text-on-surface mb-2">Welcome Back</h3>
              <p className="text-on-surface-variant">Secure access to your celestial dashboard.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg">
                  {error}
                </div>
              )}
              
              <div className="space-y-1 group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant group-focus-within:text-secondary transition-colors" htmlFor="email">Neural Identifier</label>
                <div className="relative">
                  <input 
                    className="w-full bg-transparent border-0 border-b border-outline/30 py-3 text-on-surface focus:ring-0 focus:border-secondary transition-all placeholder:text-outline-variant/40 outline-none" 
                    id="email" 
                    placeholder="email@eventra.in" 
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-secondary group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_#46f5e0]"></div>
                </div>
              </div>

              <div className="space-y-1 group">
                <div className="flex justify-between items-center">
                  <label className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant group-focus-within:text-secondary transition-colors" htmlFor="password">Access Protocol</label>
                  <button type="button" className="font-label text-[10px] uppercase tracking-widest text-primary hover:text-secondary transition-colors">Reset Key</button>
                </div>
                <div className="relative">
                  <input 
                    className="w-full bg-transparent border-0 border-b border-outline/30 py-3 text-on-surface focus:ring-0 focus:border-secondary transition-all placeholder:text-outline-variant/40 outline-none" 
                    id="password" 
                    placeholder="••••••••••••" 
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-secondary group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_#46f5e0]"></div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full relative overflow-hidden group py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-on-primary font-label text-[11px] uppercase tracking-[0.3em] font-bold shadow-[0_8px_32px_rgba(218,185,255,0.2)] hover:shadow-[0_8px_40px_rgba(70,245,224,0.3)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Initialize Session"}
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </form>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-outline-variant/10"></div></div>
              <div className="relative flex justify-center"><span className="bg-surface-container px-4 font-label text-[10px] uppercase tracking-widest text-outline">Alternative Uplinks</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-3 py-3 rounded-xl border border-outline-variant/20 bg-surface-container-high hover:bg-surface-bright transition-all group">
                <span className="font-label text-[10px] uppercase tracking-widest">Google Account</span>
              </button>
              <button className="flex items-center justify-center gap-3 py-3 rounded-xl border border-outline-variant/20 bg-surface-container-high hover:bg-surface-bright transition-all group">
                <span className="material-symbols-outlined text-[18px] text-on-surface group-hover:text-primary transition-colors">terminal</span>
                <span className="font-label text-[10px] uppercase tracking-widest">Digital ID</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
