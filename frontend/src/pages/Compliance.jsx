import { useState } from 'react';
import { AlertTriangle, Calendar, Clock, MapPin, CheckSquare, ChevronDown, ChevronUp, Shield, TrendingUp } from 'lucide-react';
import { MOCK } from '../api.js';

const DEPT_SCORES = [
  { dept: 'Chefs', score: 82, status: 'OK', icon: '🔪', violations: 'Fryer oil overdue' },
  { dept: 'Sous Chefs', score: 71, status: 'WARNING', icon: '👨‍🍳', violations: 'Cert expiring, temp violation' },
  { dept: 'Waitstaff', score: 90, status: 'OK', icon: '🍽️', violations: '' },
  { dept: 'Cleaners', score: 68, status: 'CRITICAL', icon: '🧹', violations: 'Hood schedule overdue' },
];

const NEARBY = [
  { name: 'Nopa', blocks: '3 blocks', violation: 'Improper food storage temps', severity: 'WARNING', date: 'Jun 24', color: 'text-amber-400', dot: 'bg-amber-400' },
  { name: 'RT Rotisserie', blocks: '1 block', violation: 'Employee certification lapse', severity: 'WARNING', date: 'Jun 23', color: 'text-amber-400', dot: 'bg-amber-400' },
  { name: 'Rich Table', blocks: '4 blocks', violation: 'Pest evidence in dry storage', severity: 'CRITICAL', date: 'Jun 22', color: 'text-red-400', dot: 'bg-red-500' },
];

const CHECKLIST = [
  'Walk-in cooler temps ≤ 41°F — verified today',
  'Fryer oil change log current (change overdue — action needed)',
  'All staff certifications posted and in date',
  'Dry storage inspected for pest entry points',
  'Hand-washing stations fully stocked and accessible',
  'Date labels on ALL prepped food items (FIFO enforced)',
  'Dishwasher sanitizer concentration ≥ 50 ppm tested',
  'Fire suppression system last-service on file at front',
];

function ComplianceRing({ score }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;
  const color = score >= 85 ? '#16A34A' : score >= 70 ? '#D97706' : '#DC2626';

  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      <svg width="144" height="144" viewBox="0 0 144 144" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="72" cy="72" r={radius} fill="none" stroke="#1E1E1E" strokeWidth="10" />
        <circle
          cx="72" cy="72" r={radius} fill="none"
          stroke={color} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          className="ring-animated"
          style={{ filter: `drop-shadow(0 0 8px ${color}55)` }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-mono-data text-3xl font-bold" style={{ color }}>{score}%</span>
        <span className="text-[9px] text-gray-600 uppercase tracking-widest mt-0.5">Overall</span>
      </div>
    </div>
  );
}

