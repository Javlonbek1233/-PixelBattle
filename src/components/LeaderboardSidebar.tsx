import React from 'react';
import { Trophy, Users, Star, Flame } from 'lucide-react';

export const LeaderboardSidebar: React.FC = () => {
  return (
    <div className="bg-[#12122b] border-2 border-cyan-500 p-4 flex flex-col h-full">
      <h3 className="text-cyan-400 font-black uppercase text-sm tracking-widest mb-4 flex justify-between items-center">
        <span className="flex items-center gap-2">
          <Trophy size={16} /> Global Hall of Fame
        </span>
        <span className="text-[10px] text-gray-500 italic">Live</span>
      </h3>
      
      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
        {[
          { rank: '01', name: 'VOID_WALKER', score: '1,420,500', color: 'border-yellow-400', online: true },
          { rank: '02', name: 'REZZ_MASTER', score: '1,280,100', color: 'border-gray-400', online: true },
          { rank: '03', name: 'GHOST_DOG', score: '1,150,000', color: 'border-orange-600', online: false },
          { rank: '04', name: 'CYBER_PUNK', score: '980,400', color: 'border-transparent', online: true },
          { rank: '05', name: 'PIXEL_QUEEN', score: '820,100', color: 'border-transparent', online: false },
        ].map((player, i) => (
          <div key={i} className={`flex items-center gap-3 p-2 bg-black/40 border-l-4 ${player.color} hover:bg-black/60 transition-colors cursor-pointer`}>
            <span className={`font-black text-lg ${i === 0 ? 'text-yellow-400' : 'text-gray-400'}`}>{player.rank}</span>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-tight">{player.name}</p>
              <p className="text-[10px] text-gray-400 font-mono">{player.score} PTS</p>
            </div>
            <div className={`w-2 h-2 rounded-full ${player.online ? 'bg-green-500 animate-pulse' : 'bg-gray-700'}`}></div>
          </div>
        ))}
      </div>
      
      <button className="mt-4 text-[10px] uppercase font-bold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2 group">
        View All Legends <span className="group-hover:translate-x-1 transition-transform">→</span>
      </button>

      <div className="mt-8 border-t border-gray-800 pt-4">
        <h3 className="text-pink-400 font-black uppercase text-sm tracking-widest mb-4 flex items-center gap-2">
          <Flame size={16} /> Hot Challenges
        </h3>
        <div className="space-y-4">
          <div className="bg-black/20 p-3 border border-pink-500/20">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <Star size={10} className="text-yellow-400" /> Daily Quest
            </p>
            <p className="text-xs font-bold mt-1 uppercase">Survive 5 mins in Grid-X</p>
            <div className="w-full h-1 bg-gray-800 mt-2 rounded-full overflow-hidden">
              <div className="h-full bg-pink-500 w-[60%] shadow-[0_0_8px_rgba(236,72,153,0.5)]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
