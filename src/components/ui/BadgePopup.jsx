import React from 'react';
import badgeImg from '../../assets/achievement_badge.png';

const BadgePopup = ({ badgeId, onClose }) => {
    // Mapping experiment IDs to display titles
    const titleMapping = {
        'phys-pendulum': 'PENDULUM MASTER',
        'chem-acid': 'ACID-BASE MASTER',
        'bio-photo': 'PHOTOSYNTHESIS MASTER',
        'phys-photoelectric': 'PHOTOELECTRIC MASTER',
        'chem-indicators': 'INDICATOR MASTER',
        'bio-pop': 'POPULATION MASTER'
    };

    // Extract experiment ID from badgeId (format: experimentId_master)
    const experimentId = badgeId.replace('_master', '');
    const masterTitle = titleMapping[experimentId] || 'SCIENCE MASTER';

    const isPhysics = badgeId.includes('phys');
    const isChemistry = badgeId.includes('chem');
    const isBiology = badgeId.includes('bio');

    const color = isPhysics ? 'var(--color-electric-purple)' : isChemistry ? 'var(--color-toxic-green)' : isBiology ? 'var(--color-toy-red)' : 'var(--color-sunny-yellow)';

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(30, 41, 59, 0.95)',
            zIndex: 3000,
            padding: '15px'
        }}>
            <div className="cartoon-panel animate-pop" style={{
                maxWidth: '500px',
                width: '100%',
                padding: '30px',
                textAlign: 'center',
                backgroundColor: '#fff',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                {/* Sprinkles/Confetti Effect Style */}
                <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '1.5rem' }}>✨</div>
                <div style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '1.5rem' }}>🎉</div>

                <div className="animate-wiggle" style={{
                    width: '150px',
                    height: '150px',
                    marginBottom: '20px'
                }}>
                    <img
                        src={badgeImg}
                        alt="Achievement Badge"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            filter: 'drop-shadow(8px 8px 0px rgba(0,0,0,0.2))'
                        }}
                    />
                </div>

                <h1 style={{
                    color: color,
                    fontSize: '2.5rem',
                    margin: '0 0 8px 0',
                    fontWeight: '900',
                    WebkitTextStroke: '1.5px #000',
                    lineHeight: '1.1',
                    fontFamily: "'Fredoka', sans-serif"
                }}>
                    YOU ARE A<br />
                    <span style={{ color: 'var(--color-ink-black)', WebkitTextStroke: '1.2px #fff' }}>{masterTitle}</span>
                </h1>

                <p style={{
                    color: '#64748b',
                    fontSize: '1rem',
                    marginBottom: '20px',
                    fontWeight: 'bold',
                    marginTop: '10px'
                }}>
                    "Science is the poetry of reality. Great job!"
                </p>

                <button
                    className="bouncy-btn"
                    onClick={onClose}
                    style={{
                        fontSize: '1.3rem',
                        padding: '12px 50px',
                        background: color,
                        color: '#fff',
                        fontWeight: '900',
                        boxShadow: '4px 4px 0px #000'
                    }}
                >
                    COLLECT & EXIT 🏆
                </button>
            </div>
        </div>
    );
};

export default BadgePopup;
