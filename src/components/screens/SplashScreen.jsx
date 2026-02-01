import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import HighFidelityParticles from '../ui/HighFidelityParticles';

const SplashScreen = () => {
    const { navigateTo } = useGame();
    const [particleTrigger, setParticleTrigger] = useState(0);

    // Reliable paths from public/cartoon_assets
    const DR_ATOM = "/cartoon_assets/dr_atom.png";
    const LAB_BG = "/cartoon_assets/lab_bg.png";

    useEffect(() => {
        const interval = setInterval(() => {
            setParticleTrigger(t => t + 1);
        }, 1200);
        return () => clearInterval(interval);
    }, []);

    const handleStart = () => {
        navigateTo('login');
    };

    return (
        <div className="cartoon-bg" style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
        }}>
            {/* Cartoon Lab Background Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${LAB_BG})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.6,
                zIndex: 1
            }} />

            {/* Bouncy Floating Mascots */}
            <div className="animate-wiggle" style={{
                position: 'absolute',
                top: '10%',
                left: '10%',
                zIndex: 10,
                width: '300px',
                pointerEvents: 'none'
            }}>
                <img src={DR_ATOM} alt="Dr. Atom" style={{ width: '100%', filter: 'drop-shadow(10px 10px 0px rgba(0,0,0,0.2))' }} />
            </div>

            {/* Title Section */}
            <div style={{ zIndex: 20, textAlign: 'center', position: 'relative' }}>
                <div style={{ position: 'relative', marginBottom: '20px' }}>
                    <h1 className="animate-pop" style={{
                        fontSize: '9rem',
                        fontWeight: '900',
                        color: '#fff',
                        margin: '0',
                        WebkitTextStroke: '4px #1e293b',
                        textShadow: '8px 8px 0px #1e293b',
                        fontFamily: "'Fredoka', 'Outfit', sans-serif",
                        letterSpacing: '-2px'
                    }}>
                        IntelliLAB
                    </h1>
                    <div style={{
                        background: 'var(--color-sunny-yellow)',
                        padding: '10px 30px',
                        borderRadius: '50px',
                        border: '4px solid #1e293b',
                        boxShadow: '4px 4px 0px #1e293b',
                        display: 'inline-block',
                        transform: 'rotate(-3deg) translateY(-20px)',
                        fontWeight: '900',
                        color: '#1e293b',
                        fontSize: '1.2rem'
                    }}>
                        THE ULTIMATE SCIENCE ADVENTURE!
                    </div>
                </div>

                {/* Main Play Button */}
                <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <button
                        onClick={handleStart}
                        className="bouncy-btn animate-pop"
                        style={{
                            fontSize: '3rem',
                            padding: '25px 100px',
                            borderRadius: '60px',
                            animationDelay: '0.2s'
                        }}
                    >
                        START MISSION!
                    </button>
                </div>

                <div style={{
                    color: '#1e293b',
                    fontSize: '1rem',
                    backgroundColor: 'rgba(255,255,255,0.8)',
                    padding: '8px 20px',
                    borderRadius: '20px',
                    fontWeight: '900',
                    border: '2px solid #1e293b'
                }}>
                    WELCOME BACK, YOUNG SCIENTIST!
                </div>
            </div>

            {/* Particle Layer */}
            <HighFidelityParticles trigger={particleTrigger} />

            {/* Decorative Stickers */}
            <div style={{ position: 'absolute', bottom: '20px', right: '40px', fontSize: '4rem', opacity: 0.8, transform: 'rotate(15deg)', zIndex: 10 }}>🧪</div>
            <div style={{ position: 'absolute', top: '40px', right: '10%', fontSize: '4rem', opacity: 0.8, transform: 'rotate(-20deg)', zIndex: 10 }}>🧬</div>
            <div style={{ position: 'absolute', bottom: '15%', left: '5%', fontSize: '4rem', opacity: 0.8, transform: 'rotate(5deg)', zIndex: 10 }}>🔬</div>
        </div>
    );
};

export default SplashScreen;
