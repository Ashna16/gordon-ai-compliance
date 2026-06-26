import { useState } from 'react';
import { Gift, ShoppingCart, Trophy, Loader2, ExternalLink } from 'lucide-react';
import LotteryWheel from '../components/LotteryWheel.jsx';
import { api, MOCK } from '../api.js';

const LEADERBOARD = [
  { dept: 'Waitstaff', score: 90, status: 'winner', icon: '🍽️', eligible: true, prize: '$50 Snaplii Gift Card', employees: ['Tom Walsh', 'Amara Osei'] },
  { dept: 'Chefs', score: 82, status: 'eligible', icon: '🔪', eligible: true, prize: 'In draw', employees: ['James Thornton', 'Marcus Chen'] },
  { dept: 'Sous Chefs', score: 71, status: 'at_risk', icon: '👨‍🍳', eligible: false, prize: '—', employees: ['Sofia Reyes', 'Priya Nair'] },
  { dept: 'Cleaners', score: 68, status: 'ineligible', icon: '🧹', eligible: false, prize: '—', employees: ['Diego Luna', 'Yuki Tanaka'] },
];

const COSTCO_ITEMS = [
  { name: 'Salmon fillet (20 portions)', qty: '20 portions', est: '$250', urgent: true },
  { name: 'Chicken stock (10L)', qty: '10 liters', est: '$40', urgent: true },
  { name: 'Heavy cream (8L)', qty: '8 liters', est: '$52', urgent: false },
  { name: 'Romaine lettuce (24 heads)', qty: '24 heads', est: '$60', urgent: true },
  { name: 'Eggs (12 dozen)', qty: '12 dozen', est: '$50', urgent: false },
];

const MOCK_HISTORY = [
  { round_id: 'RND-20260601', department: 'Waitstaff', winner_employee: 'Tom Walsh', gift_card_value: 50, date_awarded: '2026-06-01' },
  { round_id: 'RND-20260515', department: 'Chefs', winner_employee: 'James Thornton', gift_card_value: 50, date_awarded: '2026-05-15' },
  { round_id: 'RND-20260501', department: 'Cleaners', winner_employee: 'Diego Luna', gift_card_value: 50, date_awarded: '2026-05-01' },
];

