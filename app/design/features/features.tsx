import React from "react";
import Link from "next/link";
import { Sparkles, Database, Server, Compass as LinkIcon } from "lucide-react";

export default function FeaturesScreen() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-indigo-500/10 text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider border border-indigo-500/20">
          <Sparkles className="h-4 w-4 text-[#FFFFFF]" /> Temporary Demo Mode
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Bengal Admin Features & Firebase Setup
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto text-base">
          Temporary demo layout. Core features, Firebase Web/Admin SDK integration, user control, and storage management will be organized and updated shortly.
        </p>
      </div>

      {/* Temporary Demo Content Card */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-[#FFFFFF]">
            <Sparkles className="h-5 w-5 text-[#FFFFFF]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Upcoming Architecture & Features</h3>
            <p className="text-xs text-zinc-400">Under active development & organization</p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
          All old demo cards have been cleared. This temporary placeholder is ready for structured updates regarding Firebase Admin SDK, Web SDK, User Data Control, and Storage Management.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-6 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Database className="h-4 w-4 text-[#FFFFFF]" /> Firebase Web SDK
            </div>
            <p className="text-xs sm:text-sm text-zinc-400">Client-side auth, Firestore sync, and storage uploads.</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Server className="h-4 w-4 text-[#FFFFFF]" /> Firebase Admin SDK
            </div>
            <p className="text-xs sm:text-sm text-zinc-400">Server-side security, token verification, and user management.</p>
          </div>
        </div>
      </div>

      {/* Quick Navigation & App Links Section */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-[#FFFFFF]">
            <LinkIcon className="h-5 w-5 text-[#FFFFFF]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">App Navigation & Quick Links</h3>
            <p className="text-xs text-zinc-400">Direct access to all application routes and modules</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
          <Link href="/features" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Features</span>
            <span className="text-xs text-zinc-400 font-mono">/features</span>
          </Link>
          <Link href="/docs" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Documentation</span>
            <span className="text-xs text-zinc-400 font-mono">/docs</span>
          </Link>
          <Link href="/dashboard" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Dashboard</span>
            <span className="text-xs text-zinc-400 font-mono">/dashboard</span>
          </Link>
          <Link href="/profile" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Profile</span>
            <span className="text-xs text-zinc-400 font-mono">/profile</span>
          </Link>
          <Link href="/projects" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Projects List</span>
            <span className="text-xs text-zinc-400 font-mono">/projects</span>
          </Link>
          <Link href="/projects/create_project" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Create Project</span>
            <span className="text-xs text-zinc-400 font-mono">/projects/create_project</span>
          </Link>
        </div>
      </div>

      {/* Project-Specific Links Section */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-[#FFFFFF]">
            <Database className="h-5 w-5 text-[#FFFFFF]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Project Links (`imgstorage-c1224`)</h3>
            <p className="text-xs text-zinc-400">Direct access to project modules, controllers, and settings</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
          <Link href="/projects/imgstorage-c1224/overview" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Project Overview</span>
            <span className="text-xs text-zinc-400 font-mono">/overview</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/add-controller" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Add Controller</span>
            <span className="text-xs text-zinc-400 font-mono">/add-controller</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/banners" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Banners</span>
            <span className="text-xs text-zinc-400 font-mono">/banners</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/orders" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Orders</span>
            <span className="text-xs text-zinc-400 font-mono">/orders</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/products" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Products</span>
            <span className="text-xs text-zinc-400 font-mono">/products</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/users" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Users</span>
            <span className="text-xs text-zinc-400 font-mono">/users</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/custom_links" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Custom Links</span>
            <span className="text-xs text-zinc-400 font-mono">/custom_links</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/web-sdk" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Web SDK Settings</span>
            <span className="text-xs text-zinc-400 font-mono">/settings/web-sdk</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/web-sdk/edit-sdk" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Edit SDK</span>
            <span className="text-xs text-zinc-400 font-mono">/edit-sdk</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/web-sdk/security-rules" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Security Rules</span>
            <span className="text-xs text-zinc-400 font-mono">/security-rules</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/web-sdk/master-security-rules" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Master Security Rules</span>
            <span className="text-xs text-zinc-400 font-mono">/master-security-rules</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/web-sdk/project-info" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Project Info</span>
            <span className="text-xs text-zinc-400 font-mono">/project-info</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/verify-sdk" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Verify SDK</span>
            <span className="text-xs text-zinc-400 font-mono">/verify-sdk</span>
          </Link>
          <Link href="/projects/imgstorage-c1224/settings/danger-zone" className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-indigo-500/50 transition-colors block group">
            <span className="text-sm font-semibold text-white group-hover:text-indigo-400 block">Danger Zone</span>
            <span className="text-xs text-zinc-400 font-mono">/danger-zone</span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pt-8 border-t border-zinc-900 text-xs text-zinc-500">
        Bengal Admin App • Temporary Demo State
      </div>
    </div>
  );
}
