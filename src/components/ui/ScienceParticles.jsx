import React, { useEffect, useState } from 'react';

const icons = ['⚛️', '🧬', '⚗️', '⚡', '🔋', '🧪', '🌡️', '🔭', '🛰️', '🧠'];

const Particle = ({ id, onComplete }) => {
    const [style, setStyle] = useState({
        position: 'absolute',
        left: '50%',
        top: '50%',
        fontSize: '1.5rem',
        pointerEvents: 'none',
        zIndex: 5,
        opacity: 1,
        transform: 'translate(-50%, -50%) scale(0)'
    });

    const icon = icons[Math.floor(Math.random() * icons.length)];

    useEffect(() => {
        // Random trajectory
        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 200;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const rotation = Math.random() * 360;

        // Animate
        const timer = setTimeout(() => {
            setStyle(prev => ({
                ...prev,
                transition: 'all 0.8s cubic-bezier(0.1, 0.8, 0.3, 1)',
                transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.5) rotate(${rotation}deg)`,
                opacity: 0
            }));
        }, 50);

        const cleanup = setTimeout(onComplete, 900);
        return () => {
            clearTimeout(timer);
            clearTimeout(cleanup);
        };
    }, []);

    return <div style={style}>{icon}</div>;
};

const ScienceParticles = ({ trigger }) => {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        if (trigger > 0) {
            const newParticle = { id: Date.now(), timestamp: Date.now() };
            setParticles(prev => [...prev.slice(-15), newParticle]); // Max 15 particles for performance
        }
    }, [trigger]);

    const removeParticle = (id) => {
        setParticles(prev => prev.filter(p => p.id !== id));
    };

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {particles.map(p => (
                <Particle key={p.id} id={p.id} onComplete={() => removeParticle(p.id)} />
            ))}
        </div>
    );
};

export default ScienceParticles;
