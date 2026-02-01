import React, { useState, useEffect } from 'react';

const PhysicsPendulum = ({ isRunning, onComplete }) => {
    // State
    const [length, setLength] = useState(1.0); // Length in meters (0.5 to 2.0)
    const [mass, setMass] = useState(1.0); // Mass in kg (0.5 to 5.0)

    const VOLT = "/cartoon_assets/volt.png";

    // Physics Constants
    const g = 9.81;

    // Derived State
    const [period, setPeriod] = useState(0);
    const [angle, setAngle] = useState(0);
    const [feedback, setFeedback] = useState("Move the sliders to see science in action!");
    const [isSwinging, setIsSwinging] = useState(false);

    // Calculate T whenever Length changes
    useEffect(() => {
        const T = 2 * Math.PI * Math.sqrt(length / g);
        setPeriod(T.toFixed(2));
    }, [length]);

    // Handle Animation
    useEffect(() => {
        if (!isRunning) {
            setAngle(Math.PI / 6); // Reset to 30 degrees when stopped
            return;
        }

        let startTime = Date.now();
        let animationFrameId;

        const animate = () => {
            const T = 2 * Math.PI * Math.sqrt(length / g);
            const elapsed = (Date.now() - startTime) / 1000;
            const theta = (Math.PI / 6) * Math.cos((2 * Math.PI * elapsed) / T);

            setAngle(theta);
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isRunning, length]);

    const handleMassChange = (newMass) => {
        setMass(newMass);
        setFeedback("Volt says: Wow! Mass doesn't change the time. Science is magic!");
    };

    const handleLengthChange = (newLength) => {
        setLength(newLength);
        setFeedback("Volt says: Long string, slow swing! Short string, fast swing!");
    };

    const bobRadius = 15 + (mass * 4);
    const stringLengthPx = length * 160;
    const pivot = { x: 200, y: 30 };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px' }}>

            <div style={{
                width: '100%',
                maxWidth: '850px',
                height: '450px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: '#f1f5f9',
                borderRadius: '30px',
                border: '6px solid #000',
                boxShadow: 'inset 0 0 50px rgba(0,0,0,0.05)'
            }}>
                {/* Volt Mascot in Corner */}
                <div className="animate-wiggle" style={{ position: 'absolute', bottom: 10, right: 10, width: '140px', zIndex: 5 }}>
                    <img src={VOLT} alt="Volt" style={{ width: '100%' }} />
                </div>

                <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <radialGradient id="bobGradient" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                            <stop offset="0%" style={{ stopColor: 'var(--color-toy-red)', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#991b1b', stopOpacity: 1 }} />
                        </radialGradient>
                    </defs>

                    {/* Support Beam */}
                    <rect x="100" y={pivot.y - 10} width="200" height="15" rx="5" fill="#475569" stroke="#000" strokeWidth="3" />

                    {/* Pendulum Group */}
                    <g transform={`translate(${pivot.x}, ${pivot.y}) rotate(${angle * (180 / Math.PI)})`}>
                        <line x1="0" y1="0" x2="0" y2={stringLengthPx} stroke="#000" strokeWidth="5" />
                        <line x1="0" y1="0" x2="0" y2={stringLengthPx} stroke="#fff" strokeWidth="2" strokeDasharray="5,5" />

                        <circle cx="0" cy={stringLengthPx} r={bobRadius} fill="url(#bobGradient)" stroke="#000" strokeWidth="4" />
                        {/* Bob Shine */}
                        <circle cx={-bobRadius * 0.3} cy={stringLengthPx - bobRadius * 0.3} r={bobRadius * 0.2} fill="rgba(255,255,255,0.4)" />
                    </g>
                </svg>

                {/* Info Bubbles */}
                <div style={{ position: 'absolute', top: 20, left: 20, textAlign: 'left', zIndex: 10 }}>
                    <div className="cartoon-panel" style={{
                        padding: '10px 20px',
                        backgroundColor: 'var(--color-sunny-yellow)',
                        fontSize: '1.8rem',
                        fontWeight: '900',
                        WebkitTextStroke: '1px #000'
                    }}>
                        TIME: {period}s
                    </div>
                </div>

                <div className="cartoon-panel" style={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    padding: '10px 20px',
                    maxWidth: '220px',
                    fontSize: '1rem',
                    backgroundColor: '#fff',
                    fontWeight: 'bold',
                    color: '#64748b'
                }}>
                    {feedback}
                </div>
            </div>

            {/* Controls */}
            <div className="cartoon-panel" style={{
                padding: '20px 40px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '30px',
                width: '100%',
                maxWidth: '850px',
                margin: '20px 0',
                backgroundColor: '#fff'
            }}>
                <div className="animate-pop">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <label style={{ fontWeight: '900', color: 'var(--color-sky-blue)', WebkitTextStroke: '0.5px #000' }}>📏 STRING LENGTH</label>
                        <span style={{ fontWeight: 900 }}>{length.toFixed(2)}m</span>
                    </div>
                    <input
                        type="range" min="0.5" max="2.0" step="0.1"
                        value={length}
                        style={{ width: '100%', height: '12px', accentColor: 'var(--color-sky-blue)', cursor: 'pointer' }}
                        onChange={(e) => handleLengthChange(Number(e.target.value))}
                    />
                </div>
                <div className="animate-pop">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <label style={{ fontWeight: '900', color: 'var(--color-toy-red)', WebkitTextStroke: '0.5px #000' }}>⚖️ BOB MASS</label>
                        <span style={{ fontWeight: 900 }}>{mass.toFixed(1)}kg</span>
                    </div>
                    <input
                        type="range" min="0.5" max="5.0" step="0.5"
                        value={mass}
                        style={{ width: '100%', height: '12px', accentColor: 'var(--color-toy-red)', cursor: 'pointer' }}
                        onChange={(e) => handleMassChange(Number(e.target.value))}
                    />
                </div>
            </div>

            <button
                className="bouncy-btn"
                onClick={() => onComplete('pass')}
                style={{
                    width: '100%',
                    maxWidth: '850px',
                    marginBottom: '20px',
                    background: 'var(--color-toxic-green)',
                    fontSize: '1.5rem',
                    padding: '15px'
                }}
            >
                ✅ FINISH MISSION & SAVE DATA
            </button>
        </div>
    );
};

export default PhysicsPendulum;
