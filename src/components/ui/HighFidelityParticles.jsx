import React, { useEffect, useState } from 'react';

const Beaker = () => (
    <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 0 10px #22d3ee)' }}>
        <path d="M20 10 L20 45 Q20 50 25 50 L35 50 Q40 50 40 45 L40 10" fill="none" stroke="#22d3ee" strokeWidth="2" />
        <path d="M20 20 H40" stroke="#22d3ee" strokeWidth="1" opacity="0.3" />
        <path d="M20 30 H40" stroke="#22d3ee" strokeWidth="1" opacity="0.3" />
        <path d="M20 40 H40" stroke="#22d3ee" strokeWidth="1" opacity="0.3" />
        <path d="M20 35 L40 35 L40 45 Q40 50 35 50 L25 50 Q20 50 20 45 Z" fill="#22d3ee" opacity="0.4" />
        <circle cx="25" cy="40" r="2" fill="#fff" opacity="0.6">
            <animate attributeName="cy" from="40" to="35" dur="1s" infinite="repeat" />
        </circle>
    </svg>
);

const Microscope = () => (
    <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 0 10px #8b5cf6)' }}>
        <path d="M15 50 H45 M30 50 V40 M20 40 H40" stroke="#8b5cf6" strokeWidth="2" fill="none" />
        <rect x="25" y="15" width="10" height="25" rx="2" fill="none" stroke="#8b5cf6" strokeWidth="2" />
        <circle cx="30" cy="20" r="4" fill="#8b5cf6" opacity="0.4" />
    </svg>
);

const Molecule = () => (
    <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 0 10px #10b981)' }}>
        <circle cx="30" cy="30" r="8" fill="#10b981" />
        <circle cx="15" cy="15" r="5" fill="#34d399" />
        <circle cx="45" cy="15" r="5" fill="#34d399" />
        <circle cx="30" cy="50" r="5" fill="#34d399" />
        <line x1="30" y1="30" x2="15" y2="15" stroke="#10b981" strokeWidth="2" />
        <line x1="30" y1="30" x2="45" y2="15" stroke="#10b981" strokeWidth="2" />
        <line x1="30" y1="30" x2="30" y2="50" stroke="#10b981" strokeWidth="2" />
    </svg>
);

const DNA = () => (
    <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 0 10px #f43f5e)' }}>
        <path d="M20 10 Q30 30 20 50" stroke="#f43f5e" strokeWidth="2" fill="none" />
        <path d="M40 10 Q30 30 40 50" stroke="#f43f5e" strokeWidth="2" fill="none" opacity="0.5" />
        <line x1="25" y1="20" x2="35" y2="20" stroke="#f43f5e" strokeWidth="2" />
        <line x1="30" y1="30" x2="30" y2="30" stroke="#f43f5e" strokeWidth="2" />
        <line x1="25" y1="40" x2="35" y2="40" stroke="#f43f5e" strokeWidth="2" />
    </svg>
);

const ParticleItem = ({ type, onComplete }) => {
    const [style, setStyle] = useState({
        position: 'absolute',
        left: '50%',
        top: '50%',
        pointerEvents: 'none',
        zIndex: 5,
        opacity: 0,
        transform: 'translate(-50%, -50%) scale(0)'
    });

    useEffect(() => {
        // Random trajectory values passed via CSS variables
        const angle = Math.random() * Math.PI * 2;
        const distance = 250 + Math.random() * 400;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const tr = Math.random() * 720 - 360;

        const animTimer = setTimeout(() => {
            setStyle({
                position: 'absolute',
                left: '50%',
                top: '50%',
                pointerEvents: 'none',
                zIndex: 5,
                animation: 'equipment-pop 2s cubic-bezier(0.15, 0.85, 0.35, 1) forwards',
                '--tw-tx': `${tx}px`,
                '--tw-ty': `${ty}px`,
                '--tw-tr': `${tr}deg`
            });
        }, 50);

        const cleanTimer = setTimeout(onComplete, 2100);
        return () => {
            clearTimeout(animTimer);
            clearTimeout(cleanTimer);
        };
    }, []);

    const components = { beaker: <Beaker />, microscope: <Microscope />, molecule: <Molecule />, dna: <DNA /> };
    return <div style={style}>{components[type]}</div>;
};

const HighFidelityParticles = ({ trigger }) => {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        if (trigger > 0) {
            const types = ['beaker', 'microscope', 'molecule', 'dna'];
            const newParticles = Array.from({ length: 4 }).map((_, i) => ({
                id: Date.now() + i,
                type: types[Math.floor(Math.random() * types.length)]
            }));
            setParticles(prev => [...prev.slice(-30), ...newParticles]);
        }
    }, [trigger]);

    const removeParticle = (id) => {
        setParticles(prev => prev.filter(p => p.id !== id));
    };

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {particles.map(p => (
                <ParticleItem key={p.id} type={p.type} onComplete={() => removeParticle(p.id)} />
            ))}
        </div>
    );
};

export default HighFidelityParticles;
