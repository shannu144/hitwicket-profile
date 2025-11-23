import React, { useState } from "react";
import HERO_IMG from './assets/hardik_cartoon.png';
import TEAM_IMG from './assets/team.png';
import PLAYER_FACE from './assets/hardik_face.jpg';
import { Edit2, Save, X } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

// Hitwicket-Style Player Profile (Game-Based Theme)

const samplePlayer = {
  name: "Hardik Pandya",
  alias: "The Dynamo",
  level: 41,
  xp: 1850,
  xpForNext: 2200,
  role: "All-Rounder (Finisher)",
  country: "India",
  batting: "Right-hand bat",
  bowling: "Right-arm medium-fast",
  stats: {
    batting: 87,
    bowling: 74,
    fielding: 78,
    clutch: 92,
  },
  skills: {
    batting: [
      { key: "Power Hitting", value: 93 },
      { key: "Finisher Instinct", value: 95 },
      { key: "Short Ball Mastery", value: 80 },
    ],
    bowling: [
      { key: "Back-of-Length Control", value: 70 },
      { key: "Slower Ball Accuracy", value: 78 },
    ],
    mental: [
      { key: "Pressure Handling", value: 88 },
      { key: "Leadership", value: 77 },
    ],
  },
  abilities: [
    {
      name: "Finisher Mode",
      rating: 5,
      desc: "Boosts strike rate in final overs; increases team momentum.",
      unlockedAt: 30,
    },
    {
      name: "Momentum Shifter",
      rating: 4,
      desc: "Gains XP after hitting boundary streaks; small team morale buff.",
      unlockedAt: 20,
    },
    {
      name: "All-Round Synergy",
      rating: 4,
      desc: "Bowling becomes more effective after a strong batting contribution.",
      unlockedAt: 35,
    },
  ],
  careerStats: [
    { format: "Tests", matches: 11, runs: 532, hs: "108", avg: 31.29, sr: 73.88, hundreds: 1, fifties: 4, wickets: 17, econ: 3.38 },
    { format: "ODIs", matches: 94, runs: 1904, hs: "92*", avg: 32.82, sr: 110.89, hundreds: 0, fifties: 11, wickets: 91, econ: 5.60 },
    { format: "T20Is", matches: 120, runs: 1860, hs: "71*", avg: 27.35, sr: 141.01, hundreds: 0, fifties: 5, wickets: 98, econ: 8.22 },
    { format: "IPL", matches: 152, runs: 2749, hs: "91", avg: 28.34, sr: 146.92, hundreds: 0, fifties: 10, wickets: 78, econ: 9.18 },
  ],
};

function ProgressBar({ value, max, className = "" }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className={`w-full bg-black/30 rounded-xl h-4 ${className}`}>
      <div
        className="h-4 rounded-xl bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 shadow-sm transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function SkillBar({ title, value }) {
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <div className="text-sm font-medium">{title}</div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
      <div className="w-full bg-black/30 rounded-full h-3">
        <div
          className="h-3 rounded-full shadow-sm"
          style={{ width: `${value}%`, background: "linear-gradient(90deg,#FFD54A,#FF7A2F)" }}
        />
      </div>
    </div>
  );
}

function AbilityCard({ ability, playerLevel }) {
  const locked = playerLevel < ability.unlockedAt;
  return (
    <div
      className={`relative p-4 rounded-2xl border-2 ${locked ? "border-gray-700" : "border-yellow-400"} bg-gradient-to-tr from-black/60 to-black/30 shadow-lg`}>
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-md bg-black/40 flex items-center justify-center text-2xl">🔥</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-white font-bold">{ability.name}</h4>
            <div className="text-sm text-gray-300">Unlock @ {ability.unlockedAt}</div>
          </div>
          <p className={`text-sm mt-2 ${locked ? "text-gray-400" : "text-gray-200"}`}>{ability.desc}</p>
          <div className="mt-3 flex items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i < ability.rating ? "bg-yellow-400" : "bg-gray-700"}`} />
            ))}
          </div>
        </div>
      </div>
      {locked && (
        <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center">
          <div className="text-sm text-yellow-300">Locked</div>
        </div>
      )}
    </div>
  );
}

