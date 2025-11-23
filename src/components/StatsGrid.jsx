import React from 'react';
import { TrendingUp, Activity, Target, Dumbbell } from 'lucide-react';

const stats = [
    { name: 'Batting Power', value: 92, icon: TrendingUp, color: 'text-neon-green', bg: 'bg-neon-green' },
    { name: 'Bowling Precision', value: 88, icon: Target, color: 'text-neon-blue', bg: 'bg-neon-blue' },
    { name: 'Fielding', value: 95, icon: Activity, color: 'text-neon-orange', bg: 'bg-neon-orange' },
    { name: 'Fitness', value: 90, icon: Dumbbell, color: 'text-purple-400', bg: 'bg-purple-400' },
];

const StatsGrid = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, index) => (
                <div key={index} className="glass p-5 rounded-2xl relative overflow-hidden group hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-white/20">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-2.5 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                            <stat.icon size={22} />
                        </div>
                        <span className="text-3xl font-bold text-white font-sans">{stat.value}</span>
                    </div>

                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">{stat.name}</h3>

                    <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className={`h-full ${stat.bg} shadow-[0_0_10px_currentColor] transition-all duration-1000 ease-out`}
                            style={{ width: `${stat.value}%` }}
                        />
                    </div>

                    {/* Hover Glow */}
                    <div className={`absolute -bottom-10 -right-10 w-32 h-32 ${stat.bg} opacity-0 group-hover:opacity-10 blur-[50px] transition-opacity duration-500 pointer-events-none`} />
                </div>
            ))}
        </div>
    );
};

export default StatsGrid;
