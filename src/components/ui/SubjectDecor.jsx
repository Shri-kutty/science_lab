import React, { useState, useEffect, useMemo } from 'react';

const OrbitingAtom = ({ x, y, size, color }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        opacity: 0.1,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none'
    }}>
        <svg viewBox="0 0 100 100" width="100%" height="100%">
            <circle cx="50" cy="50" r="5" fill={color} />
            <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke={color} strokeWidth="1" transform="rotate(45 50 50)">
                <animateTransform attributeName="transform" type="rotate" from="45 50 50" to="405 50 50" dur="5s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke={color} strokeWidth="1" transform="rotate(-45 50 50)">
                <animateTransform attributeName="transform" type="rotate" from="-45 50 50" to="315 50 50" dur="7s" repeatCount="indefinite" />
            </ellipse>
        </svg>
    </div>
);

const FloatingMolecule = ({ x, y, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.1,
        animation: `ambient-float 25s infinite linear`,
        animationDelay: `-${delay}s`,
        pointerEvents: 'none'
    }}>
        <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="20" cy="20" r="8" fill="#06b6d4" />
            <circle cx="60" cy="20" r="6" fill="#06b6d4" opacity="0.6" />
            <circle cx="40" cy="60" r="10" fill="#06b6d4" />
            <line x1="20" y1="20" x2="60" y2="20" stroke="#06b6d4" strokeWidth="2" />
            <line x1="20" y1="20" x2="40" y2="60" stroke="#06b6d4" strokeWidth="2" />
            <line x1="60" y1="20" x2="40" y2="60" stroke="#06b6d4" strokeWidth="2" />
        </svg>
    </div>
);

const MicroCell = ({ x, y, delay }) => (
    <div style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.08,
        animation: `ambient-float 30s infinite ease-in-out`,
        animationDelay: `-${delay}s`,
        pointerEvents: 'none'
    }}>
        <svg width="60" height="60" viewBox="0 0 60 60">
            <path d="M30,5 C45,5 55,15 55,30 C55,45 45,55 30,55 C15,55 5,45 5,30 C5,15 15,5 30,5 Z" fill="#10b981" />
            <circle cx="30" cy="30" r="10" fill="#059669" opacity="0.4" />
            <circle cx="35" cy="25" r="3" fill="#fff" opacity="0.2" />
        </svg>
    </div>
);

const SubjectDecor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 15,
                y: (e.clientY / window.innerHeight - 0.5) * 15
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
            transition: 'transform 0.15s ease-out'
        }}>
            {/* Subject Themes */}
            <OrbitingAtom x={15} y={20} size={150} color="#8b5cf6" />
            <OrbitingAtom x={80} y={15} size={120} color="#8b5cf6" />

            <FloatingMolecule x={70} y={75} delay={0} />
            <FloatingMolecule x={10} y={85} delay={12} />

            <MicroCell x={45} y={15} delay={5} />
            <MicroCell x={55} y={85} delay={18} />

            {/* Sidebar HUD Data Streams */}
            <div style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: 0.1,
                color: '#fff',
                fontSize: '0.6rem',
                fontFamily: 'monospace',
                writingMode: 'vertical-rl'
            }}>
                {Array(10).fill('DATA_LINK_ESTABLISHED_0x8891_STATUS_OK_...').join(' ')}
            </div>

            <div style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: 0.1,
                color: '#fff',
                fontSize: '0.6rem',
                fontFamily: 'monospace',
                writingMode: 'vertical-rl'
            }}>
                {Array(10).fill('EXPERIMENT_LOG_BUFFER_ANALYZING_PHASE_2_...').join(' ')}
            </div>
        </div>
    );
};

export default SubjectDecor;
