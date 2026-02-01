import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { quizData } from '../../data/quizData';
import BadgePopup from '../ui/BadgePopup';

const QuizScreen = () => {
    const { gameState, navigateTo, unlockBadge } = useGame();
    const questions = quizData[gameState.experimentId] || [];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [showBadgePopup, setShowBadgePopup] = useState(false);

    const PROTON = "/cartoon_assets/proton.png";
    const DR_ATOM = "/cartoon_assets/dr_atom.png";

    const handleOptionSelect = (optionIndex) => {
        if (isAnswered) return;
        setSelectedOption(optionIndex);
        setIsAnswered(true);

        if (optionIndex === questions[currentIndex].correct) {
            setScore(s => s + 1);
        }

        setTimeout(() => {
            if (currentIndex < questions.length - 1) {
                setCurrentIndex(i => i + 1);
                setSelectedOption(null);
                setIsAnswered(false);
            } else {
                setShowResults(true);
            }
        }, 1500);
    };

    const finalPercentage = (score / questions.length) * 100;
    const passed = finalPercentage >= 80;

    const handleFinish = () => {
        if (passed) {
            unlockBadge(`${gameState.experimentId}_master`);
            setShowBadgePopup(true);
        } else {
            navigateTo('experiment');
        }
    };

    if (showBadgePopup) {
        return <BadgePopup badgeId={`${gameState.experimentId}_master`} onClose={() => navigateTo('subject-selection')} />;
    }

    if (showResults) {
        return (
            <div className="cartoon-bg" style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div className="cartoon-panel animate-pop" style={{ width: '560px', padding: '40px', textAlign: 'center', backgroundColor: '#fff' }}>
                    <div className="animate-wiggle" style={{ width: '160px', margin: '0 auto 15px auto' }}>
                        <img src={DR_ATOM} alt="Dr. Atom" style={{ width: '100%' }} />
                    </div>
                    <h1 style={{
                        fontSize: '2.8rem',
                        marginBottom: '10px',
                        color: passed ? 'var(--color-toxic-green)' : 'var(--color-toy-red)',
                        fontWeight: '900',
                        WebkitTextStroke: '2px var(--color-ink-black)',
                        fontFamily: "'Fredoka', sans-serif"
                    }}>
                        {passed ? 'YOU DID IT!' : 'OH NO!'}
                    </h1>
                    <div style={{
                        fontSize: '4.5rem',
                        fontWeight: '900',
                        margin: '15px 0',
                        color: 'var(--color-ink-black)',
                        background: 'var(--color-sunny-yellow)',
                        display: 'inline-block',
                        padding: '10px 30px',
                        borderRadius: '25px',
                        border: '4px solid #000',
                        boxShadow: '5px 5px 0px #000',
                        transform: 'rotate(-3deg)'
                    }}>
                        {finalPercentage}%
                    </div>
                    <p style={{ color: '#64748b', fontSize: '1.2rem', margin: '30px 0', fontWeight: 'bold' }}>
                        {passed
                            ? "AMAZING! You are a Science Master!"
                            : "Not quite 80%. Let's try again!"}
                    </p>
                    <button className="bouncy-btn" onClick={handleFinish} style={{ width: '100%', fontSize: '1.3rem', background: passed ? 'var(--color-toxic-green)' : 'var(--color-toy-red)' }}>
                        {passed ? 'COLLECT MEDAL' : 'TRY AGAIN'}
                    </button>
                </div>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];

    return (
        <div className="cartoon-bg" style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px', overflow: 'hidden' }}>
            {/* Header Content */}
            <div style={{ width: '100%', maxWidth: '800px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '10px', zIndex: 10 }}>
                {/* Header with Proton */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '15px' }}>
                    <div className="animate-wiggle" style={{ width: '90px' }}>
                        <img src={PROTON} alt="Proton" style={{ width: '100%' }} />
                    </div>
                    <div style={{
                        background: 'white',
                        padding: '10px 15px',
                        borderRadius: '20px',
                        borderBottomLeftRadius: '0',
                        border: '3px solid #000',
                        fontWeight: '900',
                        fontSize: '0.9rem',
                        boxShadow: '4px 4px 0px #000',
                        marginBottom: '10px',
                        color: 'var(--color-ink-black)'
                    }}>
                        "{currentIndex + 1}/{questions.length}! You got this!"
                    </div>
                </div>
                {/* Score */}
                <div style={{
                    color: 'white',
                    fontWeight: '900',
                    fontSize: '1.1rem',
                    background: 'var(--color-toy-red)',
                    padding: '6px 15px',
                    borderRadius: '50px',
                    border: '3px solid #000',
                    boxShadow: '4px 4px 0px #000',
                    marginBottom: '10px'
                }}>
                    SCORE: {score}
                </div>
            </div>

            {/* Science Progress Meter (Chemical Tube) */}
            <div style={{
                width: '100%',
                maxWidth: '800px',
                height: '25px',
                background: '#e2e8f0',
                borderRadius: '50px',
                marginBottom: '20px',
                position: 'relative',
                border: '4px solid #000',
                boxShadow: '4px 4px 0px #000',
                overflow: 'hidden'
            }}>
                <div style={{
                    height: '100%',
                    width: `${((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%`,
                    background: 'var(--color-toxic-green)',
                    transition: 'width 0.5s var(--transition-bouncy)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#000',
                    fontWeight: '900',
                    fontSize: '0.8rem'
                }}>
                    {Math.round(((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100)}% COMPLETE
                </div>
            </div>

            {/* Question Card */}
            <div className="cartoon-panel animate-pop" style={{ width: '100%', maxWidth: '800px', padding: '25px', marginBottom: '10px', backgroundColor: '#fff' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '20px', lineHeight: '1.3', fontWeight: '900', color: 'var(--color-ink-black)' }}>
                    {currentQuestion?.question}
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                    {currentQuestion?.options.map((option, idx) => {
                        let btnColor = '#fff';
                        let textColor = 'var(--color-ink-black)';
                        let scale = '1';

                        if (isAnswered) {
                            if (idx === currentQuestion.correct) {
                                btnColor = 'var(--color-toxic-green)';
                                textColor = '#fff';
                                scale = '1.02';
                            } else if (idx === selectedOption) {
                                btnColor = 'var(--color-toy-red)';
                                textColor = '#fff';
                            }
                        }

                        return (
                            <button
                                key={idx}
                                onClick={() => handleOptionSelect(idx)}
                                className={`bouncy-btn ${!isAnswered ? 'hover-pop' : ''}`}
                                style={{
                                    textAlign: 'left',
                                    padding: '12px 25px',
                                    fontSize: '1.1rem',
                                    borderRadius: '18px',
                                    background: btnColor,
                                    color: (isAnswered && (idx === currentQuestion.correct || idx === selectedOption)) ? '#fff' : 'var(--color-ink-black)',
                                    cursor: isAnswered ? 'default' : 'pointer',
                                    position: 'relative',
                                    transform: `scale(${scale})`,
                                    transition: 'all 0.3s var(--transition-bouncy)',
                                    fontWeight: '900',
                                    WebkitTextStroke: (isAnswered && (idx === currentQuestion.correct || idx === selectedOption)) ? '1px #000' : 'none'
                                }}
                            >
                                <span style={{ marginRight: '15px', opacity: 0.5 }}>{String.fromCharCode(65 + idx)}.</span>
                                {option}

                                {isAnswered && idx === currentQuestion.correct && (
                                    <span style={{ position: 'absolute', right: '25px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.8rem' }}>🌟</span>
                                )}
                                {isAnswered && idx === selectedOption && idx !== currentQuestion.correct && (
                                    <span style={{ position: 'absolute', right: '25px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.8rem' }}>💥</span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <style>{`
                .hover-pop:hover {
                    transform: scale(1.01) rotate(0.5deg);
                    background: var(--color-sky-blue) !important;
                }
            `}</style>
        </div>
    );
};

export default QuizScreen;
