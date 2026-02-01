import React, { useState, useEffect } from 'react';

const PhysicsPhotoelectric = ({ isRunning, onComplete }) => {
    const [intensity, setIntensity] = useState(50);
    const [frequency, setFrequency] = useState(300); // wavelength in nm (lower is higher freq)
    const [electrons, setElectrons] = useState([]);
    const [message, setMessage] = useState("MISSION: Find the Threshold Frequency to emit electrons!");

    const threshold = 450; // Wavelength threshold (nm) - light must be < 450nm (UV/Blue)

    useEffect(() => {
        let animationFrame;
        if (isRunning && frequency < threshold) {
            const animate = () => {
                if (Math.random() < (intensity / 100)) {
                    const newElectron = {
                        id: Date.now() + Math.random(),
                        x: 150,
                        y: 150,
                        speed: (threshold - frequency) / 50 + 2
                    };
                    setElectrons(prev => [...prev.slice(-20), newElectron]);
                }

                setElectrons(prev => prev.map(e => ({
                    ...e,
                    x: e.x + e.speed,
                    y: e.y + (Math.random() - 0.5) * 2
                })).filter(e => e.x < 400));

                animationFrame = requestAnimationFrame(animate);
            };
            animate();
        } else {
            setElectrons([]);
        }
        return () => cancelAnimationFrame(animationFrame);
    }, [isRunning, frequency, intensity]);

    useEffect(() => {
        if (electrons.length > 10) {
            setMessage("EXCELLENT! Photoelectric effect observed! ⚡");
            if (isRunning) {
                setTimeout(() => onComplete('pass'), 2000);
            }
        } else if (frequency >= threshold) {
            setMessage("The frequency is too LOW (wavelength too high). No electrons emitted!");
        } else {
            setMessage("Great! Now increase INTENSITY to see more electrons.");
        }
    }, [electrons.length, frequency, isRunning]);

    // Color mapping for light beam
    const getLightColor = () => {
        if (frequency > 600) return '#ef4444'; // Red
        if (frequency > 500) return '#facc15'; // Yellow
        if (frequency > 450) return '#22c55e'; // Green
        if (frequency > 400) return '#3b82f6'; // Blue
        return '#a855f7'; // Violet/UV
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>

            <div className="cartoon-panel animate-pop" style={{ padding: '15px 30px', marginBottom: '20px', backgroundColor: '#fff', textAlign: 'center' }}>
                <h3 style={{ color: 'var(--color-ink-black)', fontWeight: '900', margin: 0 }}>{message}</h3>
            </div>

            <div className="cartoon-panel" style={{
                width: '500px',
                height: '350px',
                backgroundColor: '#1e293b',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '30px'
            }}>
                {/* Light Source (Flashlight) */}
                <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
                    <div style={{ fontSize: '3rem', transform: 'rotate(45deg)' }}>🔦</div>
                    {/* Light Beam */}
                    <div style={{
                        position: 'absolute', top: 30, left: 30,
                        width: '400px', height: '100px',
                        background: `linear-gradient(90deg, ${getLightColor()}80, transparent)`,
                        transformOrigin: 'left center',
                        transform: 'rotate(20deg)',
                        clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 60%)',
                        opacity: isRunning ? (intensity / 100) : 0,
                        transition: 'all 0.3s'
                    }} />
                </div>

                {/* Metal Plate */}
                <div style={{
                    position: 'absolute', bottom: '20%', left: '150px',
                    width: '15px', height: '150px',
                    background: '#94a3b8', border: '3px solid #fff',
                    borderRadius: '10px'
                }} />

                {/* Electrons */}
                {electrons.map(e => (
                    <div key={e.id} style={{
                        position: 'absolute',
                        left: e.x,
                        top: e.y,
                        width: '12px',
                        height: '12px',
                        background: 'var(--color-sunny-yellow)',
                        borderRadius: '50%',
                        border: '2px solid #000',
                        boxShadow: '0 0 10px #facc15'
                    }} />
                ))}

                {/* Detector Plate */}
                <div style={{
                    position: 'absolute', top: '10%', right: '40px',
                    width: '30px', height: '80%',
                    background: 'var(--color-toxic-green)', opacity: 0.3,
                    border: '3px dashed #4ade80',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    writingMode: 'vertical-rl',
                    fontWeight: 'bold',
                    fontSize: '0.7rem'
                }}>
                    ELECTRON DETECTOR
                </div>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                <div className="cartoon-panel" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label style={{ fontWeight: '900', fontSize: '0.8rem' }}>INTENSITY</label>
                    <input type="range" min="0" max="100" value={intensity} onChange={(e) => setIntensity(e.target.value)} />
                </div>
                <div className="cartoon-panel" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label style={{ fontWeight: '900', fontSize: '0.8rem' }}>WAVELENGTH (nm)</label>
                    <input type="range" min="200" max="700" value={frequency} onChange={(e) => setFrequency(e.target.value)} />
                    <span style={{ fontWeight: 'bold', fontSize: '0.9rem', color: getLightColor() }}>{frequency}nm</span>
                </div>
            </div>
        </div>
    );
};

export default PhysicsPhotoelectric;
