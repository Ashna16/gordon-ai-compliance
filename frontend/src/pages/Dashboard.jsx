import { useState } from 'react';
import { Fish, Wine, UserCheck, Droplets, Thermometer, Shield, TrendingUp, TrendingDown, Radar, MapPin, AlertTriangle, CheckSquare, ChevronDown, ChevronUp, Calendar, Clock } from 'lucide-react';
import Marquee from '../components/Marquee.jsx';
import AlertCard from '../components/AlertCard.jsx';

const ALERTS = [
  { id: 1, severity: 'CRITICAL', icon: 'Fish', title: 'Salmon Expiring in 2 Days', detail: '34 portions · Lot #SF-2241 expires June 28th · Walk-in A, shelf 3', action: 'View Recipe Suggestions', time: '2 min ago', suggestion: 'Run salmon special tonight — suggest "Seared Salmon with Citrus Beurre Blanc." Move 20 portions. 86 tomorrow AM if unsold.' },
  { id: 2, severity: 'CRITICAL', icon: 'Wine', title: 'Liquor License Due in 5 Days', detail: 'CA ABC License #45-123897 expires July 1st · Auto-filing initiated · Owner signature required', action: 'Sign Now →', time: 'Auto-detected', suggestion: 'Auto-filing has been submitted to SFABC. Log in to e-sign at abc.ca.gov. Renewal fee: $780.' },
  { id: 3, severity: 'WARNING', icon: 'UserCheck', title: 'Marcus Chen — Certification Expiring', detail: 'ServSafe Food Handler Card expires July 9th · SMS sent to (415) 555-0182 · Awaiting reply', action: 'Send Again', time: '1 hr ago', suggestion: 'If Marcus doesn\'t confirm within 48hrs, remove from food prep per SF Health Code §4.5.' },
  { id: 4, severity: 'WARNING', icon: 'Droplets', title: 'Fryer Oil Overdue', detail: 'Fryer #2 oil last changed June 10th — 16 days ago · Recommended max: 14 days · High polar compounds likely', action: 'Log Change', time: 'Today', suggestion: 'Schedule oil change before next dinner shift. Use Canola 200 (pantry stock #C-09).' },
  { id: 5, severity: 'WARNING', icon: 'Thermometer', title: 'Walk-in Cooler: 42.1°F', detail: 'Running at 42.1°F for 4 consecutive hours · Health code max: 41°F · Sensor ID: WIC-A02', action: 'Call Technician', time: '4 hrs ago', suggestion: 'Contact refrigeration tech Mike Torres (415) 555-0147. Move proteins to Walk-in B if no fix within 30min.' },
  { id: 6, severity: 'INFO', icon: 'Shield', title: 'Hood Cleaning — Compliant', detail: 'Cert #HC-SF-882 valid until September 15, 2026 · Next scheduled: August 20 · Pacific Hood Services', action: 'View Certificate', time: 'Up to date' },
];

const STAT_CARDS = [
  { label: 'Compliance Score', value: '74%', trend: '+3 pts', trendUp: true, color: 'text-amber-400', sub: '11 pts below target' },
  { label: 'Expiring Items', value: '3', trend: '+1 today', trendUp: false, color: 'text-red-400', sub: 'Next 7 days' },
  { label: 'Staff Issues', value: '1', trend: 'Priya sick', trendUp: false, color: 'text-amber-400', sub: 'Returns July 1' },
  { label: 'Inspection Risk', value: 'HIGH', trend: '7 days', trendUp: false, color: 'text-red-400', sub: 'Overdue 18 days' },
  { label: 'Rewards Pending', value: '2', trend: 'Waitstaff ✓', trendUp: true, color: 'text-[#C9A84C]', sub: 'Eligible teams' },
];

