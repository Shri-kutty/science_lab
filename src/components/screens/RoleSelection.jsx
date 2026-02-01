import React from 'react';
import { useGame } from '../../context/GameContext';

const SchoolMascot = () => (
    <div className="animate-wiggle" style={{ width: '150px', filter: 'drop-shadow(5px 5px 0px rgba(0,0,0,0.1))' }}>
        <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="#fde047" stroke="#1e293b" strokeWidth="4" />
            <circle cx="35" cy="40" r="6" fill="#1e293b" />
            <circle cx="65" cy="40" r="6" fill="#1e293b" />
            <path d="M30 65 Q50 85 70 65" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M20 30 Q10 10 30 15" fill="none" stroke="#1e293b" strokeWidth="4" />
        </svg>
    </div>
);

const CollegeMascot = () => (
    <div className="animate-wiggle" style={{ width: '150px', filter: 'drop-shadow(5px 5px 0px rgba(0,0,0,0.1))', animationDelay: '0.5s' }}>
        <svg viewBox="0 0 100 100">
            <rect x="10" y="10" width="80" height="80" rx="20" fill="#a855f7" stroke="#1e293b" strokeWidth="4" />
            <rect x="30" y="35" width="10" height="10" fill="#1e293b" />
            <rect x="60" y="35" width="10" height="10" fill="#1e293b" />
            <path d="M35 70 Q50 60 65 70" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <rect x="25" y="25" width="20" height="4" fill="#1e293b" />
            <rect x="55" y="25" width="20" height="4" fill="#1e293b" />
        </svg>
    </div>
);

const RoleSelection = () => {
    const { setRole } = useGame();

    return (
        <div className="cartoon-bg" style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '3rem',
            overflow: 'hidden',
            position: 'relative'
        }}>
            {/* Header Section */}
            <div style={{ textAlign: 'center', zIndex: 10 }}>
                <h2 className="animate-pop" style={{
                    fontSize: '4.5rem',
                    fontWeight: 900,
                    marginBottom: '10px',
                    color: 'var(--color-ink-black)',
                    fontFamily: "'Fredoka', sans-serif"
                }}>
                    PICK YOUR PATH!
                </h2>
                <div style={{
                    background: 'var(--color-toy-red)',
                    color: 'white',
                    padding: '8px 25px',
                    borderRadius: '50px',
                    fontWeight: '900',
                    border: '3px solid #1e293b',
                    display: 'inline-block',
                    boxShadow: '4px 4px 0px #1e293b'
                }}>
                    HOW MUCH OF A SCIENTIST ARE YOU?
                </div>
            </div>

            <div style={{ display: 'flex', gap: '3rem', zIndex: 10 }}>
                {/* School Card */}
                <div
                    onClick={() => setRole('school')}
                    className="cartoon-panel hover-card"
                    style={{
                        padding: '40px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        width: '350px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '20px',
                        transition: 'var(--transition-bouncy)',
                        backgroundColor: '#fff'
                    }}
                >
                    <SchoolMascot />
                    <div>
                        <h3 style={{ fontSize: '2.5rem', color: 'var(--color-sunny-yellow)', fontWeight: '900', WebkitTextStroke: '2px #1e293b' }}>JUNIOR</h3>
                        <div style={{
                            background: 'var(--color-sunny-yellow)',
                            color: 'var(--color-ink-black)',
                            fontSize: '0.9rem',
                            padding: '5px 20px',
                            borderRadius: '100px',
                            fontWeight: '900',
                            border: '3px solid #1e293b',
                            display: 'inline-block',
                            marginTop: '10px'
                        }}>SCHOOL LEVEL</div>
                        <p style={{ color: '#64748b', marginTop: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            Easy experiments <br /> and fun basics!
                        </p>
                    </div>
                    <button className="bouncy-btn" style={{ fontSize: '1rem', padding: '10px 30px' }}>SELECT</button>
                </div>

                {/* College Card */}
                <div
                    onClick={() => setRole('college')}
                    className="cartoon-panel hover-card"
                    style={{
                        padding: '40px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        width: '350px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '20px',
                        transition: 'var(--transition-bouncy)',
                        backgroundColor: '#fff'
                    }}
                >
                    <CollegeMascot />
                    <div>
                        <h3 style={{ fontSize: '2.5rem', color: 'var(--color-electric-purple)', fontWeight: '900', WebkitTextStroke: '2px #1e293b' }}>SENIOR</h3>
                        <div style={{
                            background: 'var(--color-electric-purple)',
                            color: 'white',
                            fontSize: '0.9rem',
                            padding: '5px 20px',
                            borderRadius: '100px',
                            fontWeight: '900',
                            border: '3px solid #1e293b',
                            display: 'inline-block',
                            marginTop: '10px'
                        }}>COLLEGE LEVEL</div>
                        <p style={{ color: '#64748b', marginTop: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            Expert level <br /> mega missions!
                        </p>
                    </div>
                    <button className="bouncy-btn" style={{ fontSize: '1rem', padding: '10px 30px', background: 'var(--color-toxic-green)' }}>SELECT</button>
                </div>
            </div>

            <style>{`
                .hover-card:hover {
                    transform: translateY(-15px) rotate(2deg);
                }
            `}</style>

            {/* Background Doodles */}
            <div style={{ position: 'absolute', top: '5%', left: '5%', fontSize: '5rem', opacity: 0.1 }}>🎒</div>
            <div style={{ position: 'absolute', bottom: '5%', right: '5%', fontSize: '5rem', opacity: 0.1 }}>🎓</div>
        </div>
    );
};

export default RoleSelection;
