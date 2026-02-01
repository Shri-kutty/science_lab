import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';

import PhysicsPendulum from '../experiments/school/PhysicsPendulum';
import ChemistryAcids from '../experiments/school/ChemistryAcids';
import BiologyPhotosynthesis from '../experiments/school/BiologyPhotosynthesis';
import PhysicsPhotoelectric from '../experiments/college/PhysicsPhotoelectric';
import ChemistryIndicators from '../experiments/college/ChemistryIndicators';
import BiologyPopulation from '../experiments/college/BiologyPopulation';
import ResultModal from './ui/ResultModal';
import TeacherOverlay from './ui/TeacherOverlay';

// Import generated teacher image
import teacherImg from '../assets/teacher.png';

// Placeholder for specific experiments
const ExperimentPlaceholder = ({ id, isRunning, onComplete }) => {
    switch (id) {
        case 'phys-pendulum':
            return <PhysicsPendulum isRunning={isRunning} onComplete={onComplete} />;
        case 'chem-acid':
            return <ChemistryAcids isRunning={isRunning} onComplete={onComplete} />;
        case 'bio-photo':
            return <BiologyPhotosynthesis isRunning={isRunning} onComplete={onComplete} />;
        case 'phys-photoelectric':
            return <PhysicsPhotoelectric isRunning={isRunning} onComplete={onComplete} />;
        case 'chem-indicators':
            return <ChemistryIndicators isRunning={isRunning} onComplete={onComplete} />;
        case 'bio-pop':
            return <BiologyPopulation isRunning={isRunning} onComplete={onComplete} />;
        default:
            return (
                <div style={{
                    width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.2)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px dashed #475569'
                }}>
                    <h2>Simulation Area: {id}</h2>
                    <p>Experiment under construction...</p>
                </div>
            );
    }
};

