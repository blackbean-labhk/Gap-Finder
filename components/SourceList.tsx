
import React from 'react';
import type { GroundingChunk } from '../types';

interface SourceListProps {
  sources: GroundingChunk[];
}

export const SourceList: React.FC<SourceListProps> = ({ sources }) => {
  if (sources.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-lg">
      <h3 className="text-xl font-semibold text-slate-300 mb-4">Sources</h3>
      <ul className="space-y-2">
        {sources.map((source, index) => (
          <li key={index}>
            <a
              href={source.web.uri}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
            >
              <i className="fa-solid fa-link text-slate-500"></i>
              <span className="truncate">{source.web.title || source.web.uri}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
