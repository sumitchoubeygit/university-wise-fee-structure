
import React from 'react';
import { FilterState } from '../types';
import { rawData } from '../data';

interface FilterBarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, setFilters, searchQuery, setSearchQuery }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const getOptions = (key: keyof typeof rawData[0]) => {
    return Array.from(new Set(rawData.map(r => r[key]).filter(Boolean)));
  };

  const handleClear = () => {
    setFilters({
      university: '',
      course: '',
      loanAvailable: '',
      loanPartner: '',
      paymentType: '',
      domicileCase: '',
      papOptOut: '',
    });
    setSearchQuery('');
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text" 
            placeholder="Search university, course, or partner..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm"
          />
        </div>
        <button 
          onClick={handleClear}
          className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
        >
          Clear All Filters
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        <select name="university" value={filters.university} onChange={handleChange} className="filter-select">
          <option value="">University</option>
          {getOptions('university').map(o => <option key={String(o)} value={String(o)}>{String(o)}</option>)}
        </select>
        
        <select name="course" value={filters.course} onChange={handleChange} className="filter-select">
          <option value="">Course</option>
          {getOptions('course').map(o => <option key={String(o)} value={String(o)}>{String(o)}</option>)}
        </select>

        <select name="loanAvailable" value={filters.loanAvailable} onChange={handleChange} className="filter-select">
          <option value="">Loan Available</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <select name="loanPartner" value={filters.loanPartner} onChange={handleChange} className="filter-select">
          <option value="">Loan Partner</option>
          {getOptions('loanPartner').map(o => <option key={String(o)} value={String(o)}>{String(o)}</option>)}
        </select>

        <select name="paymentType" value={filters.paymentType} onChange={handleChange} className="filter-select">
          <option value="">Payment Type</option>
          {getOptions('paymentType').map(o => <option key={String(o)} value={String(o)}>{String(o)}</option>)}
        </select>

        <select name="domicileCase" value={filters.domicileCase} onChange={handleChange} className="filter-select">
          <option value="">Domicile Case</option>
          {getOptions('domicileCase').map(o => <option key={String(o)} value={String(o)}>{String(o)}</option>)}
        </select>

        <select name="papOptOut" value={filters.papOptOut} onChange={handleChange} className="filter-select">
          <option value="">PAP Opt Out</option>
          {getOptions('papOptOut').map(o => <option key={String(o)} value={String(o)}>{String(o)}</option>)}
        </select>
      </div>

      <style jsx>{`
        .filter-select {
          @apply py-2 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer;
        }
      `}</style>
    </div>
  );
};

export default FilterBar;
