"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 pt-20 pb-10 bg-[#0E0E10] font-body relative z-10 mt-12">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-[#DAB9FF] font-bold text-2xl mb-6">Eventra Galactic</div>
          <p className="text-zinc-500 text-sm leading-relaxed mb-8">Architecting the future of human connection across the digital and physical divide.</p>
        </div>
        
        <div className="flex flex-col gap-4">
          <div className="text-white text-xs font-headline uppercase tracking-widest mb-2">Platform</div>
          <Link className="font-inter uppercase tracking-widest text-[10px] text-zinc-500 hover:text-[#BB86FC] transition-colors duration-200" href="#">Privacy Policy</Link>
          <Link className="font-inter uppercase tracking-widest text-[10px] text-zinc-500 hover:text-[#BB86FC] transition-colors duration-200" href="#">Terms of Service</Link>
          <Link className="font-inter uppercase tracking-widest text-[10px] text-zinc-500 hover:text-[#BB86FC] transition-colors duration-200" href="#">Security</Link>
        </div>

        <div className="flex flex-col gap-4">
          <div className="text-white text-xs font-headline uppercase tracking-widest mb-2">Company</div>
          <Link className="font-inter uppercase tracking-widest text-[10px] text-zinc-500 hover:text-[#BB86FC] transition-colors duration-200" href="#">Press Kit</Link>
          <Link className="font-inter uppercase tracking-widest text-[10px] text-zinc-500 hover:text-[#BB86FC] transition-colors duration-200" href="#">Careers</Link>
          <Link className="font-inter uppercase tracking-widest text-[10px] text-zinc-500 hover:text-[#BB86FC] transition-colors duration-200" href="#">Contact</Link>
        </div>

        <div className="flex flex-col gap-4">
          <div className="text-white text-xs font-headline uppercase tracking-widest mb-2">Connect</div>
          <div className="flex gap-4 text-zinc-500">
            <span className="material-symbols-outlined hover:text-[#46F5E0] cursor-pointer">public</span>
            <span className="material-symbols-outlined hover:text-[#46F5E0] cursor-pointer">alternate_email</span>
            <span className="material-symbols-outlined hover:text-[#46F5E0] cursor-pointer">share</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-inter uppercase tracking-widest text-[10px] text-zinc-500">© 2024 Eventra Galactic. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <span className="text-[#46F5E0] font-inter uppercase tracking-widest text-[10px]">System Status: Operational</span>
        </div>
      </div>
    </footer>
  );
}
