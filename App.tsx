
import React, { useState, useMemo } from 'react';
import { rawData } from './data';
import { FilterState, FeeRecord, KPIStats } from './types';
import FilterBar from './components/FilterBar';
import KPICards from './components/KPICards';
import DataTable from './components/DataTable';
import CourseDetail from './components/CourseDetail';
import Analytics from './components/Analytics';
import AIChat from './components/AIChat';
import CourseComparison from './components/CourseComparison';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    university: '',
    course: '',
    loanAvailable: '',
    loanPartner: '',
    paymentType: '',
    domicileCase: '',
    papOptOut: '',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<FeeRecord | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'comparison'>('dashboard');
  const [comparisonList, setComparisonList] = useState<FeeRecord[]>([]);

  const filteredData = useMemo(() => {
    return rawData.filter(record => {
      const matchSearch = Object.values(record).some(val => 
        String(val).toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      const matchUni = !filters.university || record.university === filters.university;
      const matchCourse = !filters.course || record.course === filters.course;
      const matchLoan = !filters.loanAvailable || (filters.loanAvailable === 'Yes' ? !!record.loanPartner : !record.loanPartner);
      const matchPartner = !filters.loanPartner || record.loanPartner === filters.loanPartner;
      const matchPayment = !filters.paymentType || record.paymentType === filters.paymentType;
      const matchDomicile = !filters.domicileCase || record.domicileCase === filters.domicileCase;
      const matchPap = !filters.papOptOut || record.papOptOut === filters.papOptOut;

      return matchSearch && matchUni && matchCourse && matchLoan && matchPartner && matchPayment && matchDomicile && matchPap;
    });
  }, [filters, searchQuery]);

  const kpiStats = useMemo<KPIStats>(() => {
    const unis = new Set(filteredData.map(r => r.university));
    const courses = new Set(filteredData.map(r => r.course));
    const avgFee = filteredData.reduce((acc, r) => acc + r.fullFees, 0) / (filteredData.length || 1);
    const avgPayable = filteredData.reduce((acc, r) => acc + r.finalFeesPayable, 0) / (filteredData.length || 1);
    const loanCoverage = (filteredData.filter(r => !!r.loanPartner).length / (filteredData.length || 1)) * 100;
    const totalComm = filteredData.reduce((acc, r) => acc + r.feesForCommission, 0);

    return {
      totalUniversities: unis.size,
      totalCourses: courses.size,
      avgCourseFee: avgFee,
      avgFinalPayable: avgPayable,
      loanCoverage: loanCoverage,
      totalCommissionableFees: totalComm,
    };
  }, [filteredData]);

  const handleKPIClick = (type: string) => {
    if (activeTab !== 'dashboard') setActiveTab('dashboard');
    
    // Clear all filters first before applying the drill-down
    const baseFilters = {
      university: '',
      course: '',
      loanAvailable: '',
      loanPartner: '',
      paymentType: '',
      domicileCase: '',
      papOptOut: '',
    };

    switch (type) {
      case 'Courses with Loans':
        setFilters({ ...baseFilters, loanAvailable: 'Yes' });
        break;
      case 'Projected Comm.':
        // Drill down to courses where payment involves a loan (common commission trigger)
        setFilters({ ...baseFilters, paymentType: 'Loan' });
        break;
      case 'Universities':
      case 'Active Courses':
      default:
        setFilters(baseFilters);
        break;
    }
  };

  const toggleComparison = (record: FeeRecord) => {
    setComparisonList(prev => {
      if (prev.find(r => r.id === record.id)) {
        return prev.filter(r => r.id !== record.id);
      }
      if (prev.length >= 2) return [prev[1], record];
      return [...prev, record];
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <i className="fas fa-university text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">EduFinance Pro</h1>
            <p className="text-xs text-slate-500 font-medium">Academic & Financial Operations Hub</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'analytics' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Analytics
            </button>
            <button 
              onClick={() => setActiveTab('comparison')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'comparison' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Comparison {comparisonList.length > 0 && <span className="ml-1 bg-indigo-100 text-indigo-600 px-1.5 rounded-full text-[10px]">{comparisonList.length}</span>}
            </button>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900">Finance Team</p>
              <p className="text-xs text-slate-500">Admissions Dept.</p>
            </div>
            <img src="https://picsum.photos/40/40?grayscale" className="w-10 h-10 rounded-full border-2 border-indigo-100" alt="Profile" />
          </div>
        </div>
      </nav>

      <main className="flex-1 p-6 max-w-[1600px] mx-auto w-full">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <FilterBar 
              filters={filters} 
              setFilters={setFilters} 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
            />
            
            <KPICards stats={kpiStats} onCardClick={handleKPIClick} />

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <DataTable 
                data={filteredData} 
                onRowClick={(record) => setSelectedRecord(record)} 
                onCompareToggle={toggleComparison}
                comparisonList={comparisonList}
              />
            </div>
          </div>
        )}
        {activeTab === 'analytics' && <Analytics data={filteredData} />}
        {activeTab === 'comparison' && (
          <CourseComparison 
            records={comparisonList} 
            onRemove={toggleComparison} 
            onGoBack={() => setActiveTab('dashboard')}
          />
        )}
      </main>

      {selectedRecord && (
        <CourseDetail 
          record={selectedRecord} 
          onClose={() => setSelectedRecord(null)} 
        />
      )}

      <AIChat />

      <footer className="bg-white border-t border-slate-200 p-4 text-center text-xs text-slate-400">
        &copy; 2024 EduFinance Pro. All financial calculations are subject to university guidelines.
      </footer>
    </div>
  );
};

export default App;
