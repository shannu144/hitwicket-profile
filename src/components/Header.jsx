import React from 'react';
import { Shield, Star, Trophy, Zap } from 'lucide-react';
import teamLogo from '../assets/team.png';

const Header = () => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center p-6 glass rounded-2xl mb-8 relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-neon-green/5 to-transparent pointer-events-none" />
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-blue/20 rounded-full blur-3xl group-hover:bg-neon-blue/30 transition-all duration-700" />

            <div className="flex items-center gap-6 z-10 w-full md:w-auto">
                <div className="relative shrink-0">
                    <div className="w-20 h-20 rounded-full border-2 border-neon-green p-1 shadow-[0_0_15px_rgba(57,255,20,0.3)]">
                        <img src={teamLogo} alt="Team" className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-neon-green to-emerald-600 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-white/20">
                        LVL 42
                    </div>
                </div>

                <div className="flex flex-col">
                    <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wide uppercase font-sans leading-none">
                        Hardik <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue drop-shadow-[0_0_2px_rgba(57,255,20,0.5)]">Pandya</span>
                    </h1>
                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <span className="flex items-center gap-1.5 text-sm text-gray-300 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                            <Shield size={14} className="text-neon-blue" />
                            <span className="font-medium">India</span>
                        </span>
                        <span className="hidden md:block w-1 h-1 bg-gray-500 rounded-full" />
                        <span className="flex items-center gap-1.5 text-sm text-neon-orange font-bold tracking-wider uppercase bg-neon-orange/10 px-2 py-1 rounded-md border border-neon-orange/20">
                            <Zap size={14} /> All-Rounder
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-6 mt-6 md:mt-0 z-10 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
                <div className="flex flex-col items-end">
                    <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Global Rank</span>
                    <span className="text-2xl font-bold text-white flex items-center gap-2">
                        #1 <span className="text-sm font-normal text-neon-green">Top 1%</span>
                    </span>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full animate-pulse-slow"></div>
                    <Trophy className="text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)] relative z-10" size={36} />
                </div>
            </div>
        </div>
    );
};

export default Header;
