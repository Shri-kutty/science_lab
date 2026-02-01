import React, { useState, useEffect } from 'react';

const BiologyPopulation = ({ isRunning, onComplete }) => {
    const [population, setPopulation] = useState(10);
    const [food, setFood] = useState(50);
    const [creatures, setCreatures] = useState([]);
    const [message, setMessage] = useState("MISSION: Reach and maintain a population of 25 for 5 seconds!");
    const [stableTime, setStableTime] = useState(0);

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setPopulation(p => {
                const growth = Math.floor(food / 20);
                const death = Math.floor(p / 10);
                const nextP = Math.max(0, p + growth - death);

                // Update creatures array
                setCreatures(prev => {
                    if (nextP > prev.length) {
                        return [...prev, ...Array(nextP - prev.length).fill(0).map(() => ({
                            id: Math.random(),
                            x: Math.random() * 80 + 10,
                            y: Math.random() * 80 + 10,
                            color: 'var(--color-toxic-green)'
                        }))];
                    } else if (nextP < prev.length) {
                        return prev.slice(0, nextP);
                    }
                    return prev;
                });

                return nextP;
            });

            setFood(f => Math.max(0, f - Math.floor(population / 5)));
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning, food, population]);

    useEffect(() => {
        if (population >= 25) {
            setStableTime(t => t + 1);
        } else {
            setStableTime(0);
        }
    }, [population]);

    useEffect(() => {
        if (stableTime >= 5) {
            setMessage("STABLE POPULATION REACHED! Ecosystem balanced! 🌿");
            if (isRunning) {
                setTimeout(() => onComplete('pass'), 2000);
            }
        } else if (population < 5) {
            setMessage("CRITICAL: Population is dying out! Add more FOOD.");
        } else if (food < 10) {
            setMessage("Warning: Food supply is low!");
        } else if (population >= 25) {
            setMessage(`Maintain population for ${5 - stableTime} more seconds...`);
        } else {
            setMessage("Give them food to grow the population to 25!");
        }
    }, [stableTime, population, food, isRunning]);

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>

            <div className="cartoon-panel animate-pop" style={{ padding: '15px 30px', marginBottom: '20px', backgroundColor: '#fff', textAlign: 'center' }}>
                <h3 style={{ color: 'var(--color-ink-black)', fontWeight: '900', margin: 0 }}>{message}</h3>
            </div>

            <div style={{ position: 'relative', width: '400px', height: '400px' }}>
                {/* Petri Dish */}
                <div className="cartoon-panel" style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.6)',
                    borderWidth: '6px',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: 'inset 0 0 50px rgba(0,0,0,0.05)'
                }}>
                    {creatures.map(c => (
                        <div key={c.id} className="animate-wiggle" style={{
                            position: 'absolute',
                            left: `${c.x}%`,
                            top: `${c.y}%`,
                            width: '20px',
                            height: '20px',
                            background: c.color,
                            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', // Bubbly cell shape
                            border: '2px solid #000',
                            transition: 'all 1s ease-in-out'
                        }} />
                    ))}
                </div>

                {/* Data HUD */}
                <div className="cartoon-panel" style={{ position: 'absolute', top: -10, right: -60, padding: '10px', background: 'var(--color-ink-black)', color: '#fff', border: '3px solid #fff' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>POPULATION</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--color-toxic-green)' }}>{population}</div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', marginTop: '5px' }}>FOOD</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--color-sunny-yellow)' }}>{food}</div>
                </div>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
                <button
                    className="bouncy-btn"
                    onClick={() => setFood(f => f + 20)}
                    disabled={!isRunning}
                    style={{ background: 'var(--color-sunny-yellow)', opacity: isRunning ? 1 : 0.5 }}
                >
                    ADD NUTRIENTS 🍎
                </button>
                <button className="bouncy-btn" onClick={() => { setPopulation(10); setFood(50); setCreatures([]); setStableTime(0); }} style={{ background: '#cbd5e1' }}>
                    RESET
                </button>
            </div>
        </div>
    );
};

export default BiologyPopulation;
