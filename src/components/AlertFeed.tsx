import { useState } from 'react';
import {
  CheckCircle2, ChevronRight, PenLine,
  Sparkles, RefreshCw
} from 'lucide-react';

interface Alert {
  id: number;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  emoji: string;
  title: string;
  description: string;
  meta: string;
  suggestion?: string;
  hasSignButton?: boolean;
  resolved: boolean;
}

const initialAlerts: Alert[] = [
  {
    id: 1,
    severity: 'CRITICAL',
    emoji: '🥩',
    title: 'Salmon Stock Expires June 28',
    description: '34 portions of Atlantic salmon (lot #SF-2241) reach expiry in 2 days. Stored in Walk-in A, shelf 3.',
    meta: 'Received June 21 · 34 portions remaining',
    suggestion: 'Run salmon special tonight or 86 it tomorrow morning before the AM prep shift.',
    resolved: false,
  },
  {
    id: 2,
    severity: 'CRITICAL',
    emoji: '🍺',
    title: 'Liquor License Renewal Due July 1st',
    description: 'CA ABC License #45-123897 expires in 5 days. Auto-filing has been initiated with SFABC. Owner signature required to finalize.',
    meta: 'ABC License · Expires July 1, 2026 · $780 renewal fee',
    hasSignButton: true,
    resolved: false,
  },
  {
    id: 3,
    severity: 'WARNING',
    emoji: '👨‍🍳',
    title: "Marcus Chen's Food Handler Cert Expiring",
    description: 'ServSafe Food Handler certificate expires July 9th (13 days). Renewal link sent via SMS to (415) 555-0182. Awaiting confirmation.',
    meta: 'ServSafe Cert #774521 · Issued July 9, 2024',
    suggestion: 'If Marcus does not confirm within 48 hours, remove from food prep rotation per SF Health Code §4.5.',
    resolved: false,
  },
  {
    id: 4,
    severity: 'WARNING',
    emoji: '🛢️',
    title: 'Fryer Oil Overdue for Change',
    description: 'Fryer #2 oil last changed June 10th — 16 days ago. Recommended health-code maximum is 14 days. High polar compound buildup likely.',
    meta: 'Fryer #2 (8-gallon) · Last logged by: Diego R.',
    suggestion: 'Schedule oil change before the next dinner shift. Use Canola 200 (pantry stock #C-09).',
    resolved: false,
  },
  {
    id: 5,
    severity: 'WARNING',
    emoji: '❄️',
    title: 'Walk-In Cooler Temp Out of Range',
    description: 'Walk-in Cooler A has been holding at 42.1°F for 4 continuous hours. SF Health Code maximum is 41°F. All protein items at risk.',
    meta: 'Sensor ID: WIC-A02 · 42.1°F since 06:14 AM',
    suggestion: "Contact refrigeration tech Mike Torres (415) 555-0147 immediately. Move protein to Walk-in B if temp doesn't drop in 30 min.",
    resolved: false,
  },
  {
    id: 6,
    severity: 'INFO',
    emoji: '🧹',
    title: 'Hood Cleaning Certificate — Valid',
    description: 'Exhaust hood cleaning certificate is valid through September 15, 2026. Next scheduled service: August 20, 2026 by Pacific Hood Services.',
    meta: 'Cert #HC-SF-882 · Pacific Hood Services · Valid until Sept 15',
    resolved: false,
  },
];

function SeverityBadge({ severity }: { severity: Alert['severity'] }) {
  if (severity === 'CRITICAL') return <span className="badge-critical">● CRITICAL</span>;
  if (severity === 'WARNING') return <span className="badge-warning">▲ WARNING</span>;
  return <span className="badge-info">● INFO</span>;
}

function AlertCard({ alert, onResolve }: { alert: Alert; onResolve: (id: number) => void }) {
  const [expanded, setExpanded] = useState(false);

  const cardClass = alert.severity === 'CRITICAL'
    ? 'card-critical'
    : alert.severity === 'WARNING'
    ? 'card-warning'
    : 'card-info';

  const criticalGlow = alert.severity === 'CRITICAL' ? 'shadow-critical' : '';

  return (
    <div
      className={`${cardClass} ${criticalGlow} p-4 transition-all duration-200 hover:bg-[#1A1A1A] animate-[slideUp_0.3s_ease-out] ${
        alert.resolved ? 'opacity-40 grayscale' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Emoji icon */}
        <span className="text-xl shrink-0 mt-0.5">{alert.emoji}</span>

        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <SeverityBadge severity={alert.severity} />
              <h3 className="text-sm font-semibold text-white">{alert.title}</h3>
            </div>
            {alert.resolved && (
              <span className="text-[10px] text-green-400 font-medium flex items-center gap-1">
                <CheckCircle2 size={11} /> Resolved
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-gray-400 leading-relaxed">{alert.description}</p>

          {/* Meta */}
          <p className="text-[11px] text-gray-600 mt-1.5 font-mono">{alert.meta}</p>

          {/* Suggestion (expanded) */}
          {expanded && alert.suggestion && (
            <div className="mt-2.5 p-2.5 rounded-lg bg-[#C9A84C]/8 border border-[#C9A84C]/20">
              <div className="flex items-start gap-1.5">
                <Sparkles size={11} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <p className="text-[11px] text-[#C9A84C] leading-relaxed">{alert.suggestion}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            {!alert.resolved && (
              <>
                <button
                  onClick={() => onResolve(alert.id)}
                  className="btn-gold text-xs px-3 py-1.5"
                >
                  Resolve
                </button>
                {alert.hasSignButton && (
                  <button className="text-xs px-3 py-1.5 rounded-lg bg-[#C9A84C] text-black font-bold hover:bg-[#E8C96A] transition-colors flex items-center gap-1.5">
                    <PenLine size={11} />
                    Sign Now
                  </button>
                )}
                {alert.suggestion && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="btn-ghost text-xs px-3 py-1.5 flex items-center gap-1"
                  >
                    <Sparkles size={11} className="text-[#C9A84C]" />
                    {expanded ? 'Hide' : 'AI Suggest'}
                    <ChevronRight size={11} className={`transition-transform ${expanded ? 'rotate-90' : ''}`} />
                  </button>
                )}
              </>
            )}
            {alert.resolved && (
              <button
                onClick={() => onResolve(alert.id)}
                className="text-xs text-gray-600 hover:text-gray-400 flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={11} />
                Undo
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AlertFeed() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'WARNING' | 'INFO'>('ALL');

  const resolve = (id: number) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: !a.resolved } : a));
  };

  const filtered = filter === 'ALL' ? alerts : alerts.filter(a => a.severity === filter);
  const criticalCount = alerts.filter(a => a.severity === 'CRITICAL' && !a.resolved).length;
  const warningCount = alerts.filter(a => a.severity === 'WARNING' && !a.resolved).length;

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Live Alert Feed
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {criticalCount} critical · {warningCount} warnings · Updated just now
          </p>
        </div>
        <div className="flex items-center gap-1">
          {(['ALL', 'CRITICAL', 'WARNING', 'INFO'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[10px] font-bold px-2 py-1 rounded-md transition-colors tracking-wider ${
                filter === f
                  ? 'bg-[#C9A84C]/20 text-[#C9A84C] border border-[#C9A84C]/40'
                  : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-2.5">
        {filtered.map(alert => (
          <AlertCard key={alert.id} alert={alert} onResolve={resolve} />
        ))}
      </div>
    </div>
  );
}
