import React, { createContext, useState, useContext } from 'react';
import useVoiceAssistant from '../hooks/useVoiceAssistant';
import { getScientificExplanation } from '../services/geminiService';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
    const [gameState, setGameState] = useState({
        screen: 'splash', // splash, login, role-selection, subject-selection, experiment, dashboard
        userRole: null,
        subject: null,
        experimentId: null,
        user: JSON.parse(localStorage.getItem('lab_user')) || null,
        badges: [],
        voiceAssistantActive: false,
    });

    const API_URL = "http://localhost:5000/api";

    const login = async (username, password) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);

        localStorage.setItem('lab_user', JSON.stringify(data.user));
        setGameState(prev => ({ ...prev, user: data.user, screen: 'role-selection' }));
    };

    const signup = async (username, password) => {
        const res = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);

        localStorage.setItem('lab_user', JSON.stringify(data.user));
        setGameState(prev => ({ ...prev, user: data.user, screen: 'role-selection' }));
    };

    const logout = () => {
        localStorage.removeItem('lab_user');
        setGameState(prev => ({ ...prev, user: null, screen: 'splash' }));
    };

    const syncProgress = async (experimentId, experimentName, rank, badge) => {
        if (!gameState.user) return;

        try {
            const res = await fetch(`${API_URL}/user/progress`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: gameState.user._id,
                    experimentId,
                    experimentName,
                    rank,
                    badge
                })
            });
            const data = await res.json();
            if (res.ok) {
                setGameState(prev => ({ ...prev, user: data.user }));
                localStorage.setItem('lab_user', JSON.stringify(data.user));
            }
        } catch (err) {
            console.error("Failed to sync progress:", err);
        }
    };

    const navigateTo = (screen, payload = {}) => {
        setGameState(prev => ({
            ...prev,
            screen,
            ...payload
        }));
    };

    const setRole = (role) => {
        setGameState(prev => ({ ...prev, userRole: role, screen: 'subject-selection' }));
    };

    const selectSubject = (subject) => {
        setGameState(prev => ({ ...prev, subject }));
    };

    const startExperiment = (experimentId) => {
        setGameState(prev => ({ ...prev, experimentId, screen: 'experiment' }));
    };

    const unlockBadge = (badgeId) => {
        setGameState(prev => {
            if (prev.badges.includes(badgeId)) return prev;
            return { ...prev, badges: [...prev.badges, badgeId] };
        });
    };

    /* Badge Logic Integration */
    const checkAndUnlockBadges = (stats) => {
        const newBadges = [];
        if (stats.time < 30) newBadges.push({ id: 'speed_demon', name: 'Speed Demon', icon: '⚡' });
        if (stats.mistakes === 0) newBadges.push({ id: 'precision', name: 'Precision Specialist', icon: '🎯' });

        if (newBadges.length > 0) {
            // Sync with backend if needed
            return newBadges;
        }
        return [];
    };

    /* Voice Assistant Integration */
    const [manualAIResponse, setManualAIResponse] = useState("");
    const [isThinking, setIsThinking] = useState(false);

    const handleVoiceQuery = async (query) => {
        setIsThinking(true);
        const response = await getScientificExplanation(gameState.experimentId, gameState.userRole, query, gameState.subject);
        setManualAIResponse(response);
        setIsThinking(false);
        return response;
    };

    const {
        isListening,
        transcript,
        response: interactiveResponse,
        isThinking: isVoiceThinking,
        activePersona,
        startListening,
        stopListening
    } = useVoiceAssistant(gameState.subject, handleVoiceQuery);

    const triggerScenario = async (scenario) => {
        setIsThinking(true);
        setManualAIResponse("Thinking...");
        const response = await getScientificExplanation(gameState.experimentId, gameState.userRole, scenario, gameState.subject);
        setManualAIResponse(response);
        setIsThinking(false);
    };

    const value = {
        gameState,
        navigateTo,
        setRole,
        selectSubject,
        startExperiment,
        unlockBadge,
        checkAndUnlockBadges,
        syncProgress,
        login,
        signup,
        logout,
        setGameState,
        triggerScenario,
        voice: {
            isListening,
            transcript,
            aiResponse: manualAIResponse || interactiveResponse,
            isThinking: isThinking || isVoiceThinking,
            activePersona,
            startListening,
            stopListening
        }
    };

    return (
        <GameContext.Provider value={value}>
            {children}
        </GameContext.Provider>
    );
};
