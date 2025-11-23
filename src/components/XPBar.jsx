import React from 'react';

const XPBar = () => {
    const currentXP = 1850;
    const totalXP = 2200;
    const percentage = (currentXP / totalXP) * 100;

    return (
        <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="flex justify-between items-end mb-3">
                <div>
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Level Progress</span>
                    <div className="text-2xl font-bold text-white mt-1 font-sans">
                        {currentXP} <span className="text-gray-500 text-lg">/ {totalXP} XP</span>
                    </div>
                </div>
                <div className="text-neon-green font-bold text-lg">{Math.round(percentage)}%</div>
            </div>

            <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden relative border border-white/5">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:10px_10px]" />

                {/* Fill */}
                <div
                    className="h-full bg-gradient-to-r from-neon-green to-emerald-500 relative shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                >
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-full -translate-x-full animate-shimmer" />
                </div>
            </div>
        </div>
    );
};

export default XPBar;
