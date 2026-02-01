import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';

const SubjectSelection = () => {
    const { gameState, selectSubject, startExperiment, navigateTo } = useGame();
    const [activeSubject, setActiveSubject] = useState(null);

    const DR_ATOM = "/cartoon_assets/dr_atom.png";
    const LAB_BG = "/cartoon_assets/lab_bg.png";

    // Character Map for Subjects
    const CHAR_MAP = {
        physics: "/cartoon_assets/volt.png",
        chemistry: "/cartoon_assets/chemi.png",
        biology: "/cartoon_assets/bio_bunny.png"
    };

    const subjects = [
        { id: 'physics', name: 'PHYSICS', icon: '⚛️', color: 'var(--color-electric-purple)', msg: "PHYSICS IS BOUNCY! READY TO EXPLORE GRAVITY?" },
        { id: 'chemistry', name: 'CHEMISTRY', icon: '🧪', color: 'var(--color-toxic-green)', msg: "BUBBLES AND BOOMS! LET'S MIX SOME STUFF!" },
        { id: 'biology', name: 'BIOLOGY', icon: '🧬', color: 'var(--color-toy-red)', msg: "NATURE IS AMAZING! LET'S DISCOVER LIFE!" },
    ];

    const experiments = {
        school: {
            physics: [{ id: 'phys-pendulum', name: 'Magic Pendulum' }],
            chemistry: [{ id: 'chem-acid', name: 'Color Change Lab' }],
            biology: [{ id: 'bio-photo', name: 'Plant Energy' }]
        },
        college: {
            physics: [{ id: 'phys-photoelectric', name: 'Light Power' }],
            chemistry: [{ id: 'chem-indicators', name: 'Secret Colors' }],
            biology: [{ id: 'bio-pop', name: 'Growth Race' }]
        }
    };

    const handleSubjectClick = (sub) => {
        setActiveSubject(sub);
        selectSubject(sub.id);
    };

    const currentExperiments = activeSubject
        ? (experiments[gameState.userRole]?.[activeSubject.id] || [])
        : [];

    return (
        <div style={{
            height: '100%',
            width: '100%',
            position: 'relative',
            background: 'var(--color-sky-blue)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '40px'
        }}>
            {/* Real Cartoon Lab Background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${LAB_BG})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.3,
                pointerEvents: 'none'
            }} />

            {/* Header */}
            <h2 className="animate-pop" style={{
                textAlign: 'center',
                fontSize: '4.5rem',
                marginBottom: '2rem',
                fontWeight: 900,
                color: 'var(--color-ink-black)',
                fontFamily: "'Fredoka', sans-serif",
                zIndex: 10
            }}>
                CHOOSE A LAB!
            </h2>

            {/* Subject Bubbly Cards */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '40px',
                zIndex: 10,
                transition: '0.5s',
                opacity: activeSubject ? 0.2 : 1,
                pointerEvents: activeSubject ? 'none' : 'auto'
            }}>
                {subjects.map(sub => (
                    <div
                        key={sub.id}
                        onClick={() => handleSubjectClick(sub)}
                        className="cartoon-panel"
                        style={{
                            width: '280px',
                            height: '380px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            backgroundColor: '#fff',
                            transition: 'var(--transition-bouncy)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1) rotate(3deg)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0)'}
                    >
                        <div style={{ fontSize: '7rem', marginBottom: '20px', filter: `drop-shadow(5px 5px 0px ${sub.color}40)` }}>{sub.icon}</div>
                        <h3 style={{ fontSize: '2.5rem', color: sub.color, fontWeight: '900', WebkitTextStroke: '2px var(--color-ink-black)' }}>{sub.name}</h3>
                        <button className="bouncy-btn" style={{ marginTop: '20px', padding: '8px 40px', fontSize: '0.9rem' }}>ENTER</button>
                    </div>
                ))}
            </div>

            {/* Mission Overlay with specific Subject Mascot */}
            {activeSubject && (
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(30, 41, 59, 0.9)' // Darker Overlay for better contrast
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '50px',
                        maxWidth: '1000px',
                        width: '90%'
                    }}>
                        {/* Subject Specific Mascot */}
                        <div className="animate-wiggle" style={{ width: '400px', textAlign: 'center' }}>
                            <img src={CHAR_MAP[activeSubject.id]} alt={activeSubject.name} style={{ width: '100%', filter: 'drop-shadow(15px 15px 0px rgba(0,0,0,0.3))' }} />
                            <div style={{
                                color: 'white',
                                fontWeight: '900',
                                fontSize: '1.5rem',
                                marginTop: '20px',
                                textShadow: '2px 2px 0px #000'
                            }}>
                                GUIDED BY {activeSubject.id.toUpperCase()} EXPERT
                            </div>
                        </div>

                        {/* Speech Bubble and Missions */}
                        <div className="animate-pop" style={{ flex: 1 }}>
                            <div style={{
                                background: 'white',
                                color: 'var(--color-ink-black)',
                                padding: '40px',
                                borderRadius: '40px',
                                borderBottomLeftRadius: '0',
                                border: '5px solid var(--color-ink-black)',
                                boxShadow: '8px 8px 0px var(--color-ink-black)',
                                marginBottom: '30px',
                                fontSize: '1.8rem',
                                fontWeight: '900',
                                position: 'relative'
                            }}>
                                "{activeSubject.msg}"
                                <div onClick={() => setActiveSubject(null)} style={{ position: 'absolute', top: '-15px', right: '-15px', background: 'var(--color-toy-red)', color: 'white', border: '3px solid black', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold' }}>✕</div>
                            </div>

                            <div style={{ display: 'grid', gap: '20px' }}>
                                {currentExperiments.map(exp => (
                                    <button
                                        key={exp.id}
                                        className="bouncy-btn"
                                        onClick={() => startExperiment(exp.id)}
                                        style={{
                                            fontSize: '1.5rem',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            background: activeSubject.color,
                                            color: 'white',
                                            fontWeight: '900' // BOLD WHITE FONT AS REQUESTED
                                        }}
                                    >
                                        <span>{exp.name.toUpperCase()}</span>
                                        <span style={{ fontSize: '2rem' }}>⭐</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Dr. Atom in the corner as overall guide */}
            <div style={{ position: 'absolute', bottom: '20px', right: '20px', width: '120px', zIndex: 5, opacity: 0.8 }}>
                <img src={DR_ATOM} alt="Dr. Atom" style={{ width: '100%' }} />
            </div>

            <button
                onClick={() => navigateTo('role-selection')}
                className="bouncy-btn"
                style={{ position: 'absolute', top: 20, left: 20, padding: '10px 20px', fontSize: '0.9rem' }}
            >
                ← BACK
            </button>
        </div>
    );
};

export default SubjectSelection;
