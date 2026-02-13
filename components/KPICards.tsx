
import React from 'react';
import { KPIStats } from '../types';

interface KPICardsProps {
  stats: KPIStats;
  onCardClick?: (label: string) => void;
}

const KPICards: React.FC<KPICardsProps> = ({ stats, onCardClick }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const cards = [
    { 
      label: 'Universities', 
      value: stats.totalUniversities, 
      icon: 'fa-university', 
      color: 'bg-blue-50 text-blue-600',
      tooltip: 'Number of unique universities listed in the current view.'
    },
    { 
      label: 'Active Courses', 
      value: stats.totalCourses, 
      icon: 'fa-graduation-cap', 
      color: 'bg-indigo-50 text-indigo-600',
      tooltip: 'Total number of academic programs available for enrollment.'
    },
    { 
      label: 'Avg. Course Fee', 
      value: formatCurrency(stats.avgCourseFee), 
      icon: 'fa-money-bill-wave', 
      color: 'bg-emerald-50 text-emerald-600',
      tooltip: 'The average sticker price (Gross Fee) across all selected courses.'
    },
    { 
      label: 'Avg. Net Payable', 
      value: formatCurrency(stats.avgFinalPayable), 
      icon: 'fa-wallet', 
      color: 'bg-violet-50 text-violet-600',
      tooltip: 'What students actually pay on average after all scholarship/domicile discounts are applied.'
    },
    { 
      label: 'Courses with Loans', 
      value: `${stats.loanCoverage.toFixed(1)}%`, 
      icon: 'fa-hand-holding-usd', 
      color: 'bg-amber-50 text-amber-600',
      tooltip: 'Click to see exactly which courses have loan financing available from partners like Fibe or Avanse.'
    },
    { 
      label: 'Projected Comm.', 
      value: formatCurrency(stats.totalCommissionableFees * 0.15), 
      icon: 'fa-chart-line', 
      color: 'bg-rose-50 text-rose-600', 
      sub: 'Est. 15% Agency Cut',
      tooltip: 'The estimated revenue the university pays the agency (15% of commissionable fee components).'
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card, i) => (
        <div 
          key={i} 
          onClick={() => onCardClick?.(card.label)}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer group relative overflow-hidden"
        >
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-[70] text-center pointer-events-none border border-slate-700">
            {card.tooltip}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
          </div>

          <div className="flex items-center justify-between mb-3 relative z-10">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}>
              <i className={`fas ${card.icon} text-lg`}></i>
            </div>
            <span className="text-[10px] font-bold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
              VIEW LIST <i className="fas fa-arrow-right ml-1"></i>
            </span>
          </div>
          
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest relative z-10">{card.label}</p>
          <div className="flex items-baseline gap-2 mt-1 relative z-10">
            <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">{card.value}</h3>
          </div>
          {card.sub && <p className="text-[10px] text-slate-400 mt-1 relative z-10">{card.sub}</p>}
          
          {/* Subtle background decoration */}
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <i className={`fas ${card.icon} text-6xl`}></i>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
