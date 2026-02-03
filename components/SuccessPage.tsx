
import React from 'react';
import { useParams } from 'react-router-dom';
import CelebrationHug from '../asserts/images/peach-goma.gif';

const SuccessPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-8 p-4">
      <div className="flex flex-col items-center animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-romantic text-pink-600 animate-bounce mb-2">
          💖 YAY!!! 💖
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 font-semibold mb-2">
          Best decision ever, {name}! 🥰
        </p>
      </div>

      {/* Polaroid Style Frame */}
      <div className="bg-white p-6 pb-12 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[12px] border-white transform rotate-2 hover:rotate-0 transition-transform duration-500 max-w-sm w-full">
        <div className="bg-gray-50 rounded-md overflow-hidden shadow-inner flex items-center justify-center min-h-[250px]">
          <img 
            src={CelebrationHug} 
            alt="Celebration Hug" 
            className=""
          />
        </div>
        <p className="mt-8 text-4xl font-romantic text-pink-500 font-bold tracking-wide italic">
          I love you! <span className="inline-block animate-pulse">❤️</span>
        </p>
      </div>

      {/* Decorative Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-400 opacity-20 animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * (40 - 15) + 15}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 5}s`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          >
            {['❤️', '💖', '💕', '✨', '🌸', '💘'][Math.floor(Math.random() * 6)]}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
          20% { opacity: 0.3; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default SuccessPage;
