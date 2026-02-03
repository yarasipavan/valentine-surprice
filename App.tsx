
import React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './components/Home';
import ValentinePage from './components/ValentinePage';
import SuccessPage from './components/SuccessPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-[#fff5f5] selection:bg-pink-200">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/valentine/:name" element={<ValentinePage />} />
          <Route path="/success/:name" element={<SuccessPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        {/* Footer/Link to create own surprise */}
        <footer className="fixed bottom-6 text-center w-full px-4">
           <Link 
            to="/" 
            className="inline-block text-pink-400 hover:text-pink-600 transition-all text-sm font-bold opacity-80 hover:opacity-100 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-pink-100"
          >
            Want to try with your Valentine's name? <span className="underline ml-1">Click here!</span>
          </Link>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
