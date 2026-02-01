import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PageState } from './types';
import Page1Intro from './components/Page1Intro';
import Page2Poetry from './components/Page2Poetry';
import Page3Garden from './components/Page3Garden';
import BackgroundAudio from './components/BackgroundAudio';

const App: React.FC = () => {
  const [page, setPage] = useState<PageState>('intro');

  return (
    <main className="relative w-full min-h-screen font-sans selection:bg-rose-200 selection:text-rose-900">
      <BackgroundAudio />
      
      {/* Noise Grain Overlay */}
      <div className="grain" />

      <AnimatePresence mode="wait">
        {page === 'intro' && (
          <Page1Intro key="intro" onNext={() => setPage('poetry')} />
        )}
        {page === 'poetry' && (
          <Page2Poetry key="poetry" onNext={() => setPage('garden')} />
        )}
        {page === 'garden' && (
          <Page3Garden key="garden" />
        )}
      </AnimatePresence>
    </main>
  );
};

export default App;