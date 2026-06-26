import { useState } from 'react';
import {
  Radar, MapPin, AlertTriangle, CheckSquare,
  Calendar, TrendingUp, Clock, ChevronDown, ChevronUp
} from 'lucide-react';

const nearbyViolations = [
  {
    name: 'Nopa',
    distance: '3 blocks',
    violation: 'Improper food storage temps',
    severity: 'WARNING',
    date: 'Jun 24',
  },
  {
    name: 'RT Rotisserie',
    distance: '1 block',
    violation: 'Employee certification lapse',
    severity: 'WARNING',
    date: 'Jun 23',
  },
  {
    name: 'Rich Table',
    distance: '4 blocks',
    violation: 'Pest evidence in dry storage',
    severity: 'CRITICAL',
    date: 'Jun 22',
  },
];

const checklist = [
  { id: 1, text: 'Verify all walk-in cooler temperatures ≤ 41°F' },
  { id: 2, text: 'Confirm fryer oil change log is current' },
  { id: 3, text: 'Check that all staff certs are posted and current' },
  { id: 4, text: 'Inspect dry storage for pest entry points' },
  { id: 5, text: 'Ensure hand-washing stations are stocked and clear' },
  { id: 6, text: 'Verify date labels on all prepped food items' },
  { id: 7, text: 'Test dishwasher sanitizer concentration (≥ 50 ppm)' },
  { id: 8, text: 'Confirm fire suppression system last service date on file' },
];

export default function InspectionRadar() {
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggleCheck = (id: number) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radar size={16} className="text-[#C9A84C]" />
          <h2 className="text-base font-bold text-white">Inspection Radar</h2>
          <span className="w-2 h-2 rounded-full bg-red-500 animate-blink"></span>
        </div>
        <span className="text-[10px] text-gray-600 uppercase tracking-wider">SF Dept. of Health</span>
      </div>

      {/* Main status card */}
      <div className="card p-4 border-red-600/30">
        <div className="flex flex-col gap-3">
          {/* Overdue banner */}
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-red-600/10 border border-red-600/30">
            <AlertTriangle size={14} className="text-red-400 shrink-0 animate-pulse" />
            <div>
              <p className="text-xs font-bold text-red-400 tracking-wide">OVERDUE BY 18 DAYS</p>
              <p className="text-[11px] text-red-400/70">Expected window began June 8 · Inspectors may arrive unannounced</p>
            </div>
          </div>

          {/* Timeline stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider">Last Inspected</p>
              <div className="flex items-center gap-1.5">
                <Calendar size={12} className="text-[#C9A84C]" />
                <span className="text-xs font-semibold text-white">Feb 14, 2026</span>
              </div>
              <span className="text-[11px] text-gray-500">132 days ago</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider">SF Avg. Frequency</p>
              <div className="flex items-center gap-1.5">
                <TrendingUp size={12} className="text-[#C9A84C]" />
                <span className="text-xs font-semibold text-white">Every 4.2 months</span>
              </div>
              <span className="text-[11px] text-gray-500">Hayes Valley avg.</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider">Predicted Date</p>
              <div className="flex items-center gap-1.5">
                <Clock size={12} className="text-red-400" />
                <span className="text-xs font-semibold text-red-400">Est. July 3, 2026</span>
              </div>
              <span className="text-[11px] text-gray-500">7 days from today</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider">Risk Level</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-xs font-bold text-red-400">HIGH</span>
              </div>
              <span className="text-[11px] text-gray-500">3 open violations</span>
            </div>
          </div>

          {/* Readiness bar */}
          <div>
            <div className="flex justify-between mb-1.5">
              <span className="text-[11px] text-gray-500">Inspection Readiness</span>
              <span className="text-[11px] font-bold text-amber-400">74%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#2A2A2A] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-700"
                style={{ width: '74%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Nearby violations */}
      <div className="card p-4">
        <div className="flex items-center gap-1.5 mb-3">
          <MapPin size={13} className="text-[#C9A84C]" />
          <p className="text-xs font-bold text-white uppercase tracking-wider">Nearby Violations This Week</p>
        </div>
        <div className="flex flex-col gap-2">
          {nearbyViolations.map((v, i) => (
            <div key={i} className="flex items-start justify-between p-2.5 rounded-lg bg-[#111111] border border-[#2A2A2A] hover:border-[#C9A84C]/20 transition-colors">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-white">{v.name}</span>
                  <span className="text-[10px] text-gray-600">{v.distance}</span>
                </div>
                <p className="text-[11px] text-gray-500">{v.violation}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`text-[10px] font-bold ${v.severity === 'CRITICAL' ? 'text-red-400' : 'text-amber-400'}`}>
                  {v.severity}
                </span>
                <span className="text-[10px] text-gray-600">{v.date}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-600 mt-2">Source: SF Environmental Health portal · Updated daily</p>
      </div>

      {/* Pre-Inspection Checklist */}
      <div className="card overflow-hidden">
        <button
          onClick={() => setChecklistOpen(!checklistOpen)}
          className="w-full flex items-center justify-between p-4 hover:bg-[#1A1A1A] transition-colors"
        >
          <div className="flex items-center gap-2">
            <CheckSquare size={14} className="text-[#C9A84C]" />
            <span className="text-sm font-bold text-white">Pre-Inspection Checklist</span>
            <span className="text-[11px] text-gray-600">
              {checked.size}/{checklist.length} complete
            </span>
          </div>
          <div className="flex items-center gap-2">
            {checked.size > 0 && (
              <span className="text-[10px] text-[#C9A84C] font-medium">{Math.round((checked.size / checklist.length) * 100)}%</span>
            )}
            {checklistOpen ? (
              <ChevronUp size={14} className="text-gray-500" />
            ) : (
              <ChevronDown size={14} className="text-gray-500" />
            )}
          </div>
        </button>

        {checklistOpen && (
          <div className="px-4 pb-4 flex flex-col gap-2 border-t border-[#2A2A2A]">
            {/* Progress bar */}
            <div className="h-1 rounded-full bg-[#2A2A2A] overflow-hidden mt-3 mb-1">
              <div
                className="h-full rounded-full bg-[#C9A84C] transition-all duration-500"
                style={{ width: `${(checked.size / checklist.length) * 100}%` }}
              />
            </div>
            {checklist.map(item => (
              <button
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className="flex items-start gap-2.5 text-left group"
              >
                <div className={`mt-0.5 shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  checked.has(item.id)
                    ? 'bg-[#C9A84C] border-[#C9A84C]'
                    : 'border-[#3A3A3A] group-hover:border-[#C9A84C]/50'
                }`}>
                  {checked.has(item.id) && (
                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                      <path d="M1 3.5L3.5 6L8 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <span className={`text-xs leading-relaxed transition-colors ${
                  checked.has(item.id) ? 'text-gray-600 line-through' : 'text-gray-300 group-hover:text-white'
                }`}>
                  {item.text}
                </span>
              </button>
            ))}
            <button className="btn-gold w-full mt-2 text-xs py-2">
              Export PDF Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
