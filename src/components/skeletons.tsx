"use client";

import { motion } from "framer-motion";

export function VendorCardSkeleton() {
  return (
    <div className="group relative bg-surface-container-low/40 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl h-[420px] animate-pulse">
      <div className="h-64 bg-white/5"></div>
      <div className="p-8 space-y-4">
        <div className="h-8 w-3/4 bg-white/5 rounded-lg"></div>
        <div className="h-4 w-1/4 bg-white/5 rounded-lg"></div>
        <div className="h-12 w-full bg-white/5 rounded-lg"></div>
        <div className="flex justify-between items-center pt-4">
          <div className="h-8 w-1/3 bg-white/5 rounded-lg"></div>
          <div className="h-10 w-10 bg-white/5 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="p-8 rounded-[2.5rem] bg-surface-container-low border border-outline-variant/20 relative overflow-hidden animate-pulse">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-3 w-20 bg-white/5 rounded"></div>
          <div className="h-3 w-10 bg-white/5 rounded"></div>
        </div>
        <div className="h-10 w-32 bg-white/5 rounded-lg"></div>
      </div>
    </div>
  );
}
