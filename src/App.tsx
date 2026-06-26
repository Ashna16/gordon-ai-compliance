import Navbar from './components/Navbar';
import StatusBar from './components/StatusBar';
import StatCards from './components/StatCards';
import AlertFeed from './components/AlertFeed';
import InspectionRadar from './components/InspectionRadar';
import VoiceBar from './components/VoiceBar';
import SnapliiPanel from './components/SnapliiPanel';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-40">
      {/* Navigation */}
      <Navbar />

      {/* Status Bar */}
      <StatusBar />

      {/* Stat Cards */}
      <StatCards />

      {/* Main Grid */}
      <div className="px-6 mt-5 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5">
        {/* Left column — Alert Feed */}
        <div>
          <AlertFeed />
        </div>

        {/* Right column — Inspection Radar + Snaplii */}
        <div className="flex flex-col gap-4">
          <InspectionRadar />
          <SnapliiPanel />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 px-6 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1A1A1A]">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-700 uppercase tracking-wider">Powered by</span>
            <span className="text-[10px] font-bold text-[#C9A84C]/60">AgentBox</span>
            <span className="text-[10px] text-gray-700">×</span>
            <span className="text-[10px] font-bold text-[#C9A84C]/60">GMI Cloud</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-gray-700">Hell's Kitchen SF · 123 Polk St, San Francisco</span>
            <span className="text-[10px] text-gray-700">·</span>
            <span className="text-[10px] text-gray-700">GORDÓN v2.4.1</span>
          </div>
        </div>
      </footer>

      {/* Voice Bar — fixed at bottom */}
      <VoiceBar />
    </div>
  );
}
