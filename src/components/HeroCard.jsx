import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import playerImage from '../assets/player.png';

const HeroCard = () => {
    const cardRef = useRef(null);
    const glowRef = useRef(null);

    useEffect(() => {
        gsap.to(glowRef.current, {
            scale: 1.1,
            opacity: 0.6,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }, []);

    return (
        <div ref={cardRef} className="relative h-[500px] w-full flex items-center justify-center perspective-1000">
            <div className="relative w-full h-full flex items-center justify-center">
                {/* Glow Ring */}
                <div ref={glowRef} className="absolute w-72 h-72 rounded-full bg-neon-green/20 blur-[60px] z-0" />

                {/* Hexagon Frame */}
                <div className="relative z-10 w-80 h-96 transition-transform duration-500 hover:scale-105 group">
                    {/* Outer Border Glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-neon-green to-transparent clip-hexagon opacity-50 blur-sm group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Main Card Content */}
                    <div className="absolute inset-[2px] bg-game-accent clip-hexagon flex items-end justify-center overflow-hidden border border-white/10">
                        <img src={playerImage} alt="Player" className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700" />

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

                        {/* Name Overlay */}
                        <div className="absolute bottom-8 text-center z-20">
                            <h2 className="text-2xl font-bold text-white tracking-widest uppercase drop-shadow-lg">Hardik</h2>
                        </div>
                    </div>
                </div>

                {/* Floating Particles */}
                <div className="absolute top-20 right-10 w-3 h-3 bg-neon-blue rounded-full blur-[1px] animate-float opacity-80" style={{ animationDelay: '0s' }} />
                <div className="absolute bottom-32 left-10 w-2 h-2 bg-neon-orange rounded-full blur-[1px] animate-float opacity-80" style={{ animationDelay: '1.5s' }} />
                <div className="absolute top-40 left-5 w-1.5 h-1.5 bg-white rounded-full blur-[1px] animate-float opacity-60" style={{ animationDelay: '2.5s' }} />
            </div>
        </div>
    );
};

export default HeroCard;
