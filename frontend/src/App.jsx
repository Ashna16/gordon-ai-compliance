import { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { ChefHat, LayoutDashboard, Package, Users, ClipboardList, ShieldCheck, Gift, Bell, Settings, User } from 'lucide-react';
import Dashboard from './pages/Dashboard.jsx';
import Inventory from './pages/Inventory.jsx';
import Employees from './pages/Employees.jsx';
import Orders from './pages/Orders.jsx';
import Compliance from './pages/Compliance.jsx';
import Rewards from './pages/Rewards.jsx';
import VoiceBar from './components/VoiceBar.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', Icon: LayoutDashboard, exact: true },
  { to: '/inventory', label: 'Inventory', Icon: Package },
  { to: '/employees', label: 'Employees', Icon: Users },
  { to: '/orders', label: 'Orders', Icon: ClipboardList },
  { to: '/compliance', label: 'Compliance', Icon: ShieldCheck },
  { to: '/rewards', label: 'Rewards', Icon: Gift },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#1E1E1E] bg-[#080808]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-5 py-2.5">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/25 flex items-center justify-center">
            <ChefHat size={16} className="text-[#C9A84C]" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[17px] font-bold text-[#C9A84C] tracking-[0.18em]">GORDÓN</span>
              <span className="text-[10px] text-gray-600 italic">Yes, Chef.</span>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map(({ to, label, Icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-[#C9A84C]/12 text-[#C9A84C] border border-[#C9A84C]/20'
                    : 'text-gray-500 hover:text-gray-300 hover:bg-[#1A1A1A]'
                }`
              }
            >
              <Icon size={13} />
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-full bg-green-500/8 border border-green-500/15">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400 font-medium">LIVE</span>
          </div>
          <button className="relative p-1.5 rounded-lg hover:bg-[#1A1A1A] transition-colors">
            <Bell size={15} className="text-gray-500" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500" />
          </button>
          <div className="w-7 h-7 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/30 flex items-center justify-center">
            <User size={13} className="text-[#C9A84C]" />
          </div>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1A1A1A] py-4 px-6 mt-8">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <span className="text-[10px] text-gray-700">Powered by <span className="text-[#C9A84C]/60 font-semibold">AgentBox × GMI Cloud</span></span>
        <span className="text-gray-800">·</span>
        <span className="text-[10px] text-gray-700">Voice by <span className="text-[#C9A84C]/60 font-semibold">Voice Cursor</span></span>
        <span className="text-gray-800">·</span>
        <span className="text-[10px] text-gray-700">Payments by <span className="text-[#C9A84C]/60 font-semibold">Snaplii</span></span>
        <span className="text-gray-800">·</span>
        <span className="text-[10px] text-gray-700">Built at <span className="text-[#C9A84C]/60 font-semibold">AWS Loft SF</span></span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#080808] pb-32">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/rewards" element={<Rewards />} />
          </Routes>
        </main>
        <Footer />
        <VoiceBar />
      </div>
    </BrowserRouter>
  );
}
