import { useState } from 'react';
import { Fish, Wine, UserCheck, Droplets, Thermometer, Shield, CheckCircle2, ChevronRight, Sparkles, RefreshCw, PenLine } from 'lucide-react';

const ICON_MAP = { Fish, Wine, UserCheck, Droplets, Thermometer, Shield };

function SeverityBadge({ severity }) {
  if (severity === 'CRITICAL') return <span className="badge-critical">● CRITICAL</span>;
  if (severity === 'WARNING') return <span className="badge-warning">▲ WARNING</span>;
  return <span className="badge-info">● INFO</span>;
}

export default function AlertCard({ alert, onResolve, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const [resolved, setResolved] = useState(false);

  const Icon = ICON_MAP[alert.icon] || Shield;
  const cardClass = alert.severity === 'CRITICAL' ? 'card-critical' : alert.severity === 'WARNING' ? 'card-warning' : 'card-info';

  const handleResolve = () => {
    setResolved(!resolved);
    onResolve?.(alert.id);
  };

  return (
    <div
      className={`${cardClass} p-4 transition-all duration-200 hover:bg-[#1A1A1A] page-enter ${resolved ? 'opacity-40' : ''}`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 p-2 rounded-lg shrink-0 ${
          alert.severity === 'CRITICAL' ? 'bg-red-600/12 border border-red-600/20' :
          alert.severity === 'WARNING' ? 'bg-amber-500/12 border border-amber-500/20' :
          'bg-[#C9A84C]/10 border border-[#C9A84C]/20'
        }`}>
          <Icon size={15} className={alert.severity === 'CRITICAL' ? 'text-red-400' : alert.severity === 'WARNING' ? 'text-amber-400' : 'text-[#C9A84C]'} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex flex-wrap items-center gap-2">
              <SeverityBadge severity={alert.severity} />
              <h3 className="text-sm font-semibold text-white">{alert.title}</h3>
            </div>
            <span className="text-[10px] text-gray-600 shrink-0 font-mono-data">{alert.time}</span>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">{alert.detail}</p>

          {expanded && alert.suggestion && (
            <div className="mt-2 p-2.5 rounded-lg bg-[#C9A84C]/6 border border-[#C9A84C]/15">
              <div className="flex gap-1.5">
                <Sparkles size={11} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <p className="text-[11px] text-[#C9A84C] leading-relaxed">{alert.suggestion}</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            {!resolved ? (
              <>
                {alert.action === 'Sign Now →' ? (
                  <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#C9A84C] text-black font-bold hover:bg-[#E8C97A] transition-colors active:scale-95">
                    <PenLine size={11} />
                    Sign Now
                  </button>
                ) : (
                  <button className="btn-ghost text-xs px-3 py-1.5">{alert.action}</button>
                )}
                {alert.suggestion && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex items-center gap-1 text-[11px] text-[#C9A84C]/70 hover:text-[#C9A84C] transition-colors"
                  >
                    <Sparkles size={10} />
                    {expanded ? 'Hide' : 'AI Suggest'}
                  </button>
                )}
                <button
                  onClick={handleResolve}
                  className="ml-auto btn-gold text-xs px-3 py-1.5"
                >
                  Resolve
                </button>
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs text-green-400 flex items-center gap-1.5">
                  <CheckCircle2 size={12} /> Resolved
                </span>
                <button onClick={handleResolve} className="text-[11px] text-gray-600 hover:text-gray-400 flex items-center gap-1">
                  <RefreshCw size={10} /> Undo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
