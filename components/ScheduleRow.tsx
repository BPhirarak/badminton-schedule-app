
import React from 'react';
import { Match } from '../types';
import Badge from './Badge';

interface ScheduleRowProps {
  match: Match;
}

const ScheduleRow: React.FC<ScheduleRowProps> = ({ match }) => {
  return (
    <tr className="hover:bg-gray-700/50 transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{match.date}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center">{match.matchNumber}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{match.category}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{match.level}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center">{match.court}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{match.round}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center">
        <Badge colorName={match.color1} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center">
        <Badge colorName={match.color2} />
      </td>
    </tr>
  );
};

export default ScheduleRow;
