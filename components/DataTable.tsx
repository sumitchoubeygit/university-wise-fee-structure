
import React, { useState } from 'react';
import { FeeRecord } from '../types';

interface DataTableProps {
  data: FeeRecord[];
  onRowClick: (record: FeeRecord) => void;
  onCompareToggle: (record: FeeRecord) => void;
  comparisonList: FeeRecord[];
}

const DataTable: React.FC<DataTableProps> = ({ data, onRowClick, onCompareToggle, comparisonList }) => {
  const [sortKey, setSortKey] = useState<keyof FeeRecord>('university');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: keyof FeeRecord) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["University,Course,Full Fees,Final Payable,Loan Partner"].join(",") + "\n"
      + data.map(r => `${r.university},${r.course},${r.fullFees},${r.finalFeesPayable},${r.loanPartner || 'None'}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "edufinance_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sortedData = [...data].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (valA === null) return 1;
    if (valB === null) return -1;
    
    if (typeof valA === 'string' && typeof valB === 'string') {
      return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortDir === 'asc' ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
  });

  const columns: { label: string; key: keyof FeeRecord; format?: (v: any) => string; tooltip?: string }[] = [
    { label: 'University', key: 'university' },
    { label: 'Course', key: 'course' },
    { label: 'Fee Type', key: 'feeType' },
    { label: 'Payment Type', key: 'paymentType' },
    { label: 'Loan Partner', key: 'loanPartner' },
    { label: 'Full Fees', key: 'fullFees', format: (v) => `₹${v.toLocaleString()}` },
    { label: 'Final Payable', key: 'finalFeesPayable', format: (v) => `₹${v.toLocaleString()}`, tooltip: 'Amount student pays after all discounts' },
    { label: 'Loan %', key: 'loanPercentage', format: (v) => v ? `${v}%` : '-', tooltip: 'Maximum financed percentage available' },
  ];

  return (
    <div className="relative">
      <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Fee Structures ({data.length})</h3>
        <div className="flex gap-2">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors border border-slate-200"
          >
            <i className="fas fa-file-export"></i> Export CSV
          </button>
        </div>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200">
              <th className="px-6 py-4 w-12 text-xs font-bold text-slate-400">Compare</th>
              {columns.map(col => (
                <th 
                  key={col.key} 
                  className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-900 transition-colors group relative"
                  onClick={() => handleSort(col.key)}
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    {sortKey === col.key && (
                      <i className={`fas fa-sort-${sortDir === 'asc' ? 'up' : 'down'} text-indigo-500`}></i>
                    )}
                    {col.tooltip && (
                      <div className="group-hover:block hidden absolute bottom-full left-0 mb-2 w-48 bg-slate-900 text-white text-[10px] font-normal p-2 rounded shadow-xl z-50 normal-case">
                        {col.tooltip}
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((record) => (
              <tr 
                key={record.id} 
                className="border-b border-slate-100 hover:bg-indigo-50/30 transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                  <input 
                    type="checkbox" 
                    checked={comparisonList.some(r => r.id === record.id)}
                    onChange={() => onCompareToggle(record)}
                    className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                </td>
                <td className="px-6 py-4" onClick={() => onRowClick(record)}>
                  <p className="text-sm font-semibold text-slate-900">{record.university}</p>
                </td>
                <td className="px-6 py-4" onClick={() => onRowClick(record)}>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase">
                    {record.course}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600" onClick={() => onRowClick(record)}>{record.feeType}</td>
                <td className="px-6 py-4 text-sm text-slate-600" onClick={() => onRowClick(record)}>{record.paymentType}</td>
                <td className="px-6 py-4" onClick={() => onRowClick(record)}>
                  {record.loanPartner ? (
                    <span className="flex items-center gap-2 text-sm text-amber-600 font-medium">
                      <i className="fas fa-shield-alt text-xs"></i>
                      {record.loanPartner}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400 italic">No Partner</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900" onClick={() => onRowClick(record)}>₹{record.fullFees.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm font-bold text-emerald-600" onClick={() => onRowClick(record)}>₹{record.finalFeesPayable.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-slate-600" onClick={() => onRowClick(record)}>{record.loanPercentage ? `${record.loanPercentage}%` : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {sortedData.length === 0 && (
          <div className="py-20 text-center">
            <i className="fas fa-search-minus text-4xl text-slate-200 mb-4"></i>
            <p className="text-slate-500 font-medium">No results found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataTable;
