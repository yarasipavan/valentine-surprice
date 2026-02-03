import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import Proposal from "../asserts/images/love.jpg";

const ValentinePage: React.FC = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [moved, setMoved] = useState(false);
  const [err, setErr] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const move = () => {
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;
    const x = Math.max(20, Math.random() * maxX);
    const y = Math.max(20, Math.random() * maxY);
    setPos({ x, y });
    setMoved(true);
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#fff5f5]">
      <div className="bg-white p-6 pb-10 rounded-3xl shadow-2xl max-w-sm w-full text-center z-10 mx-4 border-4 border-white transition-all">
        <div className="mb-6 rounded-2xl bg-pink-50 flex items-center justify-center min-h-[200px] overflow-hidden">
          {!err ? (
            <img 
              src={Proposal}
              alt="Cute Proposal" 
              className="w-full h-48 object-contain p-2"
              onError={() => setErr(true)} 
            />
          ) : (
            <Heart className="w-20 h-20 text-pink-500 animate-pulse fill-pink-500" />
          )}
        </div>
        <div className="mb-8 px-2">
          <h2 className="text-2xl font-bold text-pink-500 break-words whitespace-normal leading-tight mb-2">
            {name}
          </h2>
          <p className="text-xl font-semibold text-gray-600">will you be my Valentine?</p>
        </div>
        <div className="flex justify-center gap-4 relative h-12">
          <button 
            onClick={() => navigate(`/success/${encodeURIComponent(name || '')}`)} 
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-8 rounded-xl shadow-lg active:scale-95 w-28 transition-colors text-lg"
          >
            Yes
          </button>
          <button 
            ref={btnRef} 
            onMouseEnter={move} 
            onClick={move} 
            style={moved ? { position: 'fixed', left: `${pos.x}px`, top: `${pos.y}px`, transition: '0.15s cubic-bezier(0.34, 1.56, 0.64, 1)', zIndex: 999 } : {}} 
            className="bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold py-2 px-8 rounded-xl w-28 transition-colors text-lg"
          >
            No
          </button>
        </div>
      </div>
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <span className="absolute top-10 left-10 animate-bounce text-2xl">❤️</span>
        <span className="absolute bottom-20 right-10 animate-pulse text-3xl">💖</span>
      </div>
    </div>
  );
};

export default ValentinePage;