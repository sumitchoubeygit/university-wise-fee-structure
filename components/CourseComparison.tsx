
import React from 'react';
import { FeeRecord } from '../types';

interface CourseComparisonProps {
  records: FeeRecord[];
  onRemove: (record: FeeRecord) => void;
  onGoBack: () => void;
}

const CourseComparison: React.FC<CourseComparisonProps> = ({ records, onRemove, onGoBack }) => {
  const formatCurrency = (val: number) => `₹${val.toLocaleString()}`;

  if (records.length === 0) {
    return (
      <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fas fa-columns text-2xl text-slate-400"></i>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No Courses Selected for Comparison</h3>
        <p className="text-slate-500 mb-6 max-w-sm mx-auto">Select up to 2 courses from the dashboard to compare their fee structures side-by-side.</p>
        <button 
          onClick={onGoBack}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const comparisonAttributes = [
    { label: 'University', key: 'university' as keyof FeeRecord },
    { label: 'Course Name', key: 'course' as keyof FeeRecord },
    { label: 'Full Fees', key: 'fullFees' as keyof FeeRecord, isCurrency: true },
    { label: 'Final Payable', key: 'finalFeesPayable' as keyof FeeRecord, isCurrency: true, highlight: true },
    { label: 'Loan Partner', key: 'loanPartner' as keyof FeeRecord },
    { label: 'Loan Financing %', key: 'loanPercentage' as keyof FeeRecord, isPercentage: true },
    { label: 'Registration Fees', key: 'registrationFees' as keyof FeeRecord, isCurrency: true },
    { label: 'Examination Fees', key: 'examinationFees' as keyof FeeRecord, isCurrency: true },
    { label: 'Domicile Discount', key: 'domicileDiscount' as keyof FeeRecord, isCurrency: true },
    { label: 'Subvention %', key: 'subventionPercentage' as keyof FeeRecord, isPercentage: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Side-by-Side Comparison</h2>
          <p className="text-slate-500 text-sm">Reviewing {records.length} selected structures</p>
        </div>
        <button onClick={onGoBack} className="text-indigo-600 font-semibold text-sm hover:underline">
          <i className="fas fa-arrow-left mr-2"></i> Return to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Attribute Labels (Hidden on mobile) */}
        <div className="hidden lg:block space-y-4 pt-44">
          {comparisonAttributes.map(attr => (
            <div key={attr.label} className="h-12 flex items-center border-b border-slate-100 text-slate-500 text-sm font-semibold">
              {attr.label}
            </div>
          ))}
        </div>

        {/* Course Cards */}
        {records.map(record => (
          <div key={record.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col relative group">
            <button 
              onClick={() => onRemove(record)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-all z-10"
            >
              <i className="fas fa-times"></i>
            </button>
            
            <div className="p-8 bg-slate-50 border-b border-slate-100">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{record.paymentType}</span>
              <h4 className="text-xl font-bold text-slate-900 mt-1 line-clamp-1">{record.course}</h4>
              <p className="text-sm text-slate-500 mt-1 line-clamp-1">{record.university}</p>
            </div>

            <div className="p-8 flex-1 space-y-4">
              {comparisonAttributes.map(attr => {
                const value = record[attr.key];
                return (
                  <div key={attr.label} className="h-12 border-b border-slate-50 flex flex-col justify-center">
                    <span className="lg:hidden text-[10px] text-slate-400 uppercase font-bold">{attr.label}</span>
                    <span className={`text-sm font-medium ${attr.highlight ? 'text-emerald-600 font-bold text-base' : 'text-slate-700'}`}>
                      {attr.isCurrency && typeof value === 'number' ? formatCurrency(value) : 
                       attr.isPercentage && value !== null ? `${value}%` :
                       value || '-'}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <div className="p-6 bg-slate-50/50 border-t border-slate-100">
               <div className="flex justify-between items-center mb-4">
                 <span className="text-xs text-slate-500">Loan Partner</span>
                 <span className="text-sm font-bold text-slate-900">{record.loanPartner || 'None'}</span>
               </div>
               <button className="w-full py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                  Apply for this Course
               </button>
            </div>
          </div>
        ))}

        {records.length < 2 && (
          <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-12 text-slate-400 bg-slate-50/30">
            <i className="fas fa-plus-circle text-3xl mb-3"></i>
            <p className="text-sm font-medium">Select another course to compare</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseComparison;
