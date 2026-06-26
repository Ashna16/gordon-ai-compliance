import { Calendar, TrendingUp, AlertTriangle, Clock } from 'lucide-react';

function ComplianceGauge({ score }: { score: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = (score / 100) * circumference;
  const getColor = (s: number) => {
    if (s >= 85) return '#22c55e';
    if (s >= 70) return '#d97706';
    return '#dc2626';
  };

  return (
    <div className="relative flex items-center justify-center w-28 h-28">
      <svg className="ring-gauge" width="112" height="112" viewBox="0 0 112 112">
        {/* Track */}
        <circle
          cx="56" cy="56" r={radius}
          fill="none"
          stroke="#2A2A2A"
          strokeWidth="8"
        />
        {/* Progress */}
        <circle
          cx="56" cy="56" r={radius}
          fill="none"
          stroke={getColor(score)}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${strokeDash} ${circumference}`}
          strokeDashoffset="0"
          style={{ filter: `drop-shadow(0 0 6px ${getColor(score)}66)` }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-amber-400">{score}%</span>
        <span className="text-[9px] text-gray-500 uppercase tracking-wider">Score</span>
      </div>
    </div>
  );
}

export default function StatusBar() {
  return (
    <div className="bg-[#111111] border border-[#2A2A2A] rounded-xl p-4 mx-6 mt-4">
      <div className="flex flex-wrap items-center gap-6">
        {/* Gauge */}
        <div className="flex items-center gap-4">
          <ComplianceGauge score={74} />
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Compliance Score</p>
            <p className="text-lg font-bold text-amber-400">74 / 100</p>
            <p className="text-xs text-gray-500 mt-0.5">11 pts below target</p>
            <div className="flex items-center gap-1 mt-1.5">
              <TrendingUp size={11} className="text-green-400" />
              <span className="text-[11px] text-green-400">+3 pts this week</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-16 bg-[#2A2A2A]"></div>

        {/* Last Inspection */}
        <div className="flex flex-col gap-1">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Last Inspection</p>
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-[#C9A84C]" />
            <span className="text-sm font-semibold text-white">February 14, 2026</span>
          </div>
          <p className="text-[11px] text-gray-500">Score: 82/100 · SF Dept. of Health</p>
          <span className="text-[11px] text-amber-400 font-medium">132 days ago</span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-16 bg-[#2A2A2A]"></div>

        {/* Next Inspection */}
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Predicted Next Inspection</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600/20 border border-red-600/40 animate-pulse">
              <AlertTriangle size={12} className="text-red-400" />
              <span className="text-xs font-bold text-red-400 tracking-wide">HIGH RISK — Est. July 3rd</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-500">Based on 4.2-month SF avg. cycle</p>
          <div className="flex items-center gap-1">
            <Clock size={11} className="text-red-400" />
            <span className="text-[11px] text-red-400 font-medium">7 days remaining</span>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-px h-16 bg-[#2A2A2A] ml-auto"></div>

        {/* Quick Stats */}
        <div className="hidden lg:flex flex-col gap-1">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Facility Status</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              <span className="text-xs text-gray-300">Kitchen: Compliant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span className="text-xs text-gray-300">Cold Storage: At Risk</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
              <span className="text-xs text-gray-300">Bar License: Urgent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              <span className="text-xs text-gray-300">Staff: 7/8 Certified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
