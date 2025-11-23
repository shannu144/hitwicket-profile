import React from 'react';
import { Flame, Zap, Wind } from 'lucide-react';

const perks = [
    {
        id: 1,
        name: "Finisher Mode",
        icon: Flame,
        desc: "Boosts strike rate dramatically in the last 6 overs.",
        color: "text-neon-orange",
        border: "group-hover:border-neon-orange/50",
        glow: "group-hover:shadow-[0_0_20px_rgba(255,95,31,0.3)]"
    },
    {
        id: 2,
        name: "All-Round Synergy",
        icon: Zap,
        desc: "Bowling gets stronger when batting contribution increases.",
        color: "text-neon-blue",
        border: "group-hover:border-neon-blue/50",
        glow: "group-hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
    },
    {
        id: 3,
        name: "Momentum Shift",
        icon: Wind,
        desc: "Gains bonus XP after every boundary streak.",
        color: "text-purple-400",
        border: "group-hover:border-purple-400/50",
        glow: "group-hover:shadow-[0_0_20px_rgba(192,132,252,0.3)]"
    }
];

const Perks = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {perks.map((perk) => (
                <div
                    key={perk.id}
                    className={`glass p-6 rounded-2xl relative group transition-all duration-300 border border-white/5 ${perk.border} ${perk.glow} hover:-translate-y-1 cursor-default`}
                >
                    <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 ${perk.color} group-hover:scale-110 transition-transform duration-300`}>
                        <perk.icon size={24} />
                    </div>

                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-white transition-colors">{perk.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">{perk.desc}</p>

                    {/* Corner Accent */}
                    <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
                </div>
            ))}
        </div>
    );
};

export default Perks;
