import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';

const LoginScreen = () => {
    const { login, signup } = useGame();
    const [isSignup, setIsSignup] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const PROTON = "/cartoon_assets/proton.png";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (isSignup) {
                await signup(username, password);
            } else {
                await login(username, password);
            }
        } catch (err) {
            setError(err.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="cartoon-bg" style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
        }}>
            {/* Background Mascot Accessory */}
            <div className="animate-wiggle" style={{
                position: 'absolute',
                bottom: '-20px',
                right: '50px',
                zIndex: 5,
                width: '350px',
                opacity: 0.9,
                pointerEvents: 'none'
            }}>
                <img src={PROTON} alt="Proton" style={{ width: '100%' }} />
            </div>

            <div className="cartoon-panel animate-pop" style={{
                width: '450px',
                padding: '50px',
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                backgroundColor: '#fff'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{isSignup ? '📝' : '🔑'}</div>
                    <h2 style={{
                        fontSize: '3rem',
                        margin: '0',
                        color: 'var(--color-ink-black)',
                        fontWeight: '900',
                        fontFamily: "'Fredoka', sans-serif"
                    }}>
                        {isSignup ? 'JOIN US!' : 'HELLO!'}
                    </h2>
                    <p style={{ color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        {isSignup ? 'CREATE YOUR SCIENCE ID' : 'ENTER YOUR SECRET LAB'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontWeight: '900', color: 'var(--color-ink-black)', fontSize: '0.9rem' }}>STUDENT NAME</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Type your name..."
                            style={{
                                border: '3px solid var(--color-ink-black)',
                                borderRadius: '12px',
                                padding: '15px',
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                color: 'var(--color-ink-black)',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontWeight: '900', color: 'var(--color-ink-black)', fontSize: '0.9rem' }}>SECRET CODE</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="******"
                            style={{
                                border: '3px solid var(--color-ink-black)',
                                borderRadius: '12px',
                                padding: '15px',
                                fontSize: '1.1rem',
                                outline: 'none'
                            }}
                        />
                    </div>

                    {error && (
                        <div style={{
                            color: 'white',
                            fontSize: '0.9rem',
                            textAlign: 'center',
                            background: 'var(--color-toy-red)',
                            padding: '12px',
                            borderRadius: '12px',
                            border: '2px solid black',
                            fontWeight: 'bold'
                        }}>
                            Oops! {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bouncy-btn"
                        style={{
                            marginTop: '10px',
                            background: loading ? '#cbd5e1' : 'var(--color-sunny-yellow)',
                        }}
                    >
                        {loading ? 'WAITING...' : (isSignup ? 'LET\'S GO!' : 'LOG IN')}
                    </button>
                </form>

                <button
                    onClick={() => setIsSignup(!isSignup)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-ink-black)',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        textDecoration: 'underline'
                    }}
                >
                    {isSignup ? 'ALREADY HAVE AN ID?' : 'NEW HERE? CLICK ME!'}
                </button>
            </div>

            {/* Floating Science Doodles */}
            <div style={{ position: 'absolute', top: '10%', right: '15%', fontSize: '5rem', opacity: 0.1 }}>🪐</div>
            <div style={{ position: 'absolute', top: '70%', left: '10%', fontSize: '5rem', opacity: 0.1 }}>⚡</div>
        </div>
    );
};

export default LoginScreen;
