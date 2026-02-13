
import React from 'react';
import { FeeRecord } from '../types';

interface CourseDetailProps {
  record: FeeRecord;
  onClose: () => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ record, onClose }) => {
  const periods = [
    { label: 'Period 1', value: record.period1 },
    { label: 'Period 2', value: record.period2 },
    { label: 'Period 3', value: record.period3 },
    { label: 'Period 4', value: record.period4 },
    { label: 'Period 5', value: record.period5 },
    { label: 'Period 6', value: record.period6 },
  ].filter(p => p.value > 0);

  const formatCurrency = (val: number) => `₹${val.toLocaleString()}`;

  // Estimate commission based on typical fintech rates
  const estCommission = record.feesForCommission * 0.15;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl overflow-y-auto animate-slide-in p-8">
        <div className="flex items-center justify-between mb-8">
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
          <div className="flex gap-2">
            <button className="btn-secondary" title="Export as PDF"><i className="fas fa-file-pdf mr-2"></i> Export</button>
            <button className="btn-primary">Approve Structure</button>
          </div>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase rounded tracking-wider">
              {record.paymentType} • {record.feeType}
            </span>
            {record.loanPartner && (
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase rounded tracking-wider flex items-center gap-1">
                <i className="fas fa-bolt text-[8px]"></i> Finance Ready
              </span>
            )}
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-1">{record.course}</h2>
          <p className="text-lg text-slate-500 font-medium">{record.university}</p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-10">
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 relative group">
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Full Quoted Fees</p>
            <h4 className="text-2xl font-bold text-slate-700">{formatCurrency(record.fullFees)}</h4>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <i className="fas fa-info-circle text-slate-300" title="Standard university brochure fee"></i>
            </div>
          </div>
          <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-100 relative group">
            <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Final Payable</p>
            <h4 className="text-2xl font-bold text-emerald-700">{formatCurrency(record.finalFeesPayable)}</h4>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <i className="fas fa-info-circle text-emerald-300" title="Net amount after discounts & subventions"></i>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown with Insights */}
        <section className="mb-10">
          <h5 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
            <i className="fas fa-calculator text-indigo-500"></i>
            Calculated Components
          </h5>
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-y-3">
                <div className="text-sm text-slate-500">Registration</div>
                <div className="text-sm text-right font-bold text-slate-900">{formatCurrency(record.registrationFees)}</div>
                
                <div className="text-sm text-slate-500">Examination</div>
                <div className="text-sm text-right font-bold text-slate-900">{formatCurrency(record.examinationFees)}</div>
                
                <div className="text-sm text-slate-500">Domicile Discount</div>
                <div className="text-sm text-right font-bold text-rose-500">-{formatCurrency(record.domicileDiscount)}</div>

                <div className="text-sm text-slate-500 flex items-center gap-1">
                  PAP/Subvention 
                  <i className="fas fa-info-circle text-[10px] text-slate-300" title="Pre-Approved Payment or Interest Subvention"></i>
                </div>
                <div className="text-sm text-right font-bold text-rose-500">-{formatCurrency(record.pap)}</div>

                <div className="col-span-2 my-2 border-t border-slate-100"></div>

                <div className="text-sm font-bold text-slate-900">Commissionable Base</div>
                <div className="text-sm text-right font-bold text-indigo-600">{formatCurrency(record.feesForCommission)}</div>
                
                <div className="text-[10px] text-indigo-400 uppercase font-bold">Est. Commission (15%)</div>
                <div className="text-sm text-right font-bold text-indigo-400">{formatCurrency(estCommission)}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h5 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
            <i className="fas fa-stream text-indigo-500"></i>
            Payment Milestones
          </h5>
          <div className="grid grid-cols-2 gap-3">
            {periods.map((p, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{p.label}</p>
                <p className="text-base font-bold text-slate-800">{formatCurrency(p.value)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6 p-6 bg-slate-900 rounded-2xl text-white">
          <h5 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">Financing Partner</h5>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                 <i className="fas fa-hand-holding-usd text-xl text-indigo-300"></i>
              </div>
              <div>
                <p className="text-lg font-bold">{record.loanPartner || 'Self-Funding'}</p>
                <p className="text-xs text-slate-400">Max Financing: {record.loanPercentage ? `${record.loanPercentage}%` : '0%'}</p>
              </div>
            </div>
            {record.loanPartner && (
              <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 rounded-lg text-sm font-bold transition-colors">
                Apply Loan
              </button>
            )}
          </div>
        </section>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .btn-primary {
          @apply px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm;
        }
        .btn-secondary {
          @apply px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors bg-white;
        }
      `}</style>
    </div>
  );
};

export default CourseDetail;
