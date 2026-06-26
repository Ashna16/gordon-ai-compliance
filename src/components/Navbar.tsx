import { ChefHat, Bell, Settings, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#2A2A2A] bg-[#0A0A0A]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30">
            <ChefHat size={18} className="text-[#C9A84C]" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl font-bold text-[#C9A84C] tracking-widest">GORDÓN</span>
              <span className="text-[10px] text-gray-500 italic font-light">Yes, Chef.</span>
            </div>
            <p className="text-[10px] text-gray-600 tracking-wider uppercase">AI Compliance Agent</p>
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="hidden md:flex flex-col items-center">
          <span className="text-sm font-semibold text-white tracking-wide">Hell's Kitchen SF</span>
          <span className="text-[11px] text-gray-500">123 Polk Street · San Francisco, CA 94102</span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Live indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-[11px] text-green-400 font-medium">LIVE</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-[#1A1A1A] transition-colors">
            <Bell size={16} className="text-gray-400" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border border-[#0A0A0A]"></span>
          </button>

          <button className="p-2 rounded-lg hover:bg-[#1A1A1A] transition-colors">
            <Settings size={16} className="text-gray-400" />
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-[#2A2A2A]">
            <div className="w-8 h-8 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center">
              <User size={14} className="text-[#C9A84C]" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-white">Chef Marco</p>
              <p className="text-[10px] text-gray-500">Owner</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
