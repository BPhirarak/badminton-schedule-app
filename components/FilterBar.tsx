import React from 'react';
import { Filters, FilterOptions } from '../types';
import { RefreshCw } from 'lucide-react';

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (newFilters: Filters) => void;
  options: FilterOptions;
  onReset: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange, options, onReset }) => {
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
        <div className="flex flex-col">
          <label htmlFor="date" className="mb-1 text-sm font-medium text-gray-300">วันที่</label>
          <select
            id="date"
            name="date"
            value={filters.date}
            onChange={handleSelectChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-sky-500 focus:border-sky-500 transition"
          >
            <option value="all">ทั้งหมด</option>
            {options.dates.map(date => <option key={date} value={date}>{date}</option>)}
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="category" className="mb-1 text-sm font-medium text-gray-300">ประเภท</label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={handleSelectChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-sky-500 focus:border-sky-500 transition"
          >
            <option value="all">ทั้งหมด</option>
            {options.categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="level" className="mb-1 text-sm font-medium text-gray-300">ระดับชั้น</label>
          <select
            id="level"
            name="level"
            value={filters.level}
            onChange={handleSelectChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-sky-500 focus:border-sky-500 transition"
          >
            <option value="all">ทั้งหมด</option>
            {options.levels.map(level => <option key={level} value={level}>{level}</option>)}
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="round" className="mb-1 text-sm font-medium text-gray-300">รอบการแข่งขัน</label>
          <select
            id="round"
            name="round"
            value={filters.round}
            onChange={handleSelectChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-sky-500 focus:border-sky-500 transition"
          >
            <option value="all">ทั้งหมด</option>
            {options.rounds.map(round => <option key={round} value={round}>{round}</option>)}
          </select>
        </div>
      </div>
      
      <div className="w-full sm:w-auto pt-2 sm:pt-0">
        <button 
          onClick={onReset}
          className="w-full sm:w-auto bg-gray-600 hover:bg-gray-500 text-white font-medium rounded-lg text-sm px-5 py-3 flex items-center justify-center gap-2 transition duration-300 ease-in-out transform hover:scale-105"
        >
          <RefreshCw size={16} />
          <span>ล้าง</span>
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
