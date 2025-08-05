
import React from 'react';
import { Match } from '../types';
import ScheduleRow from './ScheduleRow';
import { SearchX } from 'lucide-react';

interface ScheduleTableProps {
  matches: Match[];
}

const ScheduleTable: React.FC<ScheduleTableProps> = ({ matches }) => {
  if (matches.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-gray-800/50 rounded-xl border border-gray-700">
        <SearchX className="mx-auto h-16 w-16 text-gray-500" />
        <h3 className="mt-4 text-xl font-semibold text-white">ไม่พบผลการแข่งขัน</h3>
        <p className="mt-1 text-gray-400">กรุณาลองเปลี่ยนเงื่อนไขการค้นหา</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-gray-800/50 rounded-xl shadow-lg border border-gray-700">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-800">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">วันที่</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">คู่ที่</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ประเภท</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ระดับชั้น</th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">สนาม</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">รอบ</th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">ทีมสีที่ 1</th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">ทีมสีที่ 2</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {matches.map((match, index) => (
            <ScheduleRow key={`${match.date}-${match.matchNumber}-${index}`} match={match} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleTable;
