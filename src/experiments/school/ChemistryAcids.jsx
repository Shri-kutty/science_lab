import React, { useState } from 'react';

const ChemistryAcids = ({ isRunning, onComplete }) => {
    // State
    const [beakerContents, setBeakerContents] = useState({ liquid: null, indicator: null });
    const [message, setMessage] = useState('Welcome! Drag a test liquid into the beaker to start!');
    const [feedbackType, setFeedbackType] = useState('neutral'); // neutral, success, error

    const CHEMI = "/cartoon_assets/chemi.png";

    // Data: Liquids
    const liquids = [
        { id: 'lemon', name: 'Lemon Juice', type: 'acid', color: '#fef9c3' },
        { id: 'vinegar', name: 'Vinegar', type: 'acid', color: 'rgba(255,255,255,0.7)' },
        { id: 'soap', name: 'Soap Water', type: 'base', color: '#e0f2fe' },
        { id: 'baking_soda', name: 'Baking Soda', type: 'base', color: 'rgba(255,255,255,0.9)' },
        { id: 'water', name: 'Water', type: 'neutral', color: '#f1f5f9' },
    ];

    // Data: Indicators
    const indicators = [
        { id: 'litmus_red', name: 'Red Litmus', type: 'indicator', baseColor: 'var(--color-toy-red)' },
        { id: 'litmus_blue', name: 'Blue Litmus', type: 'indicator', baseColor: 'var(--color-sky-blue)' },
        { id: 'universal', name: 'Universal Sol.', type: 'indicator', baseColor: 'var(--color-electric-purple)' },
    ];

    // Drag Handlers
    const handleDragStart = (e, item, category) => {
        e.dataTransfer.setData('item', JSON.stringify({ ...item, category }));
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const data = e.dataTransfer.getData('item');
        if (!data) return;
        const item = JSON.parse(data);

        if (item.category === 'liquid') {
            if (beakerContents.liquid) {
                setMessage("Chemi says: Beaker is full! Reset to try another substance.");
                setFeedbackType('error');
            } else {
                setBeakerContents(prev => ({ ...prev, liquid: item }));
                setMessage(`Added ${item.name}! Meow! Now add an indicator.`);
                setFeedbackType('neutral');
            }
        } else if (item.category === 'indicator') {
            if (!beakerContents.liquid) {
                setMessage("Chemi says: Add a liquid first, scientist!");
                setFeedbackType('error');
            } else if (beakerContents.indicator) {
                setMessage("Chemi says: Already added an indicator!");
                setFeedbackType('error');
            } else {
                setBeakerContents(prev => ({ ...prev, indicator: item }));
                setMessage("KABOOM! Chemical reaction complete! What is it?");
                setFeedbackType('success');
            }
        }
    };

    const getReactionColor = () => {
        const { liquid, indicator } = beakerContents;
        if (!liquid) return 'transparent';
        if (!indicator) return liquid.color;

        if (indicator.id === 'universal') {
            if (liquid.type === 'acid') return 'var(--color-toy-red)';
            if (liquid.type === 'base') return 'var(--color-sky-blue)';
            return 'var(--color-toxic-green)';
        }
        if (indicator.id === 'litmus_red') {
            if (liquid.type === 'base') return 'var(--color-sky-blue)';
            return 'var(--color-toy-red)';
        }
        if (indicator.id === 'litmus_blue') {
            if (liquid.type === 'acid') return 'var(--color-toy-red)';
            return 'var(--color-sky-blue)';
        }
        return '#cbd5e1';
    };

    const handleGuess = (guessType) => {
        if (!beakerContents.liquid || !beakerContents.indicator) {
            setMessage("Chemi says: Perform the experiment first!");
            setFeedbackType('error');
            return;
        }

        if (guessType === beakerContents.liquid.type) {
            setMessage("EXCELLENT! You solved it! Chemi is so happy! 🐾");
            setFeedbackType('success');
        } else {
            setMessage("Oops! That's not right. Look closely at the color!");
            setFeedbackType('error');
        }
    };

    const reset = () => {
        setBeakerContents({ liquid: null, indicator: null });
        setMessage('Drag a test liquid into the beaker to start!');
        setFeedbackType('neutral');
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '10px' }}>

            {/* Top Shelf */}
            <div className="cartoon-panel" style={{ padding: '15px 30px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', backgroundColor: '#fff' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ fontWeight: '900', color: 'var(--color-sunny-yellow)', writingMode: 'vertical-lr', transform: 'rotate(180deg)', WebkitTextStroke: '0.5px #000' }}>LIQUIDS</div>
                    {liquids.map(l => (
                        <div
                            key={l.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, l, 'liquid')}
                            className="hover-pop"
                            style={{
                                cursor: 'grab', background: '#f8fafc', padding: '10px',
                                borderRadius: '15px', border: '3px solid #000', textAlign: 'center', width: '85px',
                                boxShadow: '3px 3px 0px #000', transition: 'all 0.2s'
                            }}
                        >
                            <div style={{ width: '35px', height: '45px', background: l.color, margin: '0 auto 5px', borderRadius: '8px', border: '2px solid #000' }}></div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '900' }}>{l.name}</div>
                        </div>
                    ))}
                </div>

                <div style={{ width: '5px', background: '#000', borderRadius: '5px' }}></div>

                <div style={{ display: 'flex', gap: '20px' }}>
                    {indicators.map(i => (
                        <div
                            key={i.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, i, 'indicator')}
                            className="hover-pop"
                            style={{
                                cursor: 'grab', background: '#f8fafc', padding: '10px',
                                borderRadius: '15px', border: '3px solid #000', textAlign: 'center', width: '85px',
                                boxShadow: '3px 3px 0px #000', transition: 'all 0.2s'
                            }}
                        >
                            <div style={{ width: '25px', height: '35px', background: i.baseColor, margin: '0 auto 5px', borderRadius: '5px', border: '2px solid #000' }}></div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '900' }}>{i.name}</div>
                        </div>
                    ))}
                    <div style={{ fontWeight: '900', color: 'var(--color-electric-purple)', writingMode: 'vertical-lr', transform: 'rotate(180deg)', WebkitTextStroke: '0.5px #000' }}>INDICATORS</div>
                </div>
            </div>

            {/* Main Workbench */}
            <div style={{ flex: 1, display: 'flex', gap: '20px', minHeight: '400px' }}>

                {/* Simulation Area */}
                <div className="cartoon-panel" style={{ flex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f1f5f9', border: '6px solid #000', position: 'relative' }}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    {/* Chemi Mascot */}
                    <div className="animate-wiggle" style={{ position: 'absolute', bottom: 10, left: 10, width: '130px', zIndex: 5 }}>
                        <img src={CHEMI} alt="Chemi" style={{ width: '100%' }} />
                    </div>

                    <div style={{ position: 'relative', width: '200px', height: '260px' }}>
                        <div style={{
                            width: '100%', height: '100%',
                            border: '5px solid #000', borderTop: 'none', borderRadius: '0 0 40px 40px',
                            background: 'rgba(255,255,255,0.7)',
                            overflow: 'hidden', position: 'relative', zIndex: 1
                        }}>
                            {/* Liquid Content */}
                            <div style={{
                                position: 'absolute', bottom: 0, left: 0, width: '100%',
                                height: beakerContents.liquid ? '75%' : '0%',
                                background: getReactionColor(),
                                transition: 'all 0.8s var(--transition-bouncy)',
                                borderTop: beakerContents.liquid ? '4px solid rgba(0,0,0,0.1)' : 'none'
                            }}>
                                {/* Bubbles */}
                                {beakerContents.indicator && (
                                    <div className="animate-float" style={{ width: '100%', height: '100%' }}>
                                        {[...Array(8)].map((_, i) => (
                                            <div key={i} style={{
                                                position: 'absolute',
                                                bottom: `${Math.random() * 100}%`,
                                                left: `${Math.random() * 90}%`,
                                                width: '12px', height: '12px',
                                                background: 'rgba(255,255,255,0.5)',
                                                borderRadius: '50%',
                                                animation: `float ${2 + Math.random() * 2}s infinite`
                                            }} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', width: '110%', height: '10px', background: '#000', borderRadius: '10px' }}></div>
                        <div style={{ textAlign: 'center', marginTop: '15px', fontWeight: '900', letterSpacing: '2px', color: 'var(--color-ink-black)' }}>DROP ZONE</div>
                    </div>
                </div>

                {/* Controls & Feedback */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div className="cartoon-panel" style={{ padding: '20px', backgroundColor: '#fff', minHeight: '140px' }}>
                        <div style={{ fontWeight: '900', color: '#64748b', fontSize: '0.8rem', marginBottom: '10px' }}>CHEMI'S LOG</div>
                        <div style={{
                            color: 'var(--color-ink-black)',
                            fontSize: '1.2rem', fontWeight: 'bold', lineHeight: '1.4'
                        }}>
                            {message}
                        </div>
                    </div>

                    <div className="cartoon-panel" style={{ padding: '20px', flex: 1, backgroundColor: '#fff' }}>
                        <div style={{ fontWeight: '900', color: 'var(--color-ink-black)', marginBottom: '15px', textAlign: 'center' }}>IDENTIFY SUBSTANCE</div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                            <button className="bouncy-btn" onClick={() => handleGuess('acid')} style={{ background: 'var(--color-toy-red)' }}>IT'S AN ACID! 🍋</button>
                            <button className="bouncy-btn" onClick={() => handleGuess('base')} style={{ background: 'var(--color-sky-blue)' }}>IT'S A BASE! 🧼</button>
                            <button className="bouncy-btn" onClick={() => handleGuess('neutral')} style={{ background: 'var(--color-toxic-green)' }}>IT'S NEUTRAL! 💧</button>
                        </div>
                        <button
                            onClick={reset}
                            className="bouncy-btn"
                            style={{ width: '100%', marginTop: '20px', background: '#e2e8f0', color: '#000', fontSize: '1rem' }}
                        >
                            🔄 RESET BEAKER
                        </button>
                    </div>
                </div>

            </div>

            <button
                className="bouncy-btn"
                onClick={() => onComplete(feedbackType === 'success' ? 'pass' : 'fail')}
                style={{
                    width: '100%',
                    maxWidth: '850px',
                    margin: '15px auto 0 auto',
                    padding: '15px',
                    fontSize: '1.5rem',
                    background: feedbackType === 'success' ? 'var(--color-toxic-green)' : '#94a3b8'
                }}
            >
                {feedbackType === 'success' ? '🚀 MISSION COMPLETE!' : '🚪 EXIT EXPERIMENT'}
            </button>
            <style>{`
                .hover-pop:hover {
                    transform: scale(1.05) translateY(-5px);
                    background: var(--color-sky-blue) !important;
                }
            `}</style>
        </div>
    );
};

export default ChemistryAcids;
