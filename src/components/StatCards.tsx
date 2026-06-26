import { Fish, Award, Wrench, FileText, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const stats = [
  {
    icon: Fish,
    label: 'Food Items Expiring',
    value: 3,
    sub: 'Next 7 days',
    trend: 'up',
    trendLabel: '+1 from yesterday',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
  },
  {
    icon: Award,
    label: 'Certifications Expiring',
    value: 2,
    sub: 'Next 30 days',
    trend: 'flat',
    trendLabel: 'Unchanged',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
  },
  {
    icon: Wrench,
    label: 'Equipment Overdue',
    value: 1,
    sub: 'Maintenance',
    trend: 'down',
    trendLabel: '-1 resolved',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
  },
  {
    icon: FileText,
    label: 'Licenses Due',
    value: 1,
    sub: 'Renewals pending',
    trend: 'up',
    trendLabel: 'Due in 5 days',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/20',
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 px-6 mt-3">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === 'up' ? TrendingUp : stat.trend === 'down' ? TrendingDown : Minus;
        const trendColor = stat.trend === 'up' ? 'text-red-400' : stat.trend === 'down' ? 'text-green-400' : 'text-gray-500';

        return (
          <div
            key={i}
            className={`stat-card group cursor-default`}
          >
            <div className="flex items-start justify-between">
              <div className={`p-2 rounded-lg ${stat.bgColor} border ${stat.borderColor}`}>
                <Icon size={16} className={stat.color} />
              </div>
              <div className={`flex items-center gap-1 ${trendColor}`}>
                <TrendIcon size={12} />
                <span className="text-[10px] font-medium">{stat.trendLabel}</span>
              </div>
            </div>
            <div className="mt-2">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs font-medium text-gray-300 mt-0.5">{stat.label}</p>
              <p className="text-[11px] text-gray-600 mt-0.5">{stat.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
