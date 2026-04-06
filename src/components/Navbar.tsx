"use client";

import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl rounded-full border border-white/10 bg-zinc-900/70 backdrop-blur-xl flex justify-between items-center px-8 py-3 z-50 shadow-[0_8px_32px_rgba(0,0,0,0.5)] font-manrope tracking-tight">
      <Link href="/" className="text-2xl font-black tracking-tighter text-[#DAB9FF] drop-shadow-[0_0_8px_rgba(218,185,255,0.4)]">
        Eventra
      </Link>
      
      <div className="hidden md:flex items-center space-x-8">
        <Link href="/explore" className="text-zinc-400 hover:text-zinc-100 transition-colors font-manrope tracking-tight text-sm">Discover</Link>
        <Link href="/services" className="text-zinc-400 hover:text-zinc-100 transition-colors font-manrope tracking-tight text-sm">Services</Link>
        <Link href="/venues" className="text-zinc-400 hover:text-zinc-100 transition-colors font-manrope tracking-tight text-sm">Venues</Link>
        <Link href="/planners" className="text-zinc-400 hover:text-zinc-100 transition-colors font-manrope tracking-tight text-sm">Planners</Link>
      </div>

      <div className="flex items-center gap-4">
        {!user ? (
          <Link href="/login" className="bg-gradient-to-r from-primary to-secondary text-on-primary-container px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-[0_0_15px_rgba(218,185,255,0.2)]">
            Get Started
          </Link>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-[#BB86FC] font-bold hover:scale-105 transition-transform duration-300 font-manrope tracking-tight text-sm">Dashboard</Link>
            <div className="w-10 h-10 rounded-full border border-outline-variant/30 overflow-hidden relative">
              <Image 
                alt="User profile" 
                fill
                className="object-cover" 
                src={user.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuBC1ZcO38HWTN_3TGZ2b0EfxxL3arJ1oa83DxE3VkYHOQTQRXWnTeN4LZnenp_ENdW3QbaernSzumRx3MbMlfmY4fShms3szfmeiafK2vM-89Y4jOWgfXclGMr9g09Oai2Z5VPOJlEHJcqADZTt5PJZMfskpFHzzmVU03X1Y1DdPlIs5EpP3qbU-kbQ9FllwOtPC6ZPUpvxTkxrXyk8-uWfAFYJbliC_sC5vsbRQVMpnITlqWwVHo3kw_OJ08y1OZXAOusJOefVWEI"} 
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
