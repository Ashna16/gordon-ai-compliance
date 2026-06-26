const DISH_IMAGES = [
  'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3df1?w=800',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
];

// Duplicate for seamless loop
const IMAGES = [...DISH_IMAGES, ...DISH_IMAGES];

export default function Marquee() {
  return (
    <div className="relative w-full h-[240px] overflow-hidden">
      {/* Scrolling images */}
      <div className="marquee-track h-full">
        {IMAGES.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="h-full w-[320px] object-cover shrink-0 brightness-50"
            style={{ marginRight: '3px' }}
            loading={i < 4 ? 'eager' : 'lazy'}
          />
        ))}
      </div>

      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-transparent to-[#080808]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808] pointer-events-none" />

      {/* Centered text overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <h1 className="font-display text-6xl md:text-7xl font-bold text-[#C9A84C] tracking-[0.2em] drop-shadow-2xl">
          GORDÓN
        </h1>
        <p className="font-display text-lg italic text-gray-400 mt-1.5 tracking-wide">Yes, Chef.</p>
        <p className="text-xs text-gray-600 mt-2 tracking-widest uppercase">
          Hell's Kitchen SF &nbsp;·&nbsp; 123 Polk Street, San Francisco
        </p>
        {/* Compliance indicator */}
        <div className="flex items-center gap-3 mt-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
            <span className="text-amber-400 font-mono-data text-sm font-bold">74%</span>
            <span className="text-[11px] text-amber-400/70">Compliance</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600/15 border border-red-600/25 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span className="text-[11px] text-red-400 font-bold">Inspection in ~7 days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
