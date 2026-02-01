import React, { useMemo, useState, useEffect } from 'react';

const DNAHelix = ({ x, y, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.15,
        animation: `ambient-float 20s infinite linear`,
        animationDelay: `-${delay}s`,
        pointerEvents: 'none'
    }}>
        <svg width="60" height="100" viewBox="0 0 60 100">
            <path d="M20,10 Q40,30 20,50 Q0,70 20,90" fill="none" stroke="#22d3ee" strokeWidth="2" />
            <path d="M40,10 Q20,30 40,50 Q60,70 40,90" fill="none" stroke="#22d3ee" strokeWidth="2" opacity="0.5" />
            {[20, 40, 60, 80].map(h => (
                <line key={h} x1="20" y1={h} x2="40" y2={h} stroke="#22d3ee" strokeWidth="1" />
            ))}
        </svg>
    </div>
);

const HUDCircle = ({ x, y, size, color, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        opacity: 0.2,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none'
    }}>
        <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ animation: `character-bounce 8s infinite linear ease-in-out` }}>
            <circle cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="1" strokeDasharray="10, 5" />
            <circle cx="50" cy="50" r="35" fill="none" stroke={color} strokeWidth="0.5" />
            <path d="M50,5 L50,15 M95,50 L85,50 M50,95 L50,85 M5,50 L15,50" stroke={color} strokeWidth="2" />
            <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="20s" repeatCount="indefinite" />
        </svg>
    </div>
);

const NeuralNetwork = () => (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.1, pointerEvents: 'none' }}>
        <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
        </defs>
        <path d="M10,10 L30,40 L10,80 L60,90 L90,50 L70,10 Z" fill="none" stroke="url(#lineGrad)" strokeWidth="0.5" className="circuit-trace" />
        <path d="M20,20 L80,30 L90,70 L40,80 Z" fill="none" stroke="url(#lineGrad)" strokeWidth="0.5" className="circuit-trace" style={{ animationDelay: '-5s' }} />
        <circle cx="30" cy="40" r="2" fill="#22d3ee" />
        <circle cx="60" cy="90" r="2" fill="#8b5cf6" />
        <circle cx="90" cy="50" r="2" fill="#22d3ee" />
    </svg>
);

const SelectionDecor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1,
            transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
            transition: 'transform 0.1s ease-out'
        }}>
            <NeuralNetwork />
            <DNAHelix x={10} y={20} delay={0} />
            <DNAHelix x={85} y={60} delay={5} />
            <HUDCircle x={25} y={50} size={400} color="#facc15" />
            <HUDCircle x={75} y={50} size={400} color="#8b5cf6" />

            <div style={{
                position: 'absolute',
                top: '15%',
                left: '5%',
                opacity: 0.1,
                color: '#fff',
                fontSize: '0.8rem',
                fontFamily: 'monospace'
            }}>
                SCANNING_USER_BIO...<br />
                LEVEL_ADAPTATION: PENDING
            </div>
        </div>
    );
};

export default SelectionDecor;
