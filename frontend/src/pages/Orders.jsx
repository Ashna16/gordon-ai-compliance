import { useState } from 'react';
import { Plus, Trash2, ChevronRight, ShoppingCart, Loader2, Calendar } from 'lucide-react';
import { api } from '../api.js';

const MENU_ITEMS = [
  'Grilled Salmon with Citrus Beurre Blanc',
  'Caesar Salad',
  'Beef Tenderloin au Poivre',
  'Chicken Stock Bisque',
  'Eggs Benedict',
  'Salmon Tartare on Blini',
  'Romaine & Parmesan Flatbread',
  'Cream of Mushroom Soup',
  'Pan-Seared Duck Breast',
  'Seared Tuna Tataki',
];

const MOCK_HISTORY = [
  { date: 'Jun 25, 2026', covers: 86, items: 'Salmon, Caesar Salad, Beef Tenderloin', revenue: '$4,280', impact: 'High' },
  { date: 'Jun 24, 2026', covers: 72, items: 'Chicken Stock Bisque, Duck Breast, Eggs Benedict', revenue: '$3,650', impact: 'Med' },
  { date: 'Jun 23, 2026', covers: 94, items: 'Salmon x2, Beef Tenderloin, Tartare', revenue: '$5,120', impact: 'High' },
  { date: 'Jun 22, 2026', covers: 68, items: 'Flatbread, Caesar Salad, Bisque', revenue: '$2,940', impact: 'Low' },
];

export default function Orders() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [covers, setCovers] = useState(80);
  const [orderLines, setOrderLines] = useState([{ menu_item: '', quantity: 1 }]);
  const [impact, setImpact] = useState(null);
  const [loading, setLoading] = useState(false);

  const addLine = () => setOrderLines(p => [...p, { menu_item: '', quantity: 1 }]);
  const removeLine = i => setOrderLines(p => p.filter((_, idx) => idx !== i));
  const updateLine = (i, field, val) => setOrderLines(p => p.map((l, idx) => idx === i ? { ...l, [field]: val } : l));

  const submit = async () => {
    const valid = orderLines.filter(l => l.menu_item);
    if (!valid.length) return;
    setLoading(true);
    const res = await api.calcOrderImpact(valid);
    setImpact(res || {
      items_used: valid.map(l => ({ ingredient: l.menu_item.split(' ')[0].toLowerCase(), used: 0.2 * l.quantity, for_dish: l.menu_item })),
      items_to_reorder: [{ ingredient: 'salmon', remaining: 14, par_level: 20 }],
      remaining_stock: [],
    });
    setLoading(false);
  };

  return (
    <div className="px-5 pt-5 page-enter">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">Orders</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 mb-5">
        {/* Order Form */}
        <div className="card p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">Log Tonight's Service</h3>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1.5 block">Service Date</label>
              <div className="relative">
                <Calendar size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-600" />
                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg pl-7 pr-3 py-2 text-sm text-white outline-none focus:border-[#C9A84C]/40" />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1.5 block">Total Covers</label>
              <input type="number" value={covers} onChange={e => setCovers(e.target.value)} className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#C9A84C]/40" />
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] text-gray-600 uppercase tracking-wider">Menu Items</label>
              <button onClick={addLine} className="flex items-center gap-1 text-[11px] text-[#C9A84C] hover:text-[#E8C97A] transition-colors">
                <Plus size={12} /> Add item
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {orderLines.map((line, i) => (
                <div key={i} className="flex items-center gap-2">
                  <select
                    value={line.menu_item}
                    onChange={e => updateLine(i, 'menu_item', e.target.value)}
                    className="flex-1 bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#C9A84C]/40"
                  >
                    <option value="">Select dish...</option>
                    {MENU_ITEMS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <input
                    type="number" min="1" max="200" value={line.quantity}
                    onChange={e => updateLine(i, 'quantity', Number(e.target.value))}
                    className="w-16 bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-2 py-2 text-sm text-white text-center outline-none"
                  />
                  {orderLines.length > 1 && (
                    <button onClick={() => removeLine(i)} className="p-1.5 hover:bg-red-600/10 rounded-lg transition-colors">
                      <Trash2 size={13} className="text-gray-600 hover:text-red-400" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button onClick={submit} disabled={loading} className="btn-gold w-full flex items-center justify-center gap-2">
            {loading ? <Loader2 size={14} className="animate-spin" /> : <ChevronRight size={14} />}
            {loading ? 'Calculating Impact...' : 'Submit Order & Calculate Stock Impact'}
          </button>
        </div>

        {/* Impact Panel */}
        <div className="card p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">Order Impact</h3>
          {!impact ? (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <ShoppingCart size={32} className="text-gray-700 mb-3" />
              <p className="text-sm text-gray-600">Submit an order to see ingredient usage and stock impact.</p>
            </div>
          ) : (
            <div className="page-enter">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">Ingredients Consumed</p>
              <div className="flex flex-col gap-1 mb-4">
                {impact.items_used?.map((u, i) => (
                  <div key={i} className="flex justify-between items-center p-2 rounded-lg bg-[#0D0D0D] border border-[#1E1E1E]">
                    <span className="text-xs text-gray-400 capitalize">{u.ingredient}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-600">{u.for_dish}</span>
                      <span className="font-mono-data text-xs text-amber-400">−{u.used}</span>
                    </div>
                  </div>
                ))}
              </div>

              {impact.items_to_reorder?.length > 0 && (
                <div className="p-3 rounded-xl bg-red-600/5 border border-red-600/20 mb-4">
                  <p className="text-[10px] text-red-400 font-bold uppercase tracking-wider mb-2">⚠ Reorder Needed</p>
                  {impact.items_to_reorder.map((r, i) => (
                    <div key={i} className="flex justify-between text-xs py-1">
                      <span className="text-gray-400 capitalize">{r.ingredient}</span>
                      <span className="text-red-400 font-mono-data">{r.remaining} / {r.par_level} par</span>
                    </div>
                  ))}
                </div>
              )}

              <button className="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 active:scale-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #1a56db, #7c3aed)' }}>
                <ShoppingCart size={14} /> Order via Snaplii × Costco
              </button>
            </div>
          )}
        </div>
      </div>

      {/* History table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#1E1E1E]">
          <h3 className="font-display text-base font-bold text-white">Order History</h3>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1E1E1E] bg-[#0D0D0D]">
              {['Date', 'Covers', 'Items Ordered', 'Revenue', 'Stock Impact'].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-[10px] font-bold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_HISTORY.map((row, i) => (
              <tr key={i} className="border-b border-[#111111] hover:bg-[#1A1A1A] transition-colors">
                <td className="px-4 py-3 font-mono-data text-gray-400">{row.date}</td>
                <td className="px-4 py-3 font-mono-data font-bold text-white">{row.covers}</td>
                <td className="px-4 py-3 text-gray-400">{row.items}</td>
                <td className="px-4 py-3 font-mono-data text-[#C9A84C] font-semibold">{row.revenue}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${row.impact === 'High' ? 'bg-red-600/10 text-red-400' : row.impact === 'Med' ? 'bg-amber-500/10 text-amber-400' : 'bg-green-500/10 text-green-400'}`}>
                    {row.impact}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
