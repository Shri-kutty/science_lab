import React from 'react';

const ResultModal = ({ result, onRetry, onContinue }) => {
    const isPass = result === 'pass';

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(30, 41, 59, 0.9)',
            zIndex: 2000,
            padding: '15px'
        }}>
            <div className="cartoon-panel animate-pop" style={{
                maxWidth: '380px',
                width: '100%',
                padding: '25px',
                textAlign: 'center',
                backgroundColor: '#fff',
                position: 'relative'
            }}>
                <div style={{
                    fontSize: '4rem',
                    marginBottom: '10px',
                    filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.1))'
                }}>
                    {isPass ? '🌟' : '💥'}
                </div>

                <h1 style={{
                    color: isPass ? 'var(--color-toxic-green)' : 'var(--color-toy-red)',
                    fontSize: '2.2rem',
                    marginBottom: '8px',
                    fontWeight: '900',
                    WebkitTextStroke: '1.5px #000',
                    fontFamily: "'Fredoka', sans-serif"
                }}>
                    {isPass ? 'SUCCESS!' : 'TRY AGAIN!'}
                </h1>

                <p style={{
                    color: 'var(--color-ink-black)',
                    fontSize: '1.1rem',
                    marginBottom: '25px',
                    fontWeight: 'bold'
                }}>
                    {isPass
                        ? "Great job, Scientist!"
                        : "The experiment failed. Try again!"}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {isPass ? (
                        <button className="bouncy-btn" onClick={onContinue} style={{ background: 'var(--color-toxic-green)', padding: '12px' }}>
                            CONTINUE TO QUIZ 🚀
                        </button>
                    ) : (
                        <button className="bouncy-btn" style={{ background: 'var(--color-toy-red)', padding: '12px' }} onClick={onRetry}>
                            RE-SIMULATE 🧪
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResultModal;
