import { Gift, ExternalLink, Star, TrendingUp } from 'lucide-react';

export default function SnapliiPanel() {
  const current = 74;
  const target = 85;
  const progress = ((current - 0) / (target - 0)) * 100;

  return (
    <div className="card p-4 border-[#C9A84C]/20 bg-gradient-to-br from-[#161616] to-[#111111]">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#C9A84C]/15 border border-[#C9A84C]/30 flex items-center justify-center">
            <Gift size={13} className="text-[#C9A84C]" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Reward Your Regulars</p>
            <p className="text-[10px] text-gray-600">Powered by Snaplii</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
          <Star size={9} className="text-amber-400" fill="#d97706" />
          <span className="text-[9px] font-bold text-amber-400">NEW</span>
        </div>
      </div>

      {/* Body */}
      <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
        Your compliance score hit <span className="text-[#C9A84C] font-semibold">74%</span>. Unlock Snaplii cashback 
        offers for loyal customers when you hit <span className="text-white font-semibold">85%</span>.
      </p>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between mb-1">
          <span className="text-[10px] text-gray-600">Current: {current}%</span>
          <span className="text-[10px] text-[#C9A84C] font-semibold">Goal: {target}%</span>
        </div>
        <div className="h-2 rounded-full bg-[#2A2A2A] overflow-hidden relative">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
          {/* Target marker */}
          <div
            className="absolute top-0 bottom-0 w-px bg-white/20"
            style={{ left: '85%' }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-700">0%</span>
          <div className="flex items-center gap-1">
            <TrendingUp size={9} className="text-[#C9A84C]" />
            <span className="text-[10px] text-[#C9A84C]">11 pts to unlock</span>
          </div>
          <span className="text-[10px] text-gray-700">100%</span>
        </div>
      </div>

      {/* Unlock preview */}
      <div className="p-2.5 rounded-lg bg-[#C9A84C]/5 border border-[#C9A84C]/15 mb-3">
        <p className="text-[10px] text-gray-500 mb-1.5">Unlocks at 85%:</p>
        <div className="flex flex-col gap-1">
          {['5% cashback for repeat visitors', 'Digital loyalty stamp cards', 'Automated birthday offers'].map((perk, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-[#C9A84C]/50"></span>
              <span className="text-[10px] text-gray-400">{perk}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg font-semibold text-xs transition-all duration-200 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)',
          color: 'white',
          boxShadow: '0 0 12px rgba(124, 58, 237, 0.25)',
        }}
      >
        <Gift size={12} />
        Connect Snaplii Account
        <ExternalLink size={11} className="opacity-70" />
      </button>
    </div>
  );
}
