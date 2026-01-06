
import React from 'react';
import { Discipline } from '../types';

interface ImageDisplayProps {
  imageUrl: string;
  discipline: Discipline;
  small?: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, discipline, small = false }) => {
  return (
    <div className={`relative rounded-2xl overflow-hidden bg-slate-100 shadow-inner ${small ? 'h-48' : 'h-80 md:h-[400px]'}`}>
      <img 
        src={imageUrl} 
        alt={`Educational image for ${discipline}`} 
        className="w-full h-full object-cover"
      />
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 bg-white/90 backdrop-blur text-indigo-700 text-xs font-bold rounded-full shadow-sm uppercase tracking-wider">
          {discipline} Topic
        </span>
      </div>
    </div>
  );
};
