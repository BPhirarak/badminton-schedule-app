
import React from 'react';
import { COLOR_MAP } from '../constants';

interface BadgeProps {
  colorName: string;
}

const Badge: React.FC<BadgeProps> = ({ colorName }) => {
  const style = COLOR_MAP[colorName] || { class: 'bg-gray-600 border-gray-400', text: 'text-white' };
  const text = colorName === 'wait' ? 'รอผล' : colorName;

  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full border-2 ${style.class} ${style.text}`}
    >
      {text}
    </span>
  );
};

export default Badge;
