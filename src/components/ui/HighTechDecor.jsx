import React, { useMemo } from 'react';

const constants = ['E=mc²', 'F=ma', 'λ=h/p', 'G+μν', 'iħ∂/∂t', 'PV=nRT', 'c', 'G', 'ħ', 'π', 'Φ'];

const DriftingConstant = ({ text, delay }) => {
    const style = useMemo(() => {
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = 20 + Math.random() * 40;
        const size = 0.8 + Math.random() * 0.7;

        return {
            position: 'absolute',
            left: `${left}%`,
            top: `${top}%`,
            opacity: 0.1,
            color: '#94a3b8',
            fontSize: `${size}rem`,
            fontFamily: 'serif',
            fontStyle: 'italic',
            pointerEvents: 'none',
            animation: `ambient-float ${duration}s infinite linear`,
            animationDelay: `-${delay}s`,
            zIndex: 1
        };
    }, [delay]);

    return <div style={style}>{text}</div>;
};

const HighTechDecor = () => {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
            {/* Tactical Grid */}
            <div className="tactical-grid" />

            {/* Circuit Traces (Corners) */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '300px', height: '300px', opacity: 0.3 }}>
                <path className="circuit-trace" d="M0,50 L100,50 L100,150 L200,150" stroke="#8b5cf6" fill="none" strokeWidth="1" />
                <circle cx="200" cy="150" r="3" fill="#8b5cf6" />
            </svg>

            <svg style={{ position: 'absolute', bottom: 0, right: 0, width: '300px', height: '300px', opacity: 0.3, transform: 'rotate(180deg)' }}>
                <path className="circuit-trace" d="M0,50 L100,50 L100,150 L200,150" stroke="#22d3ee" fill="none" strokeWidth="1" />
                <circle cx="200" cy="150" r="3" fill="#22d3ee" />
            </svg>

            {/* Floating Scientific Constants */}
            {constants.map((c, i) => (
                <DriftingConstant key={i} text={c} delay={i * 2.5} />
            ))}
        </div>
    );
};

export default HighTechDecor;
