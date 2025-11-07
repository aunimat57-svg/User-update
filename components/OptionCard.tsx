
import React from 'react';

interface OptionCardProps {
  text: string;
  onClick: () => void;
  index: number;
}

const OptionCard: React.FC<OptionCardProps> = ({ text, onClick, index }) => {
  return (
    <div
      onClick={onClick}
      className="bg-purple-50 text-purple-800 p-4 mt-2 rounded-lg cursor-pointer border-2 border-purple-200 hover:bg-purple-100 hover:border-purple-400 transition-all duration-200"
    >
      <span className="font-semibold mr-2">{index + 1}.</span>
      {text}
    </div>
  );
};

export default OptionCard;
