import React from 'react';

interface ProgressBarProps {
  currentPage: number;
  totalPages: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentPage,
  totalPages,
}) => {
  const progress = ((currentPage + 1) / totalPages) * 100;

  return (
    <div className='w-full bg-gray-200 rounded-full h-1.5 mb-4'>
      <div
        className='bg-lime-500 h-1.5 rounded-full transition-all duration-300 ease-out'
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};
