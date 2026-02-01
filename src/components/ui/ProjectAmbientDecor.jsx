import React, { useMemo, useState, useEffect } from 'react';

const PendulumLine = ({ x, y, size, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.1,
        pointerEvents: 'none'
    }}>
        <svg width={size} height={size * 1.5} viewBox="0 0 100 150">
            <line x1="50" y1="0" x2="50" y2="100" stroke="#fff" strokeWidth="1" />
            <circle cx="50" cy="110" r="10" fill="#fff" />
            <animateTransform
                attributeName="transform"
                type="rotate"
                from="-30 50 0"
                to="30 50 0"
                dur="4s"
                repeatCount="indefinite"
                values="-30 50 0; 30 50 0; -30 50 0"
                keyTimes="0; 0.5; 1"
                calcMode="spline"
                keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
            />
        </svg>
    </div>
);

const BenzeneRing = ({ x, y, size, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.08,
        animation: `ambient-float 30s infinite linear`,
        animationDelay: `-${delay}s`,
        pointerEvents: 'none'
    }}>
        <svg width={size} height={size} viewBox="0 0 100 100">
            <path d="M50,5 L90,25 L90,75 L50,95 L10,75 L10,25 Z" fill="none" stroke="#6366f1" strokeWidth="2" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="5,3" />
        </svg>
    </div>
);

const WaveFunction = ({ x, y, width, height, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.12,
        pointerEvents: 'none'
    }}>
        <svg width={width} height={height} viewBox="0 0 200 100">
            <path d="M0,50 Q50,0 100,50 T200,50" fill="none" stroke="#22d3ee" strokeWidth="2">
                <animate attributeName="d"
                    values="M0,50 Q50,0 100,50 T200,50; M0,50 Q50,100 100,50 T200,50; M0,50 Q50,0 100,50 T200,50"
                    dur="5s" repeatCount="indefinite" />
            </path>
        </svg>
    </div>
);

const TerminalDiagnostics = () => {
    const [lines, setLines] = useState([]);
    const logs = useMemo(() => [
        "BOOTING_QUANTUM_CORE...",
        "INITIALIZING_PHYSICS_ENGINE",
        "SYNCING_BIOLOGY_REAGENTS",
        "CHEMISTRY_ANALYSIS_ACTIVE",
        "PENDULUM_PERIOD: 2.44s",
        "PHOTOSYNTHESIS_CO2: 442ppm",
        "TITRATION_PH: 7.2",
        "NEURAL_LINK: STABLE",
        "GRAVITY_CALIBRATION: 9.81m/s²",
        "LIGHT_SPEED: 299,792,458m/s",
        "QUANTUM_STATE: SUPERPOSED",
        "ERROR_LOG: NONE",
        "READY_PLAYER_ONE..."
    ], []);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setLines(prev => [...prev.slice(-10), logs[i]]);
            i = (i + 1) % logs.length;
        }, 1500);
        return () => clearInterval(interval);
    }, [logs]);

    return (
        <div style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            fontFamily: 'monospace',
            fontSize: '0.6rem',
            color: '#22d3ee',
            opacity: 0.3,
            textAlign: 'right',
            lineHeight: '1.2',
            pointerEvents: 'none'
        }}>
            {lines.map((line, idx) => <div key={idx}>{line}</div>)}
        </div>
    );
};

const ProjectAmbientDecor = () => {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
            <PendulumLine x={15} y={15} size={60} delay={0} />
            <PendulumLine x={80} y={10} size={50} delay={2} />

            <BenzeneRing x={70} y={60} size={120} delay={0} />
            <BenzeneRing x={10} y={75} size={80} delay={15} />

            <WaveFunction x={40} y={85} width={300} height={100} delay={0} />
            <WaveFunction x={60} y={20} width={200} height={80} delay={2.5} />

            <style>{`
                @keyframes data-flow {
                    0% { transform: translateY(0); opacity: 0; }
                    10% { opacity: 0.5; }
                    90% { opacity: 0.5; }
                    100% { transform: translateY(100vh); opacity: 0; }
                }
            `}</style>

            {/* Random Data nodes */}
            {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} style={{
                    position: 'absolute',
                    width: '2px',
                    height: '2px',
                    background: '#fff',
                    borderRadius: '50%',
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    opacity: Math.random() * 0.3,
                    animation: `ambient-float ${20 + Math.random() * 20}s infinite linear`,
                    animationDelay: `-${Math.random() * 20}s`
                }} />
            ))}

            <TerminalDiagnostics />
        </div>
    );
};

export default ProjectAmbientDecor;