export default function Rewards() {
  const [activeDept, setActiveDept] = useState('Waitstaff');
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [history, setHistory] = useState(MOCK_HISTORY);

  const activeDeptData = LEADERBOARD.find(d => d.dept === activeDept);
  const activeDeptEmployees = MOCK.employees.filter(e => e.department === activeDept && e.health_status === 'Active');

  const placeOrder = async () => {
    setOrderLoading(true);
    const items = COSTCO_ITEMS.map(i => ({ name: i.name, quantity: i.qty, estimated_cost: parseInt(i.est.replace('$', '')) }));
    const res = await api.costcoOrder(items);
    setOrderResult(res || {
      success: true,
      order_id: 'COSTCO-' + Math.random().toString(16).slice(2, 10).toUpperCase(),
      total_spend: 452,
      cashback_earned: 36.16,
      cashback_awarded_to: 'Waitstaff',
      estimated_delivery: 'June 28, 2026',
      message: 'Order placed via Snaplii × Costco. $36.16 cashback earned.',
    });
    setOrderLoading(false);
  };

  const onWinner = async (winner) => {
    const res = await api.runLottery(activeDept);
    if (res?.winner) {
      setHistory(prev => [{
        round_id: 'RND-' + Date.now(),
        department: activeDept,
        winner_employee: res.winner,
        gift_card_value: 50,
        date_awarded: new Date().toISOString().split('T')[0],
      }, ...prev]);
    }
  };

  return (
    <div className="px-5 pt-5 page-enter">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="section-title">The Reward Table</h2>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #1a56db22, #7c3aed22)', border: '1px solid #7c3aed44' }}>
          <Gift size={13} className="text-purple-400" />
          <span className="text-xs font-bold text-purple-400">Snaplii Rewards Active</span>
        </div>
      </div>
      <p className="text-xs text-gray-600 mb-6">Compliance drives culture. Top-performing departments earn Snaplii gift cards via lottery draw.</p>

      {/* How it works */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { step: '1', title: 'Maintain Compliance', desc: 'Department keeps score ≥ 85% for a full round (30 days).', icon: '🏆' },
          { step: '2', title: 'Department Wins Round', desc: 'GORDÓN detects 100% compliance — lottery is triggered.', icon: '🎯' },
          { step: '3', title: 'Lucky Employee Wins', desc: 'Random draw among all active team members. Winner gets Snaplii gift card.', icon: '🎁' },
        ].map(({ step, title, desc, icon }) => (
          <div key={step} className="card p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center">
                <span className="text-[10px] font-bold text-[#C9A84C]">{step}</span>
              </div>
              <span className="text-lg">{icon}</span>
            </div>
            <p className="text-xs font-bold text-white">{title}</p>
            <p className="text-[11px] text-gray-600 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 mb-5">
        {/* Leaderboard + Lottery */}
        <div className="flex flex-col gap-4">
          {/* Leaderboard table */}
          <div className="card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#1E1E1E]">
              <h3 className="font-display text-base font-bold text-white">Active Round Leaderboard</h3>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#1E1E1E] bg-[#0D0D0D]">
                  {['Department', 'Score', 'Status', 'Prize Pool'].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-[10px] font-bold text-gray-600 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEADERBOARD.map((row, i) => (
                  <tr key={i} className={`border-b border-[#111111] transition-colors cursor-pointer ${activeDept === row.dept ? 'bg-[#C9A84C]/5' : 'hover:bg-[#1A1A1A]'}`}
                    onClick={() => row.eligible && setActiveDept(row.dept)}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span>{row.icon}</span>
                        <span className="font-semibold text-white">{row.dept}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-mono-data font-bold text-sm ${row.score >= 85 ? 'text-green-400' : row.score >= 75 ? 'text-amber-400' : 'text-red-400'}`}>{row.score}%</span>
                    </td>
                    <td className="px-4 py-3">
                      {row.status === 'winner' && <span className="badge-info">🏆 Round Winner</span>}
                      {row.status === 'eligible' && <span className="badge-safe">✅ Eligible</span>}
                      {row.status === 'at_risk' && <span className="badge-warning">⚠️ At Risk</span>}
                      {row.status === 'ineligible' && <span className="badge-critical">❌ Not Eligible</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs ${row.eligible ? 'text-[#C9A84C] font-semibold' : 'text-gray-600'}`}>{row.prize}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Lottery wheel */}
          {activeDeptData?.eligible && (
            <div className="card p-5">
              <div className="flex items-center gap-2 mb-4">
                <Trophy size={15} className="text-[#C9A84C]" />
                <h3 className="font-display text-base font-bold text-white">{activeDept} Lottery Draw</h3>
              </div>
              <LotteryWheel
                employees={activeDeptEmployees.length > 0 ? activeDeptEmployees : MOCK.employees.filter(e => e.department === activeDept)}
                department={activeDept}
                onWinner={onWinner}
              />
            </div>
          )}
        </div>

        {/* Costco order panel */}
        <div className="card p-5 h-fit">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">🛒</span>
            <h3 className="font-display text-base font-bold text-white">Costco Auto-Order</h3>
          </div>
          <p className="text-xs text-gray-500 mb-4">Low stock detected. GORDÓN has pre-populated the order. Cashback goes to this round's winners.</p>

          <div className="mb-4">
            <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">Low Stock Items</p>
            {COSTCO_ITEMS.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[#1E1E1E] last:border-0">
                <div className="flex items-center gap-2">
                  {item.urgent && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                  {!item.urgent && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                  <span className="text-xs text-gray-400">{item.name}</span>
                </div>
                <span className="text-xs font-mono-data text-[#C9A84C]">{item.est}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-[#0D0D0D] border border-[#1E1E1E] mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">Estimated Total</span>
              <span className="font-mono-data font-bold text-white">$452</span>
            </div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">Snaplii Cashback (8%)</span>
              <span className="font-mono-data font-bold text-[#C9A84C]">~$36</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Cashback goes to</span>
              <span className="text-green-400 font-semibold">Waitstaff Team 🏆</span>
            </div>
          </div>

          {orderResult ? (
            <div className="p-3.5 rounded-xl bg-green-500/8 border border-green-500/20 page-enter">
              <p className="text-xs text-green-400 font-bold mb-1">✓ Order Confirmed!</p>
              <p className="text-[11px] text-gray-500 mb-1">Order #{orderResult.order_id}</p>
              <p className="text-[11px] text-gray-500">Delivery: {orderResult.estimated_delivery}</p>
              <p className="text-[11px] text-[#C9A84C] mt-1">${orderResult.cashback_earned?.toFixed(2)} cashback → {orderResult.cashback_awarded_to}</p>
            </div>
          ) : (
            <button
              onClick={placeOrder}
              disabled={orderLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 active:scale-95 transition-all"
              style={{ background: 'linear-gradient(135deg, #1a56db, #7c3aed)', boxShadow: '0 0 16px rgba(124,58,237,0.25)' }}
            >
              {orderLoading ? <Loader2 size={14} className="animate-spin" /> : <ShoppingCart size={14} />}
              {orderLoading ? 'Placing Order...' : 'Place Order via Snaplii × Costco'}
            </button>
          )}
        </div>
      </div>

      {/* Past rewards log */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#1E1E1E] flex items-center gap-2">
          <Gift size={14} className="text-[#C9A84C]" />
          <h3 className="font-display text-base font-bold text-white">Past Rewards Log</h3>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1E1E1E] bg-[#0D0D0D]">
              {['Round ID', 'Date', 'Department', 'Winner', 'Gift Card Value'].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-[10px] font-bold text-gray-600 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {history.map((row, i) => (
              <tr key={i} className="border-b border-[#111111] hover:bg-[#1A1A1A] transition-colors">
                <td className="px-4 py-3 font-mono-data text-gray-600 text-[10px]">{row.round_id}</td>
                <td className="px-4 py-3 font-mono-data text-gray-400">{row.date_awarded}</td>
                <td className="px-4 py-3 text-white font-medium">{row.department}</td>
                <td className="px-4 py-3 text-[#C9A84C] font-semibold">{row.winner_employee}</td>
                <td className="px-4 py-3">
                  <span className="badge-info">🎁 ${row.gift_card_value}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