export default function Compliance() {
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checked, setChecked] = useState(new Set());
  const toggle = id => setChecked(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const data = MOCK.compliance;

  return (
    <div className="px-5 pt-5 page-enter">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">Compliance</h2>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-600/8 border border-red-600/20">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-bold text-red-400">Inspection Imminent</span>
        </div>
      </div>

      {/* Score + dept cards */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-5 mb-5">
        {/* Big ring gauge */}
        <div className="card p-6 flex flex-col items-center justify-center gap-3">
          <ComplianceRing score={data.overall} />
          <div className="text-center">
            <p className="text-xs font-bold text-white">Overall Score</p>
            <p className="text-[11px] text-gray-600 mt-0.5">Hell's Kitchen SF</p>
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingUp size={12} className="text-green-400" />
            <span className="text-[11px] text-green-400">+3 pts this week</span>
          </div>
          <div className="text-center px-4">
            <p className="text-[11px] text-gray-500 leading-relaxed">Target: 85%. 11 pts away from unlocking Snaplii rewards for loyal customers.</p>
          </div>
        </div>

        {/* Dept scorecards */}
        <div className="grid grid-cols-2 gap-3">
          {DEPT_SCORES.map((d) => {
            const color = d.score >= 85 ? 'text-green-400' : d.score >= 75 ? 'text-amber-400' : 'text-red-400';
            const bg = d.score >= 85 ? 'bg-green-500/8 border-green-500/15' : d.score >= 75 ? 'bg-amber-500/8 border-amber-500/15' : 'bg-red-600/8 border-red-600/15';
            const icon = d.score >= 85 ? '✅' : d.score >= 75 ? '⚠️' : '❌';
            const dash = (d.score / 100) * (2 * Math.PI * 20);
            const circ = 2 * Math.PI * 20;

            return (
              <div key={d.dept} className={`card p-4 border ${bg}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span>{d.icon}</span>
                    <span className="text-xs font-bold text-white">{d.dept}</span>
                    <span className="text-base">{icon}</span>
                  </div>
                  <div className="relative w-12 h-12">
                    <svg width="48" height="48" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="24" cy="24" r="20" fill="none" stroke="#1E1E1E" strokeWidth="4" />
                      <circle cx="24" cy="24" r="20" fill="none" stroke={d.score >= 85 ? '#16A34A' : d.score >= 75 ? '#D97706' : '#DC2626'} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${dash} ${circ}`} />
                    </svg>
                    <span className={`absolute inset-0 flex items-center justify-center font-mono-data text-[11px] font-bold ${color}`}>{d.score}</span>
                  </div>
                </div>
                {d.violations && (
                  <p className="text-[10px] text-gray-600 leading-relaxed">{d.violations}</p>
                )}
                {!d.violations && (
                  <p className="text-[10px] text-green-400">No open violations</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Inspection Radar full-width */}
      <div className="card p-5 mb-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={15} className="text-[#C9A84C]" />
          <h3 className="font-display text-base font-bold text-white">Inspection Intelligence</h3>
          <span className="w-2 h-2 rounded-full bg-red-500 animate-blink ml-1" />
          <span className="ml-auto text-[10px] text-gray-600">SF Dept. of Environmental Health</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {[
            { label: 'Last Inspected', value: 'Feb 14, 2026', sub: '132 days ago', icon: Calendar, color: 'text-[#C9A84C]' },
            { label: 'SF Avg. Frequency', value: 'Every 4.2 mo.', sub: 'Hayes Valley restaurants', icon: Clock, color: 'text-[#C9A84C]' },
            { label: 'Overdue By', value: '18 days', sub: 'Window opened June 8', icon: AlertTriangle, color: 'text-red-400' },
            { label: 'GORDÓN Prediction', value: 'July 3, 2026', sub: '7 days from today', icon: AlertTriangle, color: 'text-red-400' },
          ].map(({ label, value, sub, icon: Icon, color }, i) => (
            <div key={i} className="p-3 rounded-xl bg-[#0D0D0D] border border-[#1E1E1E]">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1.5">{label}</p>
              <div className="flex items-center gap-1.5">
                <Icon size={12} className={color} />
                <span className={`text-sm font-bold ${color}`}>{value}</span>
              </div>
              <p className="text-[10px] text-gray-600 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-[#C9A84C]/5 border border-[#C9A84C]/15 mb-4">
          <p className="text-xs text-[#C9A84C] font-bold flex items-center gap-1.5">
            <span className="font-display italic">GORDÓN Prediction:</span>
            <span>Inspection likely within 7 days. Three restaurants on your block cited this week. Do not wait — resolve open violations today.</span>
          </p>
        </div>

        {/* Nearby */}
        <div>
          <div className="flex items-center gap-1.5 mb-2.5">
            <MapPin size={12} className="text-[#C9A84C]" />
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nearby Violations This Week</p>
          </div>
          <div className="flex flex-col gap-2">
            {NEARBY.map((v, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#0D0D0D] border border-[#1E1E1E]">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${v.dot}`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{v.name}</span>
                      <span className="text-[10px] text-gray-600">{v.blocks}</span>
                    </div>
                    <p className="text-[11px] text-gray-500">{v.violation}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-[10px] font-bold ${v.color}`}>{v.severity}</p>
                  <p className="text-[10px] text-gray-600">{v.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pre-inspection checklist */}
      <div className="card overflow-hidden mb-5">
        <button onClick={() => setChecklistOpen(!checklistOpen)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#1A1A1A] transition-colors">
          <div className="flex items-center gap-2">
            <CheckSquare size={15} className="text-[#C9A84C]" />
            <span className="font-display text-base font-bold text-white">Pre-Inspection Checklist</span>
            <span className="text-xs text-gray-600">{checked.size}/{CHECKLIST.length} complete</span>
            {checked.size === CHECKLIST.length && <span className="text-[10px] text-green-400 font-bold">✓ Ready!</span>}
          </div>
          {checklistOpen ? <ChevronUp size={15} className="text-gray-500" /> : <ChevronDown size={15} className="text-gray-500" />}
        </button>

        {checklistOpen && (
          <div className="px-5 pb-5 border-t border-[#1E1E1E] page-enter">
            <div className="h-1.5 rounded-full bg-[#1E1E1E] overflow-hidden mt-4 mb-4">
              <div className="h-full rounded-full bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] transition-all duration-500" style={{ width: `${(checked.size / CHECKLIST.length) * 100}%` }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {CHECKLIST.map((item, i) => (
                <button key={i} onClick={() => toggle(i)} className="flex items-start gap-2.5 text-left group p-2 rounded-lg hover:bg-[#1A1A1A] transition-colors">
                  <div className={`mt-0.5 w-4 h-4 rounded border shrink-0 flex items-center justify-center transition-all ${checked.has(i) ? 'bg-[#C9A84C] border-[#C9A84C]' : 'border-[#3A3A3A] group-hover:border-[#C9A84C]/40'}`}>
                    {checked.has(i) && <svg width="9" height="7" viewBox="0 0 9 7"><path d="M1 3.5L3.5 6L8 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  <span className={`text-xs leading-relaxed transition-colors ${checked.has(i) ? 'text-gray-600 line-through' : 'text-gray-300'}`}>{item}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <button className="btn-gold flex-1">Export PDF Report</button>
              <button className="btn-ghost flex-1">Share with Team</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