const ExperimentShell = () => {
    const { gameState, navigateTo, checkAndUnlockBadges, syncProgress, voice, triggerScenario } = useGame();
    const { isListening, transcript, aiResponse, startListening, stopListening, activePersona } = voice;

    // Local state for simulation loop
    const [timer, setTimer] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [mistakes, setMistakes] = useState(0);
    const [completionStatus, setCompletionStatus] = useState(null); // 'pass', 'fail', null
    const [showTeacher, setShowTeacher] = useState(false);

    // Timer Logic
    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => {
                setTimer(t => t + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const experimentNames = {
        'phys-pendulum': 'Simple Pendulum',
        'chem-acid': 'Acid-Base Indicator',
        'bio-photo': 'Photosynthesis',
        'phys-photoelectric': 'Photoelectric Effect',
        'chem-indicators': 'Natural Indicators',
        'bio-pop': 'Population Growth'
    };

    const handleComplete = (result) => {
        setIsRunning(false);
        setCompletionStatus(result);
        if (result === 'pass') {
            const expName = experimentNames[gameState.experimentId] || gameState.experimentId;
            const newBadges = checkAndUnlockBadges({ time: timer, mistakes });
            if (newBadges.length > 0) {
                syncProgress(gameState.experimentId, expName, 'A', newBadges[0]);
            } else {
                syncProgress(gameState.experimentId, expName, 'A');
            }
        }
    };

    const handleRetry = () => {
        setCompletionStatus(null);
        setTimer(0);
        setIsRunning(false);
    };

    const handleContinueToTeacher = () => {
        setCompletionStatus(null);
        setShowTeacher(true);
    };

    const handleVoiceToggle = () => {
        if (isListening) stopListening();
        else startListening();
    };

    const formatTime = (s) => {
        const min = Math.floor(s / 60);
        const sec = s % 60;
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    // Scenario Mapping - aligned with geminiService fallbacks
    const scenarios = {
        'phys-pendulum': ['Zero Gravity', 'Extreme Vacuum', 'Viscous Fluid'],
        'chem-acid': ['Liquid Nitrogen', 'Volcanic Heat', 'Pure Oxygen'],
        'bio-photo': ['Blue Light Only', 'No CO2', 'Martian Soil'],
        'phys-photoelectric': ['X-Ray Source', 'Gamma Rays', 'Cryogenic Metal'],
        'chem-indicators': ['Boiling Acid', 'Radioactive Base', 'Organic Solvents'],
        'bio-pop': ['Infinite Food', 'Deadly Virus', 'Alien Invasion']
    };

    const currentScenarios = scenarios[gameState.experimentId] || ['Scenario A', 'Scenario B', 'Scenario C'];

    return (
        <div
            className="custom-scrollbar"
            style={{
                width: '100%', height: '100vh', overflowY: 'auto', overflowX: 'hidden',
                padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px',
                background: 'var(--color-sky-blue)'
            }}
        >
            {/* Top Bar */}
            <div className="cartoon-panel animate-pop" style={{
                padding: '10px 30px', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', backgroundColor: '#fff', borderStyle: 'solid'
            }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <button className="bouncy-btn" style={{ padding: '8px 20px', background: 'var(--color-toy-red)', color: 'white' }} onClick={() => navigateTo('subject-selection')}>EXIT</button>
                    <h2 style={{ margin: 0, color: 'var(--color-ink-black)', fontWeight: '900', letterSpacing: '-1px' }}>
                        {gameState.experimentId?.split('-')[1]?.toUpperCase() || 'SCIENCE'} LAB
                    </h2>
                </div>

                <div className="cartoon-panel" style={{ padding: '5px 20px', fontSize: '1.5rem', fontWeight: '900', color: 'var(--color-ink-black)', background: 'var(--color-sunny-yellow)' }}>
                    {formatTime(timer)}
                </div>

                <div style={{ display: 'flex', gap: '20px', fontWeight: '900', color: 'var(--color-ink-black)' }}>
                    <div className="cartoon-panel" style={{ padding: '5px 15px', fontSize: '0.8rem', background: '#fff' }}>
                        MISTAKES: <span style={{ color: 'var(--color-toy-red)' }}>{mistakes}</span>
                    </div>
                </div>
            </div>

            {/* Main Lab Area */}
            <div className="cartoon-panel" style={{
                flex: 1, position: 'relative', overflow: 'hidden', minHeight: '550px',
                backgroundColor: 'rgba(255,255,255,0.7)', borderStyle: 'dashed'
            }}>
                <ExperimentPlaceholder
                    id={gameState.experimentId}
                    isRunning={isRunning}
                    onComplete={handleComplete}
                />

                {/* Overlays */}
                {completionStatus && (
                    <ResultModal result={completionStatus} onRetry={handleRetry} onContinue={handleContinueToTeacher} />
                )}
                {showTeacher && (
                    <TeacherOverlay teacherImg={teacherImg} onTakeQuiz={() => navigateTo('quiz')} />
                )}

                {/* Simulation Controls (Bottom Left) */}
                <div style={{ position: 'absolute', bottom: 20, left: 20, display: 'flex', gap: '15px', zIndex: 10 }}>
                    <button className="bouncy-btn" style={{ minWidth: '180px', background: 'var(--color-toxic-green)' }} onClick={() => setIsRunning(!isRunning)}>
                        {isRunning ? '⏸ PAUSE' : '▶ START SIMULATION'}
                    </button>
                    <button className="bouncy-btn" style={{ background: '#cbd5e1' }} onClick={() => { setTimer(0); setIsRunning(false); }}>
                        RESET
                    </button>
                </div>
            </div>

            {/* Bottom Interaction Zone */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', minHeight: '180px' }}>

                {/* "What If" Scenarios Panel */}
                <div className="cartoon-panel" style={{ padding: '20px', backgroundColor: 'var(--color-ink-black)', color: 'white' }}>
                    <div style={{ fontWeight: '900', fontSize: '0.9rem', marginBottom: '15px', color: 'var(--color-sunny-yellow)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span>💡</span> WHAT IF? (HYPOTHETICAL MODES)
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        {currentScenarios.map((scenario, idx) => (
                            <button
                                key={idx}
                                className="bouncy-btn"
                                style={{ padding: '8px 15px', fontSize: '0.75rem', background: '#334155', color: 'white', border: '2px solid #475569' }}
                                onClick={() => triggerScenario(scenario)}
                                disabled={voice.isThinking}
                            >
                                {scenario}
                            </button>
                        ))}
                    </div>
                </div>

                {/* AI Assistant Mascot Panel */}
                <div
                    className={`cartoon-panel ${aiResponse ? 'animate-pop' : ''}`}
                    style={{
                        padding: '15px 25px',
                        backgroundColor: '#fff',
                        display: 'flex',
                        gap: '20px',
                        alignItems: 'center',
                        position: 'relative'
                    }}
                >
                    {/* Mascot Avatar */}
                    <div
                        onClick={handleVoiceToggle}
                        style={{
                            width: '100px', height: '100px',
                            background: activePersona?.color || 'var(--color-sunny-yellow)',
                            borderRadius: '50%', border: '4px solid #000',
                            overflow: 'hidden', flexShrink: 0, cursor: 'pointer',
                            position: 'relative', transition: 'all 0.3s'
                        }}
                    >
                        <img
                            src={activePersona?.icon || '/cartoon_assets/proton.png'}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            alt="Mascot"
                        />
                        {isListening && (
                            <div className="animate-float" style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🎙️</div>
                        )}
                    </div>

                    {/* Speech Bubble Content */}
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                            <span style={{ fontWeight: '900', color: activePersona?.color || 'var(--color-ink-black)', fontSize: '0.9rem' }}>
                                {activePersona?.name?.toUpperCase() || 'LAB PARTNER'}
                            </span>
                            {voice.isThinking && <span style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>THINKING...</span>}
                        </div>
                        <div style={{
                            fontSize: '0.85rem',
                            color: 'var(--color-ink-black)',
                            fontWeight: '600',
                            lineHeight: '1.4',
                            maxHeight: '100px',
                            overflowY: 'auto',
                            whiteSpace: 'pre-wrap'
                        }}>
                            {isListening && transcript ? `"${transcript}..."` : (aiResponse || `Click a "What If" button or talk to me!`)}
                        </div>
                    </div>

                    {/* Speech Bubble Tail (CSS Triangle) */}
                    <div style={{
                        position: 'absolute',
                        left: '115px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 0, height: 0,
                        borderTop: '10px solid transparent',
                        borderBottom: '10px solid transparent',
                        borderRight: '15px solid #000',
                        display: 'none' // Hidden for now, cleaner look
                    }} />
                </div>

            </div>
        </div>
    );
};

export default ExperimentShell;
