
import React from 'react';

interface KeywordListProps {
  keywords: string[];
}

export const KeywordList: React.FC<KeywordListProps> = ({ keywords }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">Identified Question Gaps</h2>
      <ul className="space-y-3">
        {keywords.map((keyword, index) => (
          <li key={index} className="flex items-start gap-3 p-3 bg-slate-900/50 rounded-md transition-colors hover:bg-slate-800">
            <i className="fa-solid fa-circle-question text-cyan-500 mt-1"></i>
            <span className="text-slate-300">{keyword}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
