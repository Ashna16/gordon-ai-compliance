import { useState, useEffect } from 'react';
import { Search, ScanBarcode, X, Plus, RefreshCw, Recycle, ShoppingCart, ChevronRight, Loader2, Package } from 'lucide-react';
import { api, MOCK } from '../api.js';

const MENU_ITEMS = ['Grilled Salmon with Citrus Beurre Blanc', 'Caesar Salad', 'Beef Tenderloin au Poivre', 'Chicken Stock Bisque', 'Eggs Benedict', 'Salmon Tartare', 'Romaine & Parmesan Flatbread', 'Cream of Mushroom Soup'];

function StatusPill({ status, days }) {
  if (status === 'EXPIRED') return <span className="badge-critical">EXPIRED</span>;
  if (status === 'CRITICAL') return <span className="badge-critical">⚠ {days}d</span>;
  if (status === 'WARNING') return <span className="badge-warning">▲ {days}d</span>;
  return <span className="badge-safe">✓ {days ? `${days}d` : 'OK'}</span>;
}

function BarcodeModal({ onClose, onAdd }) {
  const [barcode, setBarcode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const scan = async (code) => {
    setLoading(true);
    const res = await api.scanBarcode(code || barcode || '012345678901');
    const item = res || { item: 'Salmon fillet', expiry: '2026-06-28', quantity_added: 12, days_until_expiry: 2 };
    setResult(item);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111111] border border-[#2A2A2A] rounded-2xl w-full max-w-md p-6 page-enter shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-xl font-bold text-white">Scan Barcode</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-[#2A2A2A] rounded-lg transition-colors"><X size={16} className="text-gray-500" /></button>
        </div>

        {/* Mock scanner UI */}
        <div className="bg-[#080808] border border-[#2A2A2A] rounded-xl h-40 flex flex-col items-center justify-center mb-4 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-48 h-px bg-red-500 animate-bounce" />
          </div>
          <ScanBarcode size={40} className="text-[#C9A84C]/40 mb-2" />
          <p className="text-xs text-gray-600">Point camera at barcode</p>
          <p className="text-[10px] text-gray-700 mt-0.5">or enter manually below</p>
        </div>

        <input
          type="text"
          value={barcode}
          onChange={e => setBarcode(e.target.value)}
          placeholder="Enter barcode (e.g. 012345678901)"
          className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 outline-none focus:border-[#C9A84C]/40 mb-3"
        />

        <div className="flex gap-2">
          <button onClick={() => scan()} disabled={loading} className="btn-gold flex-1 flex items-center justify-center gap-2">
            {loading ? <Loader2 size={14} className="animate-spin" /> : <ScanBarcode size={14} />}
            {loading ? 'Scanning...' : 'Demo Scan'}
          </button>
          <button onClick={() => scan(barcode)} disabled={loading} className="btn-ghost px-4">Lookup</button>
        </div>

        {result && (
          <div className="mt-4 p-3.5 rounded-xl bg-[#C9A84C]/6 border border-[#C9A84C]/20 page-enter">
            <div className="flex items-center gap-2 mb-2">
              <span className="badge-info">DETECTED</span>
              <span className="text-sm font-bold text-white">{result.item}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs text-gray-400">
              <div><p className="text-[10px] text-gray-600">Expiry</p><p className="font-mono-data text-white">{result.expiry}</p></div>
              <div><p className="text-[10px] text-gray-600">Days Left</p><p className={`font-mono-data font-bold ${result.days_until_expiry <= 3 ? 'text-red-400' : 'text-amber-400'}`}>{result.days_until_expiry}d</p></div>
              <div><p className="text-[10px] text-gray-600">Qty Added</p><p className="font-mono-data text-white">{result.quantity_added}</p></div>
            </div>
            <button onClick={() => { onAdd(result); onClose(); }} className="btn-gold w-full mt-3 flex items-center justify-center gap-2">
              <Plus size={14} /> Add to Inventory
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Inventory() {
  const [items, setItems] = useState(MOCK.inventory);
  const [search, setSearch] = useState('');
  const [showScan, setShowScan] = useState(false);
  const [recipes, setRecipes] = useState(null);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [impact, setImpact] = useState(null);
  const [impactLoading, setImpactLoading] = useState(false);

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  const loadRecipes = async () => {
    setRecipeLoading(true);
    const res = await api.getRecipes();
    setRecipes(res?.recipes || MOCK.recipes);
    setRecipeLoading(false);
  };

  const calcImpact = async () => {
    if (!selectedMenu) return;
    setImpactLoading(true);
    const res = await api.calcOrderImpact([{ menu_item: selectedMenu, quantity: Number(quantity) }]);
    setImpact(res || { items_used: [{ingredient: 'salmon', used: 0.2 * quantity, for_dish: selectedMenu}], items_to_reorder: [], remaining_stock: [] });
    setImpactLoading(false);
  };

  const rowColor = (status) => {
    if (status === 'CRITICAL' || status === 'EXPIRED') return 'bg-red-600/5 hover:bg-red-600/10';
    if (status === 'WARNING') return 'bg-amber-500/5 hover:bg-amber-500/8';
    return 'hover:bg-[#1A1A1A]';
  };

  return (
    <div className="px-5 pt-5 page-enter">
      {showScan && <BarcodeModal onClose={() => setShowScan(false)} onAdd={(r) => console.log('Added:', r)} />}

      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Inventory</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-600" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items..." className="bg-[#111111] border border-[#2A2A2A] rounded-lg pl-7 pr-3 py-1.5 text-xs text-white placeholder-gray-600 outline-none focus:border-[#C9A84C]/40 w-44" />
          </div>
          <button onClick={() => setShowScan(true)} className="btn-gold flex items-center gap-1.5 text-xs px-3 py-1.5">
            <ScanBarcode size={13} /> Scan Barcode
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden mb-5">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#2A2A2A] bg-[#0D0D0D]">
              {['Item', 'Category', 'Qty', 'Unit', 'Expiry', 'Days', 'Status', 'Supplier'].map(h => (
                <th key={h} className="px-3 py-2.5 text-left text-[10px] font-bold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr key={item.item_id} className={`border-b border-[#1A1A1A] transition-colors ${rowColor(item.status)}`}>
                <td className="px-3 py-2.5 font-medium text-white">{item.name}</td>
                <td className="px-3 py-2.5 text-gray-500">{item.category}</td>
                <td className="px-3 py-2.5 font-mono-data font-bold text-white">{item.quantity}</td>
                <td className="px-3 py-2.5 text-gray-500">{item.unit}</td>
                <td className="px-3 py-2.5 font-mono-data text-gray-400">{item.expiry_date}</td>
                <td className="px-3 py-2.5 font-mono-data">
                  {item.days_left !== null ? <span className={item.days_left <= 3 ? 'text-red-400 font-bold' : item.days_left <= 7 ? 'text-amber-400' : 'text-gray-500'}>{item.days_left}d</span> : <span className="text-gray-700">—</span>}
                </td>
                <td className="px-3 py-2.5"><StatusPill status={item.status} days={item.days_left} /></td>
                <td className="px-3 py-2.5 text-gray-600 text-[10px]">{item.supplier}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recipe Engine */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">🍳</span>
            <h3 className="font-display text-lg font-bold text-white">Recipe Engine</h3>
          </div>
          <p className="text-xs text-gray-500 mb-4">AI-powered recipe suggestions prioritizing expiring ingredients.</p>

          <button onClick={loadRecipes} disabled={recipeLoading} className="btn-gold w-full flex items-center justify-center gap-2 mb-4">
            {recipeLoading ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
            {recipeLoading ? 'Asking GORDÓN...' : 'Suggest Recipes from Expiring Items'}
          </button>

          {(recipes || MOCK.recipes).map((recipe, i) => (
            <div key={i} className={`mb-3 rounded-xl overflow-hidden border ${recipe.uses_expiring ? 'border-[#C9A84C]/20' : 'border-[#2A2A2A]'}`}>
              <img src={recipe.image || `https://images.unsplash.com/photo-156420156${i}?w=400`} alt={recipe.name} className="w-full h-28 object-cover brightness-75" onError={e => { e.target.style.display = 'none'; }} />
              <div className="p-3 bg-[#0D0D0D]">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-bold text-white">{recipe.name}</h4>
                  {recipe.saves_waste && <span className="text-[10px] text-green-400 bg-green-500/10 border border-green-500/20 px-1.5 py-0.5 rounded">Saves Waste ♻️</span>}
                </div>
                <p className="text-[11px] text-gray-500 mb-1.5">{recipe.description}</p>
                <div className="flex flex-wrap gap-1">
                  {recipe.ingredients?.map((ing, j) => (
                    <span key={j} className="text-[10px] text-[#C9A84C]/70 bg-[#C9A84C]/5 border border-[#C9A84C]/10 px-1.5 py-0.5 rounded">{ing}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Impact Calculator */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">📊</span>
            <h3 className="font-display text-lg font-bold text-white">Order Impact Calculator</h3>
          </div>
          <p className="text-xs text-gray-500 mb-4">See how tonight's service affects your stock.</p>

          <div className="flex flex-col gap-3 mb-4">
            <div>
              <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1 block">Menu Item</label>
              <select value={selectedMenu} onChange={e => setSelectedMenu(e.target.value)} className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#C9A84C]/40">
                <option value="">Select a dish...</option>
                {MENU_ITEMS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1 block">Covers (portions to serve)</label>
              <input type="number" min="1" max="100" value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-[#C9A84C]/40" />
            </div>
            <button onClick={calcImpact} disabled={!selectedMenu || impactLoading} className="btn-gold flex items-center justify-center gap-2">
              {impactLoading ? <Loader2 size={14} className="animate-spin" /> : <ChevronRight size={14} />}
              {impactLoading ? 'Calculating...' : 'Calculate Usage'}
            </button>
          </div>

          {impact && (
            <div className="page-enter">
              <div className="p-3 rounded-xl bg-[#0D0D0D] border border-[#2A2A2A] mb-3">
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">Ingredients Used</p>
                {impact.items_used?.map((u, i) => (
                  <div key={i} className="flex justify-between text-xs py-1 border-b border-[#1A1A1A]">
                    <span className="text-gray-400">{u.ingredient}</span>
                    <span className="font-mono-data text-amber-400">−{u.used}</span>
                  </div>
                ))}
              </div>

              {impact.items_to_reorder?.length > 0 && (
                <div className="p-3 rounded-xl bg-red-600/5 border border-red-600/20 mb-3">
                  <p className="text-[10px] text-red-400 font-bold uppercase tracking-wider mb-2">Needs Reordering</p>
                  {impact.items_to_reorder.map((r, i) => (
                    <div key={i} className="flex justify-between text-xs py-1">
                      <span className="text-gray-400">{r.ingredient}</span>
                      <span className="font-mono-data text-red-400">{r.remaining} left (par: {r.par_level})</span>
                    </div>
                  ))}
                </div>
              )}

              <button className="w-full py-2.5 px-4 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 active:scale-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #1a56db, #7c3aed)' }}>
                <ShoppingCart size={14} /> Auto-Order via Snaplii × Costco
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
