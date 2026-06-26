import { useState } from 'react';
import { ChevronDown, Loader2, AlertTriangle, CheckCircle2, User } from 'lucide-react';
import { api, MOCK } from '../api.js';

const DEPT_COLORS = {
  Chefs: { bg: 'bg-red-600/10', border: 'border-red-600/20', text: 'text-red-400', emoji: '🔪' },
  'Sous Chefs': { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400', emoji: '👨‍🍳' },
  Waitstaff: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', emoji: '🍽️' },
  Cleaners: { bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-400', emoji: '🧹' },
};

function EmployeeCard({ emp }) {
  const dept = DEPT_COLORS[emp.department] || DEPT_COLORS.Chefs;
  const isActive = emp.health_status === 'Active';
  const certBad = emp.cert_status === 'CRITICAL' || emp.cert_status === 'EXPIRED';

  return (
    <div className={`card p-4 flex flex-col gap-3 hover:scale-[1.02] hover:shadow-gold-sm transition-all duration-200 cursor-default ${!isActive ? 'opacity-70' : ''}`}>
      {/* Avatar + status */}
      <div className="flex items-start justify-between">
        <div className="relative">
          <img
            src={`https://i.pravatar.cc/150?img=${(parseInt(emp.employee_id?.replace('EMP', '') || '1') + 10)}`}
            alt={emp.name}
            className="w-14 h-14 rounded-full border-2 object-cover"
            style={{ borderColor: isActive ? '#C9A84C40' : '#DC262640' }}
          />
          <span className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-[#111111] ${isActive ? 'bg-green-400' : 'bg-red-500'}`} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold ${dept.bg} ${dept.border} border ${dept.text}`}>
          <span>{dept.emoji}</span>
          <span>{emp.department}</span>
        </div>
      </div>

      {/* Info */}
      <div>
        <h3 className="text-sm font-bold text-white">{emp.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{emp.role}</p>
      </div>

      {/* Health + cert pills */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-600">Health</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-green-500/10 text-green-400' : 'bg-red-600/10 text-red-400'}`}>
            {isActive ? '● Active' : `● Sick — Returns July 1`}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-600">Cert</span>
          {emp.certification_expiry === 'N/A' ? (
            <span className="text-[10px] text-gray-600">N/A</span>
          ) : (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${certBad ? 'bg-red-600/10 text-red-400 animate-pulse' : 'bg-green-500/10 text-green-400'}`}>
              {certBad ? `⚠ ${emp.certification_expiry}` : `✓ ${emp.certification_expiry}`}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-600">Shift</span>
          <span className={`text-[10px] font-mono-data ${emp.shift === 'Redistributed' ? 'text-amber-400' : 'text-gray-400'}`}>{emp.shift}</span>
        </div>
      </div>

      {/* Phone */}
      <div className="pt-2 border-t border-[#1E1E1E]">
        <p className="text-[10px] text-gray-700 font-mono-data">{emp.phone}</p>
      </div>
    </div>
  );
}

export default function Employees() {
  const [employees] = useState(MOCK.employees);
  const [selectedEmp, setSelectedEmp] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [sickResult, setSickResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const depts = [...new Set(employees.map(e => e.department))];

  const handleSickReport = async () => {
    if (!selectedEmp || !symptoms) return;
    setLoading(true);
    const emp = employees.find(e => e.employee_id === selectedEmp);
    const res = await api.sickReport({ employee_id: selectedEmp, symptoms, severity });
    setSickResult(res || {
      employee: emp?.name,
      days_off: severity === 'mild' ? 2 : severity === 'moderate' ? 5 : 7,
      return_date: 'July 1, 2026',
      reasoning: `Given ${severity} symptoms (${symptoms}), GORDÓN recommends rest to prevent kitchen cross-contamination per SF Health Code §4.5.`,
      redistribution: [
        { shift: 'Morning prep', originally: emp?.name, covered_by: 'James Thornton', notes: '1.5hr overlap required' },
        { shift: 'Afternoon station', originally: emp?.name, covered_by: 'Sofia Reyes', notes: 'OT pay applies after 8hrs' },
      ],
    });
    setLoading(false);
  };

  return (
    <div className="px-5 pt-5 page-enter">
      <div className="mb-6">
        <h2 className="section-title">The Brigade</h2>
        <p className="text-xs text-gray-600 mt-1">Hell's Kitchen SF kitchen hierarchy</p>
      </div>

      {/* Employee grid by department */}
      {depts.map(dept => {
        const deptEmps = employees.filter(e => e.department === dept);
        const d = DEPT_COLORS[dept];
        return (
          <div key={dept} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-base">{d.emoji}</span>
              <h3 className={`text-sm font-bold ${d.text} uppercase tracking-wider`}>{dept}</h3>
              <span className="text-[10px] text-gray-600">({deptEmps.length})</span>
              <div className="flex-1 h-px bg-[#1E1E1E] ml-2" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {deptEmps.map(emp => <EmployeeCard key={emp.employee_id} emp={emp} />)}
            </div>
          </div>
        );
      })}

      {/* Sick Report Panel */}
      <div className="card p-5 mb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">🏥</span>
          <h3 className="font-display text-lg font-bold text-white">Sick Report</h3>
        </div>
        <p className="text-xs text-gray-500 mb-5">Report an ill employee — GORDÓN will calculate recovery time and redistribute shifts automatically.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1.5 block">Employee</label>
            <select value={selectedEmp} onChange={e => setSelectedEmp(e.target.value)} className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-[#C9A84C]/40">
              <option value="">Select employee...</option>
              {employees.map(e => <option key={e.employee_id} value={e.employee_id}>{e.name} — {e.role}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1.5 block">Symptoms</label>
            <input type="text" value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="e.g. fever, vomiting, cough" className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 outline-none focus:border-[#C9A84C]/40" />
          </div>
          <div>
            <label className="text-[10px] text-gray-600 uppercase tracking-wider mb-1.5 block">Severity</label>
            <div className="flex gap-2">
              {['mild', 'moderate', 'severe'].map(s => (
                <button key={s} onClick={() => setSeverity(s)} className={`flex-1 py-2.5 rounded-lg text-xs font-semibold capitalize transition-all border ${severity === s ? 'bg-[#C9A84C]/15 border-[#C9A84C]/40 text-[#C9A84C]' : 'border-[#2A2A2A] text-gray-600 hover:border-[#2A2A2A]'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button onClick={handleSickReport} disabled={!selectedEmp || !symptoms || loading} className="btn-gold flex items-center gap-2">
          {loading ? <Loader2 size={14} className="animate-spin" /> : <span>🤒</span>}
          {loading ? "Asking GORDÓN..." : "Get GORDÓN's Recommendation"}
        </button>

        {sickResult && (
          <div className="mt-5 page-enter">
            <div className="p-4 rounded-xl bg-[#C9A84C]/5 border border-[#C9A84C]/15">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#C9A84C]/10">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center">
                  <span className="text-sm">👨‍🍳</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#C9A84C] uppercase tracking-wider">GORDÓN's Assessment</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sickResult.employee} · {sickResult.days_off} days off recommended</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">Days Off</p>
                  <p className="font-mono-data text-2xl font-bold text-[#C9A84C]">{sickResult.days_off}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">Return Date</p>
                  <p className="text-sm font-bold text-white">{sickResult.return_date}</p>
                </div>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed mb-4">{sickResult.reasoning}</p>

              {sickResult.redistribution?.length > 0 && (
                <div>
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">Shift Redistribution</p>
                  <div className="flex flex-col gap-1.5">
                    {sickResult.redistribution.map((r, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-[#0D0D0D] border border-[#1E1E1E] text-xs">
                        <div className="flex justify-between">
                          <span className="text-white font-medium">{r.shift}</span>
                          <span className="text-gray-500">{r.notes}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[11px]">
                          <span className="text-red-400 line-through">{r.originally}</span>
                          <span className="text-gray-600">→</span>
                          <span className="text-green-400">{r.covered_by}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
