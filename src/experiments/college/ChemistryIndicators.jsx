import React, { useState, useEffect } from 'react';

const ChemistryIndicators = ({ isRunning, onComplete }) => {
    const [solution, setSolution] = useState('unknown'); // 'acid', 'base', 'neutral'
    const [indicator, setIndicator] = useState(null);
    const [color, setColor] = useState('#fff');
    const [message, setMessage] = useState("MISSION: Use indicators to identify the unknown mystery solution!");
    const [identified, setIdentified] = useState(false);

    // Set a random solution on load or reset
    useEffect(() => {
        const types = ['acid', 'base', 'neutral'];
        setSolution(types[Math.floor(Math.random() * types.length)]);
    }, []);

    const applyIndicator = (type) => {
        if (!isRunning) {
            setMessage("Please click START SIMULATION first!");
            return;
        }
        setIndicator(type);

        if (type === 'phenolphthalein') {
            if (solution === 'base') setColor('#f472b6'); // Pink
            else setColor('#fff'); // Colorless
        } else if (type === 'methyl-orange') {
            if (solution === 'acid') setColor('#f87171'); // Red/Orange
            else setColor('#fbbf24'); // Yellow
        } else if (type === 'universal') {
            if (solution === 'acid') setColor('#ef4444'); // Red
            else if (solution === 'base') setColor('#3b82f6'); // Blue/Purple
            else setColor('#22c55e'); // Green
        }
    };

    const handleIdentify = (guess) => {
        if (!indicator) {
            setMessage("You need to test with an indicator first!");
            return;
        }
        if (guess === solution) {
            setIdentified(true);
            setMessage(`CORRECT! The mystery solution was ${solution.toUpperCase()}! Lab complete! 🎉`);
            if (isRunning) {
                setTimeout(() => onComplete('pass'), 2000);
            }
        } else {
            setMessage("Wrong guess! Observe the indicator colors again.");
        }
    };

    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>

            <div className="cartoon-panel animate-pop" style={{ padding: '15px 30px', marginBottom: '25px', backgroundColor: '#fff', textAlign: 'center' }}>
                <h3 style={{ color: 'var(--color-ink-black)', fontWeight: '900', margin: 0 }}>{message}</h3>
            </div>

            <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-end', marginBottom: '40px' }}>
                {/* Test Tubes */}
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div className="cartoon-panel" style={{ width: '60px', height: '180px', borderRadius: '0 0 30px 30px', background: 'rgba(255,255,255,0.3)', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '70%', background: color, transition: 'all 0.8s' }} />
                        <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', color: 'rgba(0,0,0,0.2)', fontSize: '0.6rem', fontWeight: 'bold' }}>MYSTERY X</div>
                    </div>
                </div>

                {/* Indicators Shelf */}
                <div className="cartoon-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: '900', textAlign: 'center', color: 'var(--color-ink-black)' }}>INDICATORS</div>
                    <button className="bouncy-btn" style={{ fontSize: '0.7rem', padding: '8px' }} onClick={() => applyIndicator('phenolphthalein')}>PHENOLPHTHALEIN</button>
                    <button className="bouncy-btn" style={{ fontSize: '0.7rem', padding: '8px', background: '#fbbf24' }} onClick={() => applyIndicator('methyl-orange')}>METHYL ORANGE</button>
                    <button className="bouncy-btn" style={{ fontSize: '0.7rem', padding: '8px', background: '#3b82f6', color: 'white' }} onClick={() => applyIndicator('universal')}>UNIVERSAL</button>
                </div>
            </div>

            {/* Guessing Panel */}
            <div className="cartoon-panel" style={{ padding: '20px', display: 'flex', gap: '15px', background: 'var(--color-ink-black)' }}>
                <div style={{ color: 'white', fontWeight: '900', alignSelf: 'center', marginRight: '10px' }}>IDENTIFY:</div>
                <button className="bouncy-btn" disabled={identified} onClick={() => handleIdentify('acid')} style={{ background: 'var(--color-toy-red)', color: 'white', fontSize: '0.8rem' }}>ACID</button>
                <button className="bouncy-btn" disabled={identified} onClick={() => handleIdentify('base')} style={{ background: 'var(--color-electric-purple)', color: 'white', fontSize: '0.8rem' }}>BASE</button>
                <button className="bouncy-btn" disabled={identified} onClick={() => handleIdentify('neutral')} style={{ background: 'var(--color-toxic-green)', color: 'white', fontSize: '0.8rem' }}>NEUTRAL</button>
            </div>
        </div>
    );
};

export default ChemistryIndicators;
