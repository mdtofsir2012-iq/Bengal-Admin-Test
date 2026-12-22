"use client";

import React, { useState, useEffect, Suspense } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import { Menu } from "lucide-react";
import { LoadingProvider, useLoading } from "@/components/dashboard/LoadingContext";

function MobileTopBar({ setMobileOpen }: { setMobileOpen: (open: boolean) => void }) {
  const { isLoading } = useLoading();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isLoading) {
    return (
      <div className="md:hidden flex items-center justify-between px-6 py-4 bg-black border-b border-zinc-800 sticky top-0 z-30 rounded-b-2xl shadow-lg">
        <div className="flex items-center gap-3 animate-pulse">
          <div className="w-6 h-6 rounded bg-zinc-800"></div>
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-zinc-800"></div>
            <div className="w-28 h-5 bg-zinc-800 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="md:hidden flex items-center justify-between px-6 py-4 bg-black border-b border-zinc-800 sticky top-0 z-30 rounded-b-2xl shadow-lg">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-1 -ml-1 text-[#E0E0E0] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2.5">
          <img
            src="/favicon.webp"
            alt="Bengal Admin Logo"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="w-7 h-7 object-contain select-none"
          />
          <span className="text-base font-bold text-white tracking-tight">Bengal Admin</span>
        </div>
      </div>
    </div>
  );
}

export default function AuthDoneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <LoadingProvider>
      <div className="flex flex-col md:flex-row -mx-6 sm:-mx-10 lg:-mx-16 -my-12 min-h-[calc(100vh-4rem)] items-stretch">
        {/* Mobile Top Bar: Sidebar menu button on the left */}
        <Suspense fallback={null}>
          <MobileTopBar setMobileOpen={setMobileOpen} />
        </Suspense>

        {/* Sidebar with smooth slide & fade animation */}
        <Suspense fallback={null}>
          <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
        </Suspense>

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-10 lg:p-16 overflow-y-auto max-w-full min-w-0">
          {children}
        </main>
      </div>
    </LoadingProvider>
  );
}
