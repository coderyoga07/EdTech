import React from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { SearchModal } from './components/SearchModal';

function App() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-200 font-sans selection:bg-teal-500/30 selection:text-teal-200">
      <Sidebar />
      <MainContent />
      <SearchModal />
    </div>
  );
}

export default App;
