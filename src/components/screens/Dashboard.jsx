import React from 'react';
import { useGame } from '../../context/GameContext';

const Dashboard = () => {
    const { gameState, navigateTo, logout } = useGame();
    const { user } = gameState;

    if (!user) return null;

    const stats = user.stats || { physics: 0, chemistry: 0, biology: 0 };
    const experiments = user.completedExperiments || [];
    const badges = user.badges || [];

    const DR_ATOM = "/cartoon_assets/dr_atom.png";
    const PROTON = "/cartoon_assets/proton.png";
    const CHEMI = "/cartoon_assets/chemi.png";
    const VOLT = "/cartoon_assets/volt.png";
    const BIO_BUNNY = "/cartoon_assets/bio_bunny.png";

    return (
        <div className="cartoon-bg" style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            padding: '40px',
            overflowY: 'auto',
            color: 'var(--color-ink-black)',
            fontFamily: "'Fredoka', sans-serif"
        }}>
            {/* Background Mascots as Stickers/Guides */}
            <div style={{ position: 'fixed', top: '20%', left: '5%', width: '120px', zIndex: 0, opacity: 0.3, transform: 'rotate(-10deg)' }}>
                <img src={CHEMI} alt="Chemi" style={{ width: '100%' }} />
            </div>
            <div style={{ position: 'fixed', top: '10%', right: '5%', width: '150px', zIndex: 0, opacity: 0.3, transform: 'rotate(15deg)' }}>
                <img src={DR_ATOM} alt="Dr. Atom" style={{ width: '100%' }} />
            </div>
            <div style={{ position: 'fixed', bottom: '10%', left: '3%', width: '130px', zIndex: 0, opacity: 0.3, transform: 'rotate(5deg)' }}>
                <img src={PROTON} alt="Proton" style={{ width: '100%' }} />
            </div>
            <div style={{ position: 'fixed', bottom: '20%', right: '5%', width: '140px', zIndex: 0, opacity: 0.3, transform: 'rotate(-15deg)' }}>
                <img src={VOLT} alt="Volt" style={{ width: '100%' }} />
            </div>

            <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div>
                        <h2 className="animate-pop" style={{ fontSize: '4.5rem', fontWeight: 900, margin: 0, WebkitTextStroke: '2px var(--color-ink-black)' }}>MISSION CONTROL</h2>
                        <div style={{
                            background: 'var(--color-sunny-yellow)',
                            padding: '5px 20px',
                            borderRadius: '50px',
                            border: '3px solid #1e293b',
                            fontWeight: '900',
                            display: 'inline-block',
                            marginTop: '10px'
                        }}>
                            SCIENCE AGENT: {user.username.toUpperCase()}
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <button className="bouncy-btn" onClick={() => navigateTo('role-selection')} style={{ fontSize: '0.9rem', padding: '10px 25px' }}>BACK TO LAB</button>
                        <button className="bouncy-btn" onClick={logout} style={{ fontSize: '0.9rem', padding: '10px 25px', background: 'var(--color-toy-red)', color: 'white' }}>EXIT LAB</button>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
                    {/* Left Column: Stats & Stickers */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        <div className="cartoon-panel" style={{ padding: '30px' }}>
                            <h3 style={{ marginBottom: '25px', fontSize: '1.5rem', fontWeight: '900' }}>⭐ MY BRAIN POWER</h3>
                            {Object.entries(stats)
                                .filter(([key]) => ['physics', 'chemistry', 'biology'].includes(key))
                                .map(([subject, value]) => (
                                    <div key={subject} style={{ marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', marginBottom: '8px', fontWeight: 'bold' }}>
                                            <span style={{ textTransform: 'uppercase' }}>{subject}</span>
                                            <span>{value}%</span>
                                        </div>
                                        <div style={{ height: '20px', background: '#e2e8f0', borderRadius: '100px', border: '3px solid #1e293b', overflow: 'hidden' }}>
                                            <div style={{
                                                width: `${value}%`,
                                                height: '100%',
                                                background: subject === 'physics' ? 'var(--color-electric-purple)' : subject === 'chemistry' ? 'var(--color-toxic-green)' : 'var(--color-toy-red)',
                                                transition: 'width 1.5s var(--transition-bouncy)',
                                                borderRadius: '100px'
                                            }} />
                                        </div>
                                    </div>
                                ))}
                        </div>

                        <div className="cartoon-panel" style={{ padding: '30px' }}>
                            <h3 style={{ marginBottom: '25px', fontSize: '1.5rem', fontWeight: '900' }}>🏅 STICKER BOOK ({badges.length})</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                                {badges.map((badge, i) => (
                                    <div key={i} className="animate-pop" style={{ textAlign: 'center', animationDelay: `${i * 0.1}s` }}>
                                        <div style={{
                                            width: '80px',
                                            height: '80px',
                                            background: '#fff',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '3.5rem',
                                            margin: '0 auto 10px auto',
                                            border: '4px solid var(--color-ink-black)',
                                            boxShadow: '4px 4px 0px var(--color-ink-black)',
                                            transform: `rotate(${Math.sin(i) * 15}deg)`,
                                            cursor: 'help'
                                        }} title={badge.name}>
                                            {badge.icon || '🏆'}
                                        </div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: '900', color: 'var(--color-ink-black)' }}>{badge.id?.replace(/-/g, ' ').toUpperCase()}</div>
                                    </div>
                                ))}
                                {badges.length === 0 && (
                                    <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: '20px', color: '#64748b', fontStyle: 'italic', fontWeight: 'bold' }}>
                                        YOUR STICKER BOOK IS EMPTY!<br />GO FINISH A MISSION!
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Mission Log */}
                    <div className="cartoon-panel" style={{ padding: '30px', minHeight: '600px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '-10px', right: '20px', width: '100px', transform: 'rotate(10deg)' }}>
                            <img src={BIO_BUNNY} alt="Bio Bunny" style={{ width: '100%' }} />
                        </div>

                        <h3 style={{ marginBottom: '25px', fontSize: '1.5rem', fontWeight: '900' }}>📓 SCIENCE JOURNAL</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {experiments.map((exp, i) => (
                                <div key={i} className="animate-pop" style={{
                                    background: 'var(--color-sky-blue)',
                                    padding: '25px',
                                    borderRadius: '24px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    border: '4px solid var(--color-ink-black)',
                                    boxShadow: '6px 6px 0px var(--color-ink-black)',
                                    animationDelay: `${i * 0.15}s`
                                }}>
                                    <div>
                                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--color-ink-black)' }}>{exp.name.toUpperCase()}</div>
                                        <div style={{ fontSize: '1rem', color: '#475569', fontWeight: '900' }}>LOGGED ON {new Date(exp.completedAt).toLocaleDateString()}</div>
                                    </div>
                                    <div style={{
                                        color: '#fff',
                                        fontWeight: '900',
                                        fontSize: '2.5rem',
                                        background: 'var(--color-toy-red)',
                                        width: '70px',
                                        height: '70px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '20px',
                                        border: '4px solid var(--color-ink-black)',
                                        boxShadow: '4px 4px 0px var(--color-ink-black)',
                                        transform: 'rotate(-5deg)'
                                    }}>
                                        {exp.rank || 'A+'}
                                    </div>
                                </div>
                            ))}
                            {experiments.length === 0 && (
                                <div style={{ textAlign: 'center', marginTop: '100px' }}>
                                    <div style={{ fontSize: '8rem', margin: '20px 0' }}>📓</div>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '900' }}>YOUR MISSION LOG IS EMPTY!</p>
                                    <p style={{ color: '#64748b', fontWeight: 'bold' }}>Dr. Atom is waiting for your first discovery!</p>
                                    <button className="bouncy-btn" onClick={() => navigateTo('role-selection')} style={{ marginTop: '30px' }}>ENTER THE LAB</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
