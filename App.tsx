
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { KeywordList } from './components/KeywordList';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SourceList } from './components/SourceList';
import { WelcomeMessage } from './components/WelcomeMessage';
import { findKeywordGaps } from './services/geminiService';
import type { GroundingChunk } from './types';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchTopic: string) => {
    if (!searchTopic.trim()) {
      setError('Please enter a topic to search.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setKeywords([]);
    setSources([]);

    try {
      const result = await findKeywordGaps(searchTopic);
      setKeywords(result.keywords);
      setSources(result.sources || []);
    } catch (err: any) {
      console.error('API Error:', err);
      setError(`Failed to fetch keywords. ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col items-center">
        <SearchBar
          topic={topic}
          setTopic={setTopic}
          onSearch={handleSearch}
          isLoading={isLoading}
        />
        {error && (
          <div className="mt-6 w-full max-w-3xl bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg text-center">
            <p>{error}</p>
          </div>
        )}
        <div className="w-full max-w-3xl mt-8">
          {isLoading && <LoadingSpinner />}
          {!isLoading && keywords.length === 0 && !error && <WelcomeMessage />}
          {!isLoading && keywords.length > 0 && (
            <>
              <KeywordList keywords={keywords} />
              <SourceList sources={sources} />
            </>
          )}
        </div>
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Powered by Gemini and Google Search</p>
      </footer>
    </div>
  );
};

export default App;
