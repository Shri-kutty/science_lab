import React from 'react';

const TeacherOverlay = ({ teacherImg, onTakeQuiz }) => {
    const DR_ATOM = "/cartoon_assets/dr_atom.png";

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(30, 41, 59, 0.95)',
            zIndex: 2500,
            overflow: 'hidden',
            padding: '15px'
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: '600px',
                textAlign: 'center'
            }}>
                {/* Dr. Atom Greeting */}
                <div className="animate-wiggle" style={{ width: '220px', marginBottom: '5px' }}>
                    <img
                        src={DR_ATOM}
                        alt="Dr. Atom"
                        style={{ width: '100%', filter: 'drop-shadow(6px 6px 0px rgba(0,0,0,0.2))' }}
                    />
                </div>

                <div className="cartoon-panel animate-pop" style={{
                    padding: '30px 40px',
                    backgroundColor: '#fff',
                    position: 'relative'
                }}>
                    <h2 style={{
                        color: 'var(--color-toxic-green)',
                        marginBottom: '10px',
                        fontSize: '2rem',
                        fontWeight: '900',
                        WebkitTextStroke: '1.2px #000'
                    }}>CONGRATULATIONS!</h2>

                    <p style={{
                        color: 'var(--color-ink-black)',
                        fontSize: '1.2rem',
                        lineHeight: '1.4',
                        marginBottom: '25px',
                        fontWeight: 'bold'
                    }}>
                        "Excellent work in the lab! Now, demonstrate your knowledge in the final evaluation to earn your medal!"
                    </p>

                    <button
                        className="bouncy-btn"
                        onClick={onTakeQuiz}
                        style={{
                            fontSize: '1.3rem',
                            padding: '12px 40px',
                            background: 'var(--color-sunny-yellow)'
                        }}
                    >
                        START EVALUATION ✍️
                    </button>

                    {/* Speech Bubble Pointer */}
                    <div style={{
                        position: 'absolute',
                        top: '-20px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '0',
                        height: '0',
                        borderLeft: '20px solid transparent',
                        borderRight: '20px solid transparent',
                        borderBottom: '20px solid #000'
                    }} />
                    <div style={{
                        position: 'absolute',
                        top: '-14px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '0',
                        height: '0',
                        borderLeft: '16px solid transparent',
                        borderRight: '16px solid transparent',
                        borderBottom: '16px solid #fff'
                    }} />
                </div>
            </div>
        </div>
    );
};

export default TeacherOverlay;
