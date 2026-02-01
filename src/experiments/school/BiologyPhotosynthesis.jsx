import React, { useState, useEffect } from 'react';

const BiologyPhotosynthesis = ({ isRunning, onComplete }) => {
    // Parameters: 0-100
    const [light, setLight] = useState(50);
    const [water, setWater] = useState(50);
    const [co2, setCo2] = useState(50);

    const BIO_BUNNY = "/cartoon_assets/bio_bunny.png";

    // Simulation State
    const [plantHealth, setPlantHealth] = useState(50);
    const [growthStage, setGrowthStage] = useState(1);
    const [status, setStatus] = useState('Idle');
    const [feedback, setFeedback] = useState('Welcome! Adjust the sliders to help our plant grow!');

    const OPTIMAL = { min: 40, max: 70 };

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setPlantHealth(prev => {
                let change = 0;
                let reasons = [];

                if (light < OPTIMAL.min) { change -= 2; reasons.push("More light please!"); }
                else if (light > OPTIMAL.max) { change -= 3; reasons.push("Too much sun!"); }
                else { change += 2; }

                if (water < OPTIMAL.min) { change -= 2; reasons.push("Thirsty plant!"); }
                else if (water > OPTIMAL.max) { change -= 3; reasons.push("Too much water!"); }
                else { change += 2; }

                if (co2 < OPTIMAL.min) { change -= 1; reasons.push("Need more CO2!"); }
                else if (co2 > OPTIMAL.max) { change -= 1; reasons.push("Air is stale!"); }
                else { change += 1; }

                const newHealth = Math.max(0, Math.min(100, prev + change));

                if (newHealth <= 0) {
                    setStatus('Dead');
                    setFeedback(`Bio-Bunny says: Oh no! The plant needs ${reasons[0] || 'better care'}!`);
                } else if (newHealth >= 100) {
                    setStatus('Success');
                    setFeedback("Bio-Bunny says: Amazing! A perfect Science achievement!");
                } else if (change < 0) {
                    setStatus('Wilting');
                    setFeedback(`Warning: ${reasons.join(' & ')}`);
                } else {
                    setStatus('Growing');
                    setFeedback('Bio-Bunny says: Keep it up! It\'s growing beautifully!');
                }

                return newHealth;
            });

            setGrowthStage(prev => {
                if (plantHealth > 80) return Math.min(5, prev + 0.1);
                if (plantHealth < 30) return Math.max(1, prev - 0.1);
                return prev;
            });

        }, 500);

        return () => clearInterval(interval);
    }, [isRunning, light, water, co2, plantHealth]);

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '10px' }}>

            <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '30px', background: '#ecfdf5', borderRadius: '30px', border: '6px solid #000', overflow: 'hidden' }}>

                {/* Bubbly Sun */}
                <div style={{
                    position: 'absolute', top: '20px', right: '30px',
                    width: '60px', height: '60px', borderRadius: '50%',
                    background: 'var(--color-sunny-yellow)',
                    border: '4px solid #000',
                    boxShadow: `0 0 ${20 + light / 2}px var(--color-sunny-yellow)`,
                    opacity: 0.5 + (light / 100) * 0.5,
                    zIndex: 2,
                    animation: isRunning ? 'pulse-glow 2s infinite' : 'none'
                }}>
                    <div style={{ position: 'absolute', top: '15px', left: '12px', width: '8px', height: '8px', background: '#fff', borderRadius: '50%' }}></div>
                </div>

                {/* Bio-Bunny Mascot */}
                <div className="animate-wiggle" style={{ position: 'absolute', bottom: 10, left: 10, width: '130px', zIndex: 10 }}>
                    <img src={BIO_BUNNY} alt="Bio Bunny" style={{ width: '100%' }} />
                </div>

                {/* Plant Character */}
                <div style={{
                    width: '300px',
                    height: '350px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    zIndex: 5,
                    position: 'relative',
                    animation: isRunning && status === 'Growing' ? 'plant-bounce 2s ease-in-out infinite' : 'none',
                    transform: `scale(${0.7 + (growthStage * 0.15)})`,
                    transition: 'all 0.5s var(--transition-bouncy)'
                }}>
                    <svg width="240" height="300" viewBox="0 0 240 300" style={{ filter: status === 'Dead' ? 'grayscale(0.8) brightness(0.6)' : 'none' }}>
                        {/* Pot */}
                        <path d="M70,220 L170,220 L160,280 L80,280 Z" fill="var(--color-toy-red)" stroke="#000" strokeWidth="6" />
                        <rect x="65" y="210" width="110" height="15" rx="5" fill="var(--color-toy-red)" stroke="#000" strokeWidth="6" />

                        {/* Stem */}
                        <path
                            d="M120,210 Q120,150 120,100"
                            stroke="var(--color-toxic-green)"
                            strokeWidth="14"
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray={status === 'Dead' ? '10,5' : 'none'}
                        />

                        {/* Leaves */}
                        <g style={{ transformOrigin: '120px 210px' }}>
                            <path d="M120,180 Q80,180 60,150 Q80,120 120,170" fill="var(--color-toxic-green)" stroke="#000" strokeWidth="4" />
                            <path d="M120,180 Q160,180 180,150 Q160,120 120,170" fill="var(--color-toxic-green)" stroke="#000" strokeWidth="4" />
                            {growthStage > 2 && <path d="M120,140 Q70,140 50,110 Q70,80 120,130" fill="var(--color-toxic-green)" stroke="#000" strokeWidth="4" />}
                            {growthStage > 2 && <path d="M120,140 Q170,140 190,110 Q170,80 120,130" fill="var(--color-toxic-green)" stroke="#000" strokeWidth="4" />}
                        </g>

                        {/* Face */}
                        <g transform="translate(120, 155)" style={{ display: status === 'Dead' ? 'none' : 'block' }}>
                            <circle cx="-15" cy="0" r="6" fill="#000" />
                            <circle cx="15" cy="0" r="6" fill="#000" />
                            <circle cx="-18" cy="-2" r="2" fill="#fff" />
                            <circle cx="12" cy="-2" r="2" fill="#fff" />
                            <path d="M-8,12 Q0,20 8,12" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
                        </g>
                    </svg>
                </div>

                {/* Water Level */}
                <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: `${water / 3}%`,
                    background: 'rgba(56, 189, 248, 0.4)',
                    borderTop: '4px solid var(--color-sky-blue)',
                    transition: 'height 0.8s var(--transition-bouncy)',
                    zIndex: 1
                }}></div>

                {/* HUD */}
                <div className="cartoon-panel" style={{ position: 'absolute', top: 20, left: 20, padding: '15px 20px', minWidth: '220px', backgroundColor: '#fff', zIndex: 10 }}>
                    <div style={{ color: '#64748b', fontWeight: '900', fontSize: '0.8rem', marginBottom: '8px' }}>PLANT VITALITY</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--color-toxic-green)', WebkitTextStroke: '0.5px #000' }}>{Math.round(plantHealth)}%</div>
                    <div style={{ color: 'var(--color-ink-black)', fontWeight: 'bold', fontSize: '0.9rem', marginTop: '5px' }}>
                        {feedback}
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="cartoon-panel" style={{ padding: '20px 30px', display: 'flex', gap: '20px', justifyContent: 'center', margin: '15px 0', backgroundColor: '#fff' }}>
                <div style={{ flex: 1 }} className="animate-pop">
                    <label style={{ fontWeight: '900', color: 'var(--color-sunny-yellow)', display: 'block', marginBottom: '5px', WebkitTextStroke: '0.5px #000' }}>☀️ LIGHT</label>
                    <input
                        type="range" min="0" max="100" value={light}
                        style={{ width: '100%', accentColor: 'var(--color-sunny-yellow)', height: '10px' }}
                        onChange={(e) => setLight(Number(e.target.value))}
                    />
                </div>
                <div style={{ flex: 1 }} className="animate-pop">
                    <label style={{ fontWeight: '900', color: 'var(--color-sky-blue)', display: 'block', marginBottom: '5px', WebkitTextStroke: '0.5px #000' }}>💧 WATER</label>
                    <input
                        type="range" min="0" max="100" value={water}
                        style={{ width: '100%', accentColor: 'var(--color-sky-blue)', height: '10px' }}
                        onChange={(e) => setWater(Number(e.target.value))}
                    />
                </div>
                <div style={{ flex: 1 }} className="animate-pop">
                    <label style={{ fontWeight: '900', color: 'var(--color-electric-purple)', display: 'block', marginBottom: '5px', WebkitTextStroke: '0.5px #000' }}>🌫️ CO₂</label>
                    <input
                        type="range" min="0" max="100" value={co2}
                        style={{ width: '100%', accentColor: 'var(--color-electric-purple)', height: '10px' }}
                        onChange={(e) => setCo2(Number(e.target.value))}
                    />
                </div>
            </div>

            <button
                className="bouncy-btn"
                onClick={() => onComplete(plantHealth >= 80 ? 'pass' : 'fail')}
                style={{
                    width: '100%',
                    maxWidth: '850px',
                    margin: '0 auto 10px auto',
                    padding: '15px',
                    fontSize: '1.5rem',
                    background: plantHealth >= 80 ? 'var(--color-toxic-green)' : '#94a3b8'
                }}
            >
                {plantHealth >= 80 ? '🌻 HARVEST SUCCESS & EXIT' : '🚪 EXIT GARDEN'}
            </button>
            <style>{`
                @keyframes pulse-glow {
                    0%, 100% { transform: scale(1); opacity: 0.8; }
                    50% { transform: scale(1.1); opacity: 1; }
                }
                @keyframes plant-bounce {
                    0%, 100% { transform: scale(1) translateY(0); }
                    50% { transform: scale(1.02) translateY(-5px); }
                }
            `}</style>
        </div>
    );
};

export default BiologyPhotosynthesis;
