import { useState, useRef, useEffect } from 'react';

function Confetti({ active }) {
  const pieces = useRef([]);
  if (active && pieces.current.length === 0) {
    pieces.current = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: ['#C9A84C', '#E8C97A', '#ffffff', '#DC2626', '#16A34A', '#F59E0B'][Math.floor(Math.random() * 6)],
      delay: Math.random() * 0.8,
      duration: 2 + Math.random() * 1.5,
      size: 6 + Math.random() * 8,
      rotate: Math.random() * 360,
    }));
  }
  if (!active) { pieces.current = []; return null; }
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.current.map(p => (
        <div
          key={p.id}
          className="confetti-piece rounded-sm"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export default function LotteryWheel({ employees, department, onWinner }) {
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const spinRef = useRef(null);
  const intervalRef = useRef(null);

  const names = employees.map(e => e.name);
  // Pad to at least 12 items for visual effect
  const paddedNames = names.length < 12
    ? Array.from({ length: Math.ceil(12 / names.length) }, () => names).flat().slice(0, 16)
    : [...names, ...names];

  const startSpin = async () => {
    if (spinning) return;
    setSpinning(true);
    setWinner(null);
    setShowConfetti(false);

    // Fast cycling through names
    let speed = 80;
    let idx = 0;
    const spin = () => {
      idx = (idx + 1) % paddedNames.length;
      setCurrentIdx(idx);
      speed = Math.min(speed * 1.02, 500);
      if (speed < 500) {
        spinRef.current = setTimeout(spin, speed);
      } else {
        // Settle on winner
        const winnerIdx = Math.floor(Math.random() * names.length);
        setCurrentIdx(winnerIdx);
        setWinner(employees[winnerIdx]);
        setSpinning(false);
        setShowConfetti(true);
        onWinner?.(employees[winnerIdx]);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    };
    spinRef.current = setTimeout(spin, speed);
  };

  useEffect(() => () => { if (spinRef.current) clearTimeout(spinRef.current); }, []);

  return (
    <>
      <Confetti active={showConfetti} />
      <div className="flex flex-col items-center gap-4">
        {/* Wheel display */}
        <div className="relative w-full max-w-sm">
          <div className="bg-[#111111] border border-[#2A2A2A] rounded-xl overflow-hidden h-52">
            {/* Slot machine window */}
            <div className="relative h-full flex flex-col items-center justify-center overflow-hidden">
              {/* Highlight line */}
              <div className="absolute left-0 right-0 h-10 bg-[#C9A84C]/8 border-t border-b border-[#C9A84C]/20 z-10 pointer-events-none" />

              {/* Names list */}
              <div
                className="flex flex-col gap-0 transition-none"
                style={{ transform: `translateY(${-(currentIdx * 40) + 96}px)`, transition: spinning ? 'none' : 'transform 0.4s ease-out' }}
              >
                {paddedNames.map((name, i) => (
                  <div
                    key={i}
                    className={`h-10 flex items-center justify-center text-sm font-semibold px-4 transition-all ${
                      i === currentIdx ? 'text-[#C9A84C] text-base scale-105' : 'text-gray-600 scale-95'
                    }`}
                  >
                    {name}
                  </div>
                ))}
              </div>

              {/* Top/bottom fades */}
              <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#111111] to-transparent pointer-events-none z-20" />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none z-20" />
            </div>
          </div>

          {/* Department label */}
          <div className="absolute top-2 left-3">
            <span className="text-[10px] text-gray-600 uppercase tracking-wider">{department}</span>
          </div>
        </div>

        {/* Spin button */}
        <button
          onClick={startSpin}
          disabled={spinning}
          className={`w-full max-w-sm py-3 px-6 rounded-xl font-bold text-base transition-all duration-200 active:scale-95 ${
            spinning
              ? 'bg-[#2A2A2A] text-gray-600 cursor-not-allowed'
              : 'bg-[#C9A84C] text-black hover:bg-[#E8C97A] shadow-gold'
          }`}
        >
          {spinning ? '🎰 Drawing...' : `🎰 Run Snaplii Lottery for ${department}`}
        </button>

        {/* Winner reveal */}
        {winner && !spinning && (
          <div className="w-full max-w-sm bg-[#C9A84C]/8 border border-[#C9A84C]/25 rounded-xl p-4 text-center page-enter">
            <p className="text-xs text-gray-500 mb-1">🎉 Winner!</p>
            <p className="font-display text-xl font-bold text-[#C9A84C]">{winner.name}</p>
            <p className="text-sm text-gray-400 mt-0.5">{winner.role} · {winner.department}</p>
            <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/30">
              <span className="text-lg">🎁</span>
              <span className="text-sm font-bold text-[#C9A84C]">$50 Snaplii Gift Card</span>
            </div>
            <p className="text-[11px] text-gray-600 mt-2 font-mono-data">Transaction ID: SNPL-{Math.random().toString(16).slice(2, 10).toUpperCase()}</p>
          </div>
        )}
      </div>
    </>
  );
}
