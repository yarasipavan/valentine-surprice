
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heart, Copy, Check, Share2 } from 'lucide-react';

const Home: React.FC = () => {
  const [name, setName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Reset state if we navigate back to root
  useEffect(() => {
    if (location.pathname === '/') {
      setGeneratedLink('');
      setName('');
    }
  }, [location.pathname]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      const baseUrl = window.location.origin + window.location.pathname;
      const link = `${baseUrl}#/valentine/${encodeURIComponent(name.trim())}`;
      setGeneratedLink(link);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border-4 border-pink-100 flex flex-col items-center space-y-6 transform hover:scale-[1.01] transition-transform">
      <div className="bg-pink-100 p-4 rounded-full">
        <Heart className="w-12 h-12 text-pink-500 fill-pink-500" />
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800">Valentine's Surprise</h1>
      <p className="text-gray-500">Create a cute interactive surprise for your partner!</p>
      
      {!generatedLink ? (
        <form onSubmit={handleGenerate} className="w-full space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your Valentine's name..."
            className="w-full px-6 py-4 rounded-2xl border-2 border-pink-100 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 outline-none transition-all text-lg text-center"
            required
          />
          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-pink-200 transition-all active:scale-95 text-lg flex items-center justify-center gap-2"
          >
            Create Surprise
          </button>
        </form>
      ) : (
        <div className="w-full space-y-4 animate-fadeIn">
          <div className="bg-pink-50 p-4 rounded-2xl border-2 border-dashed border-pink-200">
            <p className="text-sm font-semibold text-pink-600 mb-2 uppercase tracking-wider">Your Shareable Link:</p>
            <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-pink-100">
              <input 
                readOnly 
                value={generatedLink} 
                className="bg-transparent border-none outline-none text-xs text-gray-500 flex-1 px-2"
              />
              <button 
                onClick={copyToClipboard}
                className="p-2 hover:bg-pink-50 rounded-lg transition-colors text-pink-500"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate(`/valentine/${encodeURIComponent(name.trim())}`)}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-2xl shadow-lg transition-all active:scale-95 text-lg"
            >
              Preview Surprise
            </button>
            <button
              onClick={() => {
                setGeneratedLink('');
                setName('');
              }}
              className="text-gray-400 hover:text-gray-600 text-sm font-medium transition-colors"
            >
              Create another one
            </button>
          </div>
          
          <div className="pt-2 flex items-center justify-center gap-2 text-pink-400">
            <Share2 size={16} />
            <span className="text-xs font-semibold">Share this with your Valentine!</span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Home;
