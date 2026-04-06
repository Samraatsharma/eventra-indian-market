"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function SignupPage() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "vendor">("user");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: userName });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: userName,
        email: user.email,
        role: role,
        createdAt: new Date().toISOString(),
      });

      router.push(role === "vendor" ? "/dashboard" : "/explore");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 md:p-12 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 max-w-6xl w-full min-h-[780px] rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/5 z-10">
        {/* Left Side: Visual/Branding */}
        <div className="hidden lg:flex flex-col justify-between p-16 relative bg-surface-container-lowest overflow-hidden">
          <div className="relative z-10">
             <Link href="/" className="font-headline text-4xl font-black tracking-tighter text-primary mb-2">Eventra</Link>
             <p className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary">The Celestial Architect</p>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="space-y-4">
              <h2 className="font-headline text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
                Architect the <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary">Unforgettable.</span>
              </h2>
              <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
                Whether creating memories or building business, your journey into the extraordinary starts here.
              </p>
            </div>

            <div className="flex items-center gap-4 py-6 px-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
               <span className="material-symbols-outlined text-secondary text-3xl">verified_user</span>
               <div className="text-xs font-label uppercase tracking-widest leading-relaxed">
                  <span className="text-on-surface block mb-1">Encrypted Identity Node</span>
                  <span className="text-on-surface-variant">Your data is secured with galactic-grade encryption.</span>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="flex flex-col justify-center p-8 md:p-16 bg-surface-container relative">
          <div className="absolute top-12 right-8 md:right-16 flex items-center gap-2">
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Existing Node?</span>
            <div className="flex bg-surface-container-low p-1 rounded-full border border-outline-variant/20 font-bold">
              <Link href="/login" className="px-4 py-1.5 rounded-full text-[11px] font-label uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Login</Link>
              <button className="px-4 py-1.5 rounded-full text-[11px] font-label uppercase tracking-widest bg-primary text-on-primary shadow-[0_0_15px_rgba(218,185,255,0.3)]">Sign Up</button>
            </div>
          </div>

          <div className="w-full max-w-sm mx-auto">
            <div className="mb-10">
              <h3 className="font-headline text-3xl font-bold text-on-surface mb-2">Create Identity</h3>
              <p className="text-on-surface-variant">Initialize your presence in the Eventra network.</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-lg">{error}</div>
              )}

              <div className="flex gap-4 p-1 bg-surface-container-low rounded-xl border border-outline-variant/20">
                <button 
                  type="button"
                  onClick={() => setRole("user")}
                  className={`flex-1 py-3 rounded-lg font-label text-[10px] uppercase tracking-widest transition-all ${role === "user" ? "bg-surface-variant text-primary shadow-[0_4px_12px_rgba(0,0,0,0.2)]" : "text-on-surface-variant hover:text-on-surface"}`}
                >
                  Citizen
                </button>
                <button 
                  type="button"
                  onClick={() => setRole("vendor")}
                  className={`flex-1 py-3 rounded-lg font-label text-[10px] uppercase tracking-widest transition-all ${role === "vendor" ? "bg-surface-variant text-secondary shadow-[0_4px_12px_rgba(0,0,0,0.2)]" : "text-on-surface-variant hover:text-on-surface"}`}
                >
                  Architect
                </button>
              </div>

              <div className="space-y-1 group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant group-focus-within:text-primary transition-colors">Full Name</label>
                <div className="relative">
                  <input 
                    className="w-full bg-transparent border-0 border-b border-outline/30 py-3 text-on-surface focus:ring-0 focus:border-primary transition-all placeholder:text-outline-variant/40 outline-none" 
                    placeholder="Enter your name" 
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-primary group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_rgba(218,185,255,0.4)]"></div>
                </div>
              </div>

              <div className="space-y-1 group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant group-focus-within:text-secondary transition-colors">Neural Identifier</label>
                <div className="relative">
                  <input 
                    className="w-full bg-transparent border-0 border-b border-outline/30 py-3 text-on-surface focus:ring-0 focus:border-secondary transition-all placeholder:text-outline-variant/40 outline-none" 
                    type="email"
                    placeholder="email@eventra.in" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-secondary group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_#46f5e0]"></div>
                </div>
              </div>

              <div className="space-y-1 group">
                <label className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant group-focus-within:text-tertiary transition-colors">Access Protocol</label>
                <div className="relative">
                  <input 
                    className="w-full bg-transparent border-0 border-b border-outline/30 py-3 text-on-surface focus:ring-0 focus:border-tertiary transition-all placeholder:text-outline-variant/40 outline-none" 
                    type="password"
                    placeholder="••••••••••••" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-tertiary group-focus-within:w-full transition-all duration-500 shadow-[0_0_10px_#bac3ff]"></div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full relative overflow-hidden group py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-on-primary font-label text-[11px] uppercase tracking-[0.3em] font-bold shadow-[0_8px_32px_rgba(218,185,255,0.2)] hover:shadow-[0_8px_40px_rgba(70,245,224,0.3)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Initialize Identity"}
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
