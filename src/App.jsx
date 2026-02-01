import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import SplashScreen from './components/screens/SplashScreen';
import LoginScreen from './components/screens/LoginScreen';
import Dashboard from './components/screens/Dashboard';
import RoleSelection from './components/screens/RoleSelection';
import SubjectSelection from './components/screens/SubjectSelection';
import ExperimentShell from './components/ExperimentShell';
import QuizScreen from './components/screens/QuizScreen';

const GameContainer = () => {
  const { gameState, navigateTo, logout } = useGame();

  const renderScreen = () => {
    switch (gameState.screen) {
      case 'splash':
        return <SplashScreen />;
      case 'login':
        return <LoginScreen />;
      case 'dashboard':
        return <Dashboard />;
      case 'role-selection':
        return <RoleSelection />;
      case 'subject-selection':
        return <SubjectSelection />;
      case 'experiment':
        return <ExperimentShell />;
      case 'quiz':
        return <QuizScreen />;
      default:
        return <SplashScreen />;
    }
  };

  return (
    <div className="game-container" style={{ width: '100%', height: '100%', position: 'relative' }}>
      {gameState.user && gameState.screen !== 'dashboard' && (
        <div
          style={{
            position: 'absolute',
            top: '20px',
            right: '25px',
            zIndex: 100,
            display: 'flex',
            gap: '10px'
          }}
        >
          <div
            onClick={() => navigateTo('dashboard')}
            style={{
              cursor: 'pointer',
              padding: '10px 15px',
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid #22d3ee',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#fff',
              boxShadow: '0 0 15px rgba(34, 211, 238, 0.3)'
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>👤</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{gameState.user.username.toUpperCase()}</span>
          </div>

          <button
            onClick={logout}
            className="sci-fi-btn"
            style={{
              padding: '10px 15px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid #ef4444',
              borderRadius: '12px',
              fontSize: '0.7rem',
              color: '#ef4444'
            }}
          >
            LOGOUT
          </button>
        </div>
      )}
      {renderScreen()}
    </div>
  );
};

function App() {
  return (
    <GameProvider>
      <GameContainer />
    </GameProvider>
  );
}

export default App;