const NEARBY = [
  { name: 'RT Rotisserie', distance: '1 block', violation: 'Employee certification lapse', severity: 'WARNING', date: 'Jun 23' },
  { name: 'Nopa', distance: '3 blocks', violation: 'Improper food storage temps', severity: 'WARNING', date: 'Jun 24' },
  { name: 'Rich Table', distance: '4 blocks', violation: 'Pest evidence in dry storage', severity: 'CRITICAL', date: 'Jun 22' },
];

const CHECKLIST = [
  'Verify all walk-in cooler temps ≤ 41°F',
  'Confirm fryer oil change log is current',
  'All staff certs posted and in date',
  'Inspect dry storage for pest entry points',
  'Hand-washing stations stocked and clear',
  'Date labels on all prepped food items',
  'Test dishwasher sanitizer (≥ 50 ppm)',
  'Fire suppression system last-service date on file',
];

export default function Dashboard() {
  const [filter, setFilter] = useState('ALL');
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checked, setChecked] = useState(new Set());

  const filtered = filter === 'ALL' ? ALERTS : ALERTS.filter(a => a.severity === filter);
  const toggle = id => setChecked(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div className="page-enter">
      {/* Hero marquee */}
      <Marquee />

      {/* Stat cards */}
      <div className="px-5 mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {STAT_CARDS.map((s, i) => (
          <div key={i} className="stat-card">
            <p className="text-[10px] text-gray-600 uppercase tracking-widest">{s.label}</p>
            <p className={`font-mono-data text-2xl font-bold ${s.color}`}>{s.value}</p>
            <div className="flex items-center gap-1">
              {s.trendUp ? <TrendingUp size={10} className="text-green-400" /> : <TrendingDown size={10} className="text-red-400" />}
              <span className={`text-[10px] ${s.trendUp ? 'text-green-400' : 'text-red-400'}`}>{s.trend}</span>
            </div>
            <p className="text-[10px] text-gray-600">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="px-5 mt-5 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5">
        {/* Alert feed */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Command Center
              </h2>
              <p className="text-xs text-gray-600 mt-0.5">2 critical · 3 warnings · Updated just now</p>
            </div>
            <div className="flex items-center gap-1">
              {['ALL', 'CRITICAL', 'WARNING', 'INFO'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`text-[10px] font-bold px-2 py-1 rounded tracking-wider transition-colors ${filter === f ? 'bg-[#C9A84C]/15 text-[#C9A84C] border border-[#C9A84C]/30' : 'text-gray-600 hover:text-gray-400'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            {filtered.map((a, i) => <AlertCard key={a.id} alert={a} index={i} />)}
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Inspection Radar */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Radar size={15} className="text-[#C9A84C]" />
              <h3 className="font-display text-base font-bold text-white">Inspection Radar</h3>
              <span className="w-2 h-2 rounded-full bg-red-500 animate-blink ml-1" />
            </div>

            <div className="p-2.5 rounded-lg bg-red-600/8 border border-red-600/20 mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle size={13} className="text-red-400 animate-pulse shrink-0" />
                <div>
                  <p className="text-xs font-bold text-red-400">OVERDUE BY 18 DAYS</p>
                  <p className="text-[10px] text-red-400/60">Expected window began June 8 · Unannounced visits likely</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              {[
                { label: 'Last Inspected', value: 'Feb 14, 2026', sub: '132 days ago', Icon: Calendar, color: 'text-[#C9A84C]' },
                { label: 'SF Avg. Frequency', value: 'Every 4.2 mo.', sub: 'Hayes Valley avg.', Icon: Clock, color: 'text-[#C9A84C]' },
                { label: 'Predicted Date', value: 'July 3, 2026', sub: '7 days from today', Icon: AlertTriangle, color: 'text-red-400' },
                { label: 'Risk Level', value: 'HIGH', sub: '3 open violations', Icon: Shield, color: 'text-red-400' },
              ].map(({ label, value, sub, Icon, color }, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider">{label}</p>
                  <div className="flex items-center gap-1">
                    <Icon size={11} className={color} />
                    <span className={`text-xs font-bold ${color}`}>{value}</span>
                  </div>
                  <span className="text-[10px] text-gray-600">{sub}</span>
                </div>
              ))}
            </div>

            {/* Nearby violations */}
            <div className="mb-3">
              <div className="flex items-center gap-1.5 mb-2">
                <MapPin size={11} className="text-[#C9A84C]" />
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nearby Violations This Week</p>
              </div>
              <div className="flex flex-col gap-1.5">
                {NEARBY.map((v, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-[#0D0D0D] border border-[#222]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-white">{v.name}</span>
                        <span className="text-[10px] text-gray-600">{v.distance}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-0.5">{v.violation}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] font-bold ${v.severity === 'CRITICAL' ? 'text-red-400' : 'text-amber-400'}`}>{v.severity}</span>
                      <p className="text-[10px] text-gray-600">{v.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Checklist toggle */}
            <button onClick={() => setChecklistOpen(!checklistOpen)} className="w-full flex items-center justify-between p-2.5 rounded-lg bg-[#0D0D0D] border border-[#222] hover:border-[#C9A84C]/20 transition-colors">
              <div className="flex items-center gap-2">
                <CheckSquare size={13} className="text-[#C9A84C]" />
                <span className="text-xs font-semibold text-white">Pre-Inspection Checklist</span>
                <span className="text-[10px] text-gray-600">{checked.size}/{CHECKLIST.length}</span>
              </div>
              {checklistOpen ? <ChevronUp size={13} className="text-gray-500" /> : <ChevronDown size={13} className="text-gray-500" />}
            </button>

            {checklistOpen && (
              <div className="mt-2 flex flex-col gap-1.5 page-enter">
                <div className="h-1 rounded-full bg-[#2A2A2A] overflow-hidden">
                  <div className="h-full rounded-full bg-[#C9A84C] transition-all duration-500" style={{ width: `${(checked.size / CHECKLIST.length) * 100}%` }} />
                </div>
                {CHECKLIST.map((item, i) => (
                  <button key={i} onClick={() => toggle(i)} className="flex items-start gap-2 text-left group">
                    <div className={`mt-0.5 w-4 h-4 rounded border shrink-0 flex items-center justify-center transition-colors ${checked.has(i) ? 'bg-[#C9A84C] border-[#C9A84C]' : 'border-[#3A3A3A] group-hover:border-[#C9A84C]/40'}`}>
                      {checked.has(i) && <svg width="9" height="7" viewBox="0 0 9 7"><path d="M1 3.5L3.5 6L8 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                    <span className={`text-[11px] leading-relaxed ${checked.has(i) ? 'text-gray-600 line-through' : 'text-gray-400'}`}>{item}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Snaplii panel */}
          <div className="card p-4 border-[#C9A84C]/15">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-bold text-white">Reward Your Regulars</p>
              <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/15 px-1.5 py-0.5 rounded">NEW</span>
            </div>
            <p className="text-[11px] text-gray-500 mb-3">Score <span className="text-[#C9A84C] font-semibold">74%</span> → needs <span className="text-white font-semibold">85%</span> to unlock Snaplii cashback for loyal guests.</p>
            <div className="mb-3">
              <div className="flex justify-between text-[10px] text-gray-600 mb-1">
                <span>74%</span><span className="text-[#C9A84C]">85% goal</span>
              </div>
              <div className="h-2 rounded-full bg-[#2A2A2A] overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-[#C9A84C] to-[#E8C97A]" style={{ width: `${(74 / 85) * 100}%` }} />
              </div>
              <p className="text-[10px] text-[#C9A84C] mt-1">11 pts to unlock</p>
            </div>
            <button className="w-full py-2 px-3 rounded-lg font-semibold text-xs text-white active:scale-95 transition-all"
              style={{ background: 'linear-gradient(135deg, #1a56db, #7c3aed)', boxShadow: '0 0 12px rgba(124,58,237,0.25)' }}>
              Connect Snaplii Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
