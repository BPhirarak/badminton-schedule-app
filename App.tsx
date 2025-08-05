import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Match, Filters, FilterOptions } from './types';
import { MATCH_DATA } from './data';
import FilterBar from './components/FilterBar';
import ScheduleTable from './components/ScheduleTable';
import { RefreshCw } from 'lucide-react';

const ALL_FILTER = "all";

const App: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    date: ALL_FILTER,
    category: ALL_FILTER,
    level: ALL_FILTER,
    round: ALL_FILTER,
  });
  const [filteredMatches, setFilteredMatches] = useState<Match[]>(MATCH_DATA);

  const filterOptions: FilterOptions = useMemo(() => {
    const dates = [...new Set(MATCH_DATA.map(match => match.date))];
    const categories = [...new Set(MATCH_DATA.map(match => match.category))];
    const levels = [...new Set(MATCH_DATA.map(match => match.level))];
    const rounds = [...new Set(MATCH_DATA.map(match => match.round))];
    return { dates, categories, levels, rounds };
  }, []);

  const applyFilters = useCallback(() => {
    let matches = MATCH_DATA;

    if (filters.date !== ALL_FILTER) {
      matches = matches.filter(match => match.date === filters.date);
    }
    if (filters.category !== ALL_FILTER) {
      matches = matches.filter(match => match.category === filters.category);
    }
    if (filters.level !== ALL_FILTER) {
      matches = matches.filter(match => match.level === filters.level);
    }
    if (filters.round !== ALL_FILTER) {
      matches = matches.filter(match => match.round === filters.round);
    }

    setFilteredMatches(matches);
  }, [filters]);


  useEffect(() => {
    applyFilters();
  }, [applyFilters]);
  
  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const resetFilters = () => {
    setFilters({
      date: ALL_FILTER,
      category: ALL_FILTER,
      level: ALL_FILTER,
      round: ALL_FILTER,
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400"><path d="M12 2a4 4 0 0 0-4 4v.17a3.8 3.8 0 0 1-1.39 3L4 12v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3l-2.6-2.83A3.8 3.8 0 0 1 16 6.17V6a4 4 0 0 0-4-4Z"/><path d="M18.83 12 21 9.83"/><path d="M5.17 12 3 9.83"/><path d="m12 17 4 4"/><path d="m8 21 4-4"/></svg>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                ตารางการแข่งขันแบดมินตัน
              </h1>
          </div>
          <p className="mt-2 text-lg text-gray-400">
            ค้นหาและกรองโปรแกรมการแข่งขันได้อย่างง่ายดาย
          </p>
        </header>

        <main>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 shadow-2xl border border-gray-700 mb-8">
            <FilterBar 
              filters={filters}
              onFilterChange={handleFilterChange}
              options={filterOptions}
              onReset={resetFilters}
            />
          </div>
          <ScheduleTable matches={filteredMatches} />
        </main>
      </div>
       <footer className="text-center mt-12 text-gray-500 text-sm">
        <p>Developed for Badminton Tournament Organization</p>
      </footer>
    </div>
  );
};

export default App;
