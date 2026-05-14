import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Trophy, 
  Calendar, 
  Settings, 
  Zap, 
  LayoutGrid,
  Shield,
  Activity,
  Users
} from 'lucide-react';
import { GameCanvas } from './components/GameCanvas';
import { LeaderboardSidebar } from './components/LeaderboardSidebar';

type Tab = 'arcade' | 'tournaments' | 'leaderboard' | 'achievements';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('arcade');
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const games = [
    { id: 'neon-drift', title: 'Neon Drift: Ultra', type: 'Racing', players: '5.4k', color: 'border-pink-500', icon: <Zap className="text-pink-500" /> },
    { id: 'grid-x', title: 'Grid-X Fighter', type: 'Shoot-em-up', players: '2.1k', color: 'border-cyan-500', icon: <LayoutGrid className="text-cyan-500" /> },
    { id: 'cyber-jump', title: 'Cyber Jump', type: 'Platformer', players: '1.8k', color: 'border-yellow-500', icon: <Activity className="text-yellow-500" /> },
    { id: 'stacker', title: 'Stacker Pro', type: 'Puzzle', players: '900', color: 'border-purple-500', icon: <Shield className="text-purple-500" /> },
  ];

  return (
    <div className="flex flex-col h-screen w-screen bg-[#0a0a14] text-gray-100 overflow-hidden font-sans">
      {/* Header */}
      <header className="flex items-center justify-between h-20 border-b-4 border-cyan-500 shadow-[0_4px_20px_rgba(6,182,212,0.3)] px-8 bg-[#12122b] z-50">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setActiveTab('arcade'); setActiveGame(null); }}>
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-violet-600 rounded flex items-center justify-center border-2 border-white shadow-[0_0_15px_rgba(236,72,153,0.5)]">
            <span className="text-2xl font-black italic tracking-tighter text-white">PB</span>
          </div>
          <div>
            <h1 className="text-4xl font-black italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400 uppercase leading-none neon-glow-cyan">
              PixelBattle
            </h1>
            <span className="text-[10px] text-gray-500 font-mono tracking-[0.3em] font-bold">NEXT-GEN RETRO ARCADE</span>
          </div>
        </div>

        <nav className="hidden md:flex gap-10 text-sm font-black uppercase tracking-widest h-full items-center">
          {(['arcade', 'tournaments', 'leaderboard', 'achievements'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative h-full px-2 transition-all duration-300 hover:text-cyan-300 ${
                activeTab === tab ? 'text-cyan-400' : 'text-gray-400'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-400 shadow-[0_-4px_10px_rgba(6,182,212,0.8)]"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-pink-500 text-white px-2 py-0.5 font-black uppercase italic rounded-sm shadow-[0_0_8px_rgba(236,72,153,0.4)]">Level 42</span>
              <span className="text-sm font-black text-white tracking-wide uppercase">CYBER_PUNK_99</span>
            </div>
            <div className="w-32 h-1.5 bg-gray-800 mt-1.5 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 w-[78%]"></div>
            </div>
          </div>
          <div className="group relative">
            <div className="w-14 h-14 border-2 border-pink-500 p-1 cursor-pointer hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#1e1e1e] grid grid-cols-2 gap-0.5 overflow-hidden">
                <div className="bg-pink-500"></div><div className="bg-cyan-500"></div>
                <div className="bg-yellow-500"></div><div className="bg-purple-500"></div>
              </div>
            </div>
            <div className="absolute top-full right-0 mt-2 hidden group-hover:block bg-[#12122b] border-2 border-pink-500 p-2 min-w-40 shadow-2xl z-[100]">
               <button className="w-full text-left text-[10px] font-black uppercase p-2 hover:bg-white/5">Profile Settings</button>
               <button className="w-full text-left text-[10px] font-black uppercase p-2 hover:bg-white/5">My Items</button>
               <div className="border-t border-white/10 my-1"></div>
               <button className="w-full text-left text-[10px] font-black uppercase p-2 hover:bg-pink-500/20 text-pink-400">Logout</button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden p-8 gap-8">
        {/* Sidebar Left (Navigation) */}
        <aside className="w-20 hidden lg:flex flex-col items-center py-4 bg-[#12122b]/50 border-r border-white/5 gap-8">
            <button className="p-3 text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-colors"><Gamepad2 size={24} /></button>
            <button className="p-3 text-gray-500 hover:bg-white/5 rounded-xl transition-colors"><Trophy size={24} /></button>
            <button className="p-3 text-gray-500 hover:bg-white/5 rounded-xl transition-colors"><Calendar size={24} /></button>
            <div className="flex-1"></div>
            <button className="p-3 text-gray-500 hover:bg-white/5 rounded-xl transition-colors"><Settings size={24} /></button>
        </aside>

        {/* Content Area */}
        <section className="flex-1 flex flex-col gap-8 overflow-hidden">
          <AnimatePresence mode="wait">
            {!activeGame ? (
              <motion.div 
                key="arcade-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col gap-8 h-full"
              >
                {/* Hero Banner */}
                <div className="relative h-72 bg-gradient-to-r from-[#1a1a3a] to-[#2a1a4a] border-4 border-pink-500 overflow-hidden group flex-shrink-0">
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-10 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 bg-pink-500 text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(236,72,153,0.6)]">
                      <Zap size={14} className="animate-pulse" /> Live Tournament
                    </div>
                    <h2 className="text-6xl font-black uppercase italic tracking-tighter text-white neon-glow-pink">Neon Drift: Ultra</h2>
                    <p className="text-cyan-300 mt-2 font-bold tracking-widest text-sm uppercase">5,420 Players Active • Prize Pool: 50,000 Credits</p>
                  </div>
                  
                  <div className="absolute top-1/2 -translate-y-1/2 right-10 flex flex-col gap-4 z-10">
                    <button 
                      onClick={() => setActiveGame('neon-drift')}
                      className="bg-yellow-400 text-black px-12 py-4 font-black uppercase italic tracking-[0.2em] border-b-4 border-yellow-700 active:translate-y-1 active:border-b-0 shadow-[0_10px_30px_rgba(234,179,8,0.4)] hover:scale-105 transition-all"
                    >
                      BATTLE NOW
                    </button>
                    <p className="text-[10px] text-yellow-400 font-bold uppercase tracking-widest text-center animate-pulse">Closes in 02:14:55</p>
                  </div>
                </div>

                {/* Game Selection Grid */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 overflow-y-auto pr-4 custom-scrollbar pb-8">
                  {games.map((game) => (
                    <motion.div
                      key={game.id}
                      whileHover={{ scale: 1.02, translateY: -5 }}
                      onClick={() => setActiveGame(game.id)}
                      className={`relative bg-[#12122b] border-2 border-white/5 hover:border-cyan-400 transition-all p-5 cursor-pointer group flex flex-col`}
                    >
                      <div className="aspect-[4/3] bg-[#050510] mb-4 flex items-center justify-center border-b border-white/5 group-hover:bg-[#0a0a14] transition-colors relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 group-hover:opacity-40 transition-opacity bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>
                        <div className="scale-150 transform group-hover:rotate-12 transition-transform duration-500">
                          {game.icon}
                        </div>
                      </div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-black uppercase text-sm tracking-widest text-white group-hover:text-cyan-400 transition-colors">
                          {game.title}
                        </h3>
                        <div className={`w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]`}></div>
                      </div>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{game.type}</span>
                        <div className="flex items-center gap-1">
                          <Users size={12} className="text-cyan-400" />
                          <span className="text-[10px] text-cyan-400 font-mono font-bold">{game.players}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="active-game"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col h-full gap-4"
              >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setActiveGame(null)}
                            className="bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase px-4 py-2 border border-white/10 tracking-widest flex items-center gap-2"
                        >
                            ← Exit Arena
                        </button>
                        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white flex items-center gap-3">
                           {games.find(g => g.id === activeGame)?.title}
                           <span className="text-[10px] font-bold text-cyan-400 border border-cyan-400/30 px-2 py-0.5 normal-case tracking-normal">In Progress</span>
                        </h2>
                    </div>
                    <div className="flex items-center gap-4 bg-[#12122b] px-4 py-2 border border-white/5">
                        <div className="flex items-center gap-2">
                            <Activity size={14} className="text-green-500" />
                            <span className="text-[10px] font-mono text-white tracking-widest">34ms PING</span>
                        </div>
                        <div className="w-px h-4 bg-white/10"></div>
                        <div className="flex items-center gap-2">
                            <Users size={14} className="text-cyan-400" />
                            <span className="text-[10px] font-mono text-white tracking-widest">128 ONLINE</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-full bg-black relative rounded-lg overflow-hidden border-2 border-white/5">
                   <GameCanvas roomId={activeGame || 'lobby'} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Leaderboard Aside */}
        <aside className="w-80 hidden xl:flex flex-col gap-6">
            <LeaderboardSidebar />
        </aside>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-14 bg-[#050510] border-t-2 border-white/5 flex items-center justify-between px-8 text-[10px] font-black tracking-widest uppercase z-[100]">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
            <span className="text-gray-400">Region: <span className="text-white">USA_EAST_05</span></span>
          </div>
          <div className="flex items-center gap-3">
            <Users size={14} className="text-cyan-400" />
            <span className="text-gray-400">Global Warriors: <span className="text-cyan-400 italic">124,501</span></span>
          </div>
        </div>
        
        <div className="flex items-center gap-8 h-full">
           <div className="flex items-center gap-2 text-pink-500 bg-pink-500/10 px-4 h-full border-x border-white/5">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
              <span>Signal: Broadcast Live</span>
           </div>
           <div className="h-full flex items-center px-4 hover:bg-white/5 cursor-pointer transition-colors border-r border-white/5">
                <Calendar size={14} className="text-yellow-400 mr-2" />
                <span className="text-gray-500">Event Ends: <span className="text-yellow-400">14:22:10</span></span>
           </div>
           <span className="text-gray-600">v0.9.1-BETA</span>
        </div>
      </footer>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-30">
          <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-500/10 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-pink-500/10 to-transparent"></div>
          {/* CRT Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%] pt-20"></div>
      </div>
    </div>
  );
}