function StatsRadar({ stats }) {
  const data = [
    { subject: 'Batting', A: stats.batting, fullMark: 100 },
    { subject: 'Bowling', A: stats.bowling, fullMark: 100 },
    { subject: 'Fielding', A: stats.fielding, fullMark: 100 },
    { subject: 'Clutch', A: stats.clutch, fullMark: 100 },
    { subject: 'Stamina', A: 85, fullMark: 100 },
    { subject: 'Mental', A: 88, fullMark: 100 },
  ];

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#ffffff33" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#FFD54A', fontSize: 12, fontWeight: 'bold' }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Player Stats"
            dataKey="A"
            stroke="#FFD54A"
            strokeWidth={3}
            fill="#FFD54A"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

function SkillNode({ skill, onUnlock, availableXp }) {
  const isUnlocked = skill.status === 'unlocked';
  const isUnlockable = skill.status === 'locked' && availableXp >= skill.cost;

  return (
    <div className={`relative flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${isUnlocked ? 'border-yellow-400 bg-yellow-400/20 shadow-[0_0_15px_rgba(255,213,74,0.3)]' : isUnlockable ? 'border-white/50 bg-white/10 cursor-pointer hover:bg-white/20' : 'border-white/10 bg-black/40 opacity-50 grayscale'}`}
      onClick={() => isUnlockable && onUnlock(skill.id)}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-2 ${isUnlocked ? 'bg-yellow-400 text-black' : 'bg-black/50 text-gray-500'}`}>
        {skill.icon}
      </div>
      <div className="text-center">
        <div className={`font-bold text-sm ${isUnlocked ? 'text-yellow-400' : 'text-gray-300'}`}>{skill.name}</div>
        <div className="text-xs text-gray-400">{skill.cost} XP</div>
      </div>
      {isUnlockable && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
          <span className="text-xs font-bold text-black">+</span>
        </div>
      )}
    </div>
  );
}

function ComparisonModal({ player1, player2, onClose }) {
  const data = [
    { subject: 'Batting', A: player1.stats.batting, B: player2.stats.batting, fullMark: 100 },
    { subject: 'Bowling', A: player1.stats.bowling, B: player2.stats.bowling, fullMark: 100 },
    { subject: 'Fielding', A: player1.stats.fielding, B: player2.stats.fielding, fullMark: 100 },
    { subject: 'Clutch', A: player1.stats.clutch, B: player2.stats.clutch, fullMark: 100 },
    { subject: 'Stamina', A: 85, B: 92, fullMark: 100 },
    { subject: 'Mental', A: 88, B: 95, fullMark: 100 },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-gradient-to-br from-[#071026] to-[#0b0f1a] w-[90%] max-w-4xl rounded-3xl border-2 border-yellow-400/30 p-8 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X size={32} />
        </button>

        <h2 className="text-3xl font-black text-yellow-400 text-center mb-8 uppercase tracking-widest">Player Comparison</h2>

        <div className="grid grid-cols-3 gap-8">
          {/* Player 1 */}
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-2">{player1.name}</div>
            <div className="text-sm text-gray-300 mb-6">Level {player1.level}</div>
            <div className="space-y-4">
              {Object.entries(player1.stats).map(([key, val]) => (
                <div key={key} className="flex justify-between px-8">
                  <span className="uppercase text-gray-400 text-xs font-bold">{key}</span>
                  <span className="font-bold text-white">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Radar Chart */}
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#ffffff33" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'white', fontSize: 10 }} />
                <Radar name={player1.name} dataKey="A" stroke="#FFD54A" strokeWidth={2} fill="#FFD54A" fillOpacity={0.3} />
                <Radar name={player2.name} dataKey="B" stroke="#00d2be" strokeWidth={2} fill="#00d2be" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-xs text-yellow-400 font-bold"><div className="w-3 h-3 bg-yellow-400 rounded-full"></div> {player1.name}</div>
              <div className="flex items-center gap-2 text-xs text-cyan-400 font-bold"><div className="w-3 h-3 bg-cyan-400 rounded-full"></div> {player2.name}</div>
            </div>
          </div>

          {/* Player 2 */}
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-2">{player2.name}</div>
            <div className="text-sm text-gray-300 mb-6">Level {player2.level}</div>
            <div className="space-y-4">
              {Object.entries(player2.stats).map(([key, val]) => (
                <div key={key} className="flex justify-between px-8">
                  <span className="uppercase text-gray-400 text-xs font-bold">{key}</span>
                  <span className="font-bold text-white">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [p, setP] = useState(samplePlayer);
  const [isEditing, setIsEditing] = useState(false);
  const [tempP, setTempP] = useState(samplePlayer);
  const [showComparison, setShowComparison] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [skillTree, setSkillTree] = useState([
    { id: 1, name: 'Power Hitting', cost: 500, status: 'unlocked', icon: '🏏' },
    { id: 2, name: 'Finisher Mode', cost: 800, status: 'locked', icon: '🔥' },
    { id: 3, name: 'Captaincy', cost: 1200, status: 'locked', icon: '👑' },
  ]);

  const comparisonPlayer = {
    name: "Virat Kohli",
    level: 45,
    stats: { batting: 96, bowling: 40, fielding: 92, clutch: 98 }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setTempP(p);
    } else {
      setTempP(p);
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setP(tempP);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setTempP(prev => ({ ...prev, [field]: value }));
  };

  const handleStatChange = (stat, value) => {
    setTempP(prev => ({
      ...prev,
      stats: { ...prev.stats, [stat]: parseInt(value) || 0 }
    }));
  };

  const handleUnlock = (id) => {
    const skill = skillTree.find(s => s.id === id);
    if (skill && p.xp >= skill.cost) {
      setP(prev => ({ ...prev, xp: prev.xp - skill.cost }));
      setSkillTree(prev => prev.map(s => s.id === id ? { ...s, status: 'unlocked' } : s));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071026] to-[#0b0f1a] text-white p-6 font-sans">
      {/* Tab Navigation */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex gap-4 bg-black/30 p-2 rounded-2xl border border-white/5 backdrop-blur-sm animate-fade-in">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold uppercase tracking-wider transition-all ${activeTab === 'overview'
              ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-3 px-6 rounded-xl font-bold uppercase tracking-wider transition-all ${activeTab === 'stats'
              ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
          >
            Stats
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
        {/* Left column: Hero Spotlight / Stats */}
        {activeTab === 'overview' && (
          <div className="col-span-7 bg-gradient-to-tr from-black/50 to-black/30 rounded-3xl p-6 shadow-xl border border-white/5 relative backdrop-blur-sm animate-slide-in-left card-hover glow-on-hover">

            <div className="flex items-center justify-between mb-4">
              <button className="text-sm bg-black/40 px-3 py-2 rounded-lg hover:bg-black/60 transition-colors">← Back</button>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs text-gray-300">LEVEL</div>
                  {isEditing ? (
                    <input
                      type="number"
                      value={tempP.level}
                      onChange={(e) => handleChange('level', parseInt(e.target.value))}
                      className="w-16 bg-black/50 border border-yellow-400/50 rounded px-2 py-1 text-xl font-extrabold text-right focus:outline-none focus:border-yellow-400"
                    />
                  ) : (
                    <div className="text-xl font-extrabold">{p.level}</div>
                  )}
                </div>
                <button
                  onClick={() => setShowComparison(true)}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg text-black font-bold transition-transform button-hover"
                >
                  Compare
                </button>

                {isEditing ? (
                  <>
                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white font-bold transition-colors">
                      <Save size={16} /> Save
                    </button>
                    <button onClick={handleEditToggle} className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-white font-bold transition-colors">
                      <X size={16} /> Cancel
                    </button>
                  </>
                ) : (
                  <button onClick={handleEditToggle} className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white font-bold transition-colors border border-white/10">
                    <Edit2 size={16} /> Edit
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-1/2 relative">
                <div className="absolute -left-8 -top-8 w-56 h-56 rounded-full bg-gradient-to-r from-cyan-400/20 to-yellow-400/10 blur-3xl" />
                <div className="w-full h-[480px] flex items-end justify-center">
                  <div className="relative">
                    <img
                      src={HERO_IMG}
                      alt="hero"
                      className="max-h-[550px] object-contain drop-shadow-2xl scale-110 origin-bottom"
                      style={{
                        mixBlendMode: 'screen',
                        filter: 'brightness(1.1) contrast(1.05)'
                      }}
                    />
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-64 h-6 rounded-full bg-gradient-to-r from-green-400/30 to-yellow-400/20 blur-sm" />
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  {isEditing ? (
                    <div className="space-y-2 mb-4">
                      <input
                        type="text"
                        value={tempP.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full bg-black/50 border border-white/20 rounded px-3 py-2 text-3xl font-extrabold tracking-tight focus:outline-none focus:border-yellow-400"
                      />
                      <input
                        type="text"
                        value={tempP.alias}
                        onChange={(e) => handleChange('alias', e.target.value)}
                        className="w-full bg-black/50 border border-white/20 rounded px-3 py-1 text-sm text-yellow-300 font-semibold focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  ) : (
                    <>
                      <h1 className="text-3xl font-extrabold tracking-tight">{p.name}</h1>
                      <div className="text-sm text-yellow-300 font-semibold">{p.alias}</div>
                    </>
                  )}
                  <div className="mt-3 text-gray-300 text-sm">{p.role} • {p.country}</div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {['batting', 'bowling', 'fielding', 'clutch'].map((stat) => (
                      <div key={stat} className="p-4 rounded-xl bg-black/30 border border-white/5 stat-card-hover">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs text-gray-400 capitalize">{stat === 'clutch' ? 'Clutch Meter' : `${stat} ${stat === 'fielding' ? 'Reflex' : (stat === 'bowling' ? 'Precision' : 'Power')}`}</div>
                            {isEditing ? (
                              <input
                                type="number"
                                min="0" max="100"
                                value={tempP.stats[stat]}
                                onChange={(e) => handleStatChange(stat, e.target.value)}
                                className="w-16 bg-black/50 border border-white/20 rounded px-1 py-0.5 text-xl font-bold focus:outline-none focus:border-yellow-400 mt-1"
                              />
                            ) : (
                              <div className="text-xl font-bold">{p.stats[stat]}</div>
                            )}
                          </div>
                          <div className="w-24">
                            <ProgressBar value={isEditing ? tempP.stats[stat] : p.stats[stat]} max={100} />
                            {isEditing && (
                              <input
                                type="range"
                                min="0" max="100"
                                value={tempP.stats[stat]}
                                onChange={(e) => handleStatChange(stat, e.target.value)}
                                className="w-full mt-2 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs text-gray-400">XP Progress</div>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex-1">
                      <ProgressBar value={isEditing ? tempP.xp : p.xp} max={p.xpForNext} />
                      {isEditing && (
                        <input
                          type="range"
                          min="0" max={p.xpForNext}
                          value={tempP.xp}
                          onChange={(e) => handleChange('xp', parseInt(e.target.value))}
                          className="w-full mt-2 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                        />
                      )}
                    </div>
                    <div className="w-32 text-sm text-gray-300 text-right">
                      {isEditing ? (
                        <input
                          type="number"
                          value={tempP.xp}
                          onChange={(e) => handleChange('xp', parseInt(e.target.value))}
                          className="w-16 bg-black/50 border border-white/20 rounded px-1 py-0.5 text-right focus:outline-none focus:border-yellow-400"
                        />
                      ) : p.xp} / {p.xpForNext}
                    </div>
                  </div>
                  <div className="mt-3 text-sm text-gray-400">
                    {Math.round(((isEditing ? tempP.xp : p.xp) / p.xpForNext) * 100)}% to next level
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="col-span-7 space-y-6 animate-fade-in">
            {/* Performance Analysis */}
            <div className="bg-gradient-to-tr from-black/50 to-black/30 rounded-3xl p-6 shadow-xl border border-white/5 backdrop-blur-sm card-hover">
              <h3 className="text-lg font-bold mb-3">Performance Analysis</h3>
              <div className="bg-black/30 rounded-xl border border-white/5 p-4">
                <StatsRadar stats={isEditing ? tempP.stats : p.stats} />
              </div>
            </div>

            {/* Career Stats Table */}
            <div className="bg-gradient-to-tr from-black/50 to-black/30 rounded-3xl p-6 shadow-xl border border-white/5 backdrop-blur-sm card-hover">
              <h3 className="text-lg font-bold mb-3">Career Stats</h3>
              <div className="bg-black/30 rounded-xl border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-black/40">
                      <tr>
                        <th className="px-4 py-3">Format</th>
                        <th className="px-4 py-3">Mat</th>
                        <th className="px-4 py-3">Runs</th>
                        <th className="px-4 py-3">HS</th>
                        <th className="px-4 py-3">Ave</th>
                        <th className="px-4 py-3">SR</th>
                        <th className="px-4 py-3">100s</th>
                        <th className="px-4 py-3">50s</th>
                        <th className="px-4 py-3">Wkts</th>
                        <th className="px-4 py-3">Econ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {p.careerStats.map((stat, index) => (
                        <tr key={index} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-3 font-bold text-yellow-400">{stat.format}</td>
                          <td className="px-4 py-3">{stat.matches}</td>
                          <td className="px-4 py-3 font-semibold">{stat.runs}</td>
                          <td className="px-4 py-3">{stat.hs}</td>
                          <td className="px-4 py-3">{stat.avg}</td>
                          <td className="px-4 py-3">{stat.sr}</td>
                          <td className="px-4 py-3">{stat.hundreds}</td>
                          <td className="px-4 py-3">{stat.fifties}</td>
                          <td className="px-4 py-3 font-semibold text-cyan-300">{stat.wickets}</td>
                          <td className="px-4 py-3">{stat.econ}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Right column: Details, Skills, Abilities */}
        <div className="col-span-5 flex flex-col gap-6">
          <div className="p-4 rounded-2xl bg-gradient-to-tr from-black/50 to-black/30 border border-white/5 backdrop-blur-sm animate-slide-in-right delay-100 card-hover">
            <div className="flex items-center gap-4">
              <img src={PLAYER_FACE} alt="player face" className="w-20 h-20 object-cover rounded-md" />
              <div>
                <div className="text-sm text-gray-400">Player Details</div>
                <div className="text-lg font-bold">{p.name} • #{7}</div>
                <div className="text-sm text-gray-300 mt-1">{p.batting} • {p.bowling}</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="text-sm text-gray-400">DOB</div>
              <div className="text-sm">1993-10-11</div>
              <div className="text-sm text-gray-400">Height</div>
              <div className="text-sm">179 cm</div>
              <div className="text-sm text-gray-400">Weight</div>
              <div className="text-sm">75 kg</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-tr from-black/50 to-black/30 border border-white/5 backdrop-blur-sm animate-slide-in-right delay-200 card-hover">
            <h4 className="font-bold mb-3">Skills</h4>
            <div className="space-y-3">
              {p.skills.batting.map((s) => (
                <SkillBar key={s.key} title={s.key} value={s.value} />
              ))}

              <div className="mt-2 border-t border-white/5 pt-3">
                {p.skills.bowling.map((s) => (
                  <SkillBar key={s.key} title={s.key} value={s.value} />
                ))}
              </div>

              <div className="mt-2 border-t border-white/5 pt-3">
                {p.skills.mental.map((s) => (
                  <SkillBar key={s.key} title={s.key} value={s.value} />
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-tr from-black/50 to-black/30 border border-white/5 backdrop-blur-sm animate-slide-in-right delay-300 card-hover">
            <h4 className="font-bold mb-3">Abilities</h4>
            <div className="grid grid-cols-1 gap-3">
              {p.abilities.map((a) => (
                <AbilityCard key={a.name} ability={a} playerLevel={p.level} />
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-tr from-black/50 to-black/30 border border-white/5 backdrop-blur-sm animate-slide-in-right delay-400 card-hover">
            <h4 className="font-bold mb-3">Interactive Skill Tree</h4>
            <div className="bg-black/20 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-gray-400">Available XP: <span className="text-yellow-400 font-bold">{p.xp}</span></div>
                <div className="text-xs text-gray-500">Click to unlock skills</div>
              </div>
              <div className="flex gap-4 justify-center relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10"></div>

                {skillTree.map((skill) => (
                  <SkillNode key={skill.id} skill={skill} onUnlock={handleUnlock} availableXp={p.xp} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showComparison && (
        <ComparisonModal
          player1={isEditing ? tempP : p}
          player2={comparisonPlayer}
          onClose={() => setShowComparison(false)}
        />
      )}
    </div>
  );
}
