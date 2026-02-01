import { useState, useEffect, useRef, useCallback } from 'react';
import { personas, responses } from '../data/voiceData';

const useVoiceAssistant = (subject = 'general', onAIQuery = null) => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [activePersona, setActivePersona] = useState(personas.general);

    const recognitionRef = useRef(null);
    const finalTranscriptRef = useRef('');
    const isSpeakingRef = useRef(false);
    const silenceTimerRef = useRef(null);

    useEffect(() => {
        setActivePersona(personas[subject] || personas.general);
    }, [subject]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
        }
    }, [isListening]);

    const speak = useCallback((text, onComplete = null) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);

            utterance.onstart = () => { isSpeakingRef.current = true; };
            utterance.onend = () => {
                isSpeakingRef.current = false;
                if (onComplete) onComplete();
            };
            utterance.onerror = () => {
                isSpeakingRef.current = false;
                if (onComplete) onComplete();
            };

            const voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
                if (subject === 'physics') utterance.pitch = 0.8;
                if (subject === 'chemistry') utterance.pitch = 1.2;
                if (subject === 'biology') utterance.rate = 0.9;
            }

            window.speechSynthesis.speak(utterance);
        } else if (onComplete) {
            onComplete();
        }
    }, [subject]);

    const processCommand = async (text) => {
        if (!text.trim()) return;

        const lowerText = text.toLowerCase();
        let foundResponse = responses.find(r =>
            r.keywords.some(k => lowerText.includes(k))
        );

        if (foundResponse) {
            let reply = foundResponse.getReply(subject);
            setResponse(reply);
            speak(reply);
        } else if (onAIQuery) {
            setIsThinking(true);
            setResponse("Analyzing your observation...");
            const aiReply = await onAIQuery(text);
            setResponse(aiReply);
            speak(aiReply);
            setIsThinking(false);
        } else {
            let reply = "I've noted your input. Fascinating!";
            setResponse(reply);
            speak(reply);
        }
    };

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false; // Stop after one session
            recognitionRef.current.lang = 'en-US';
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onstart = () => {
                setIsListening(true);
                finalTranscriptRef.current = '';
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
                if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

                if (finalTranscriptRef.current) {
                    processCommand(finalTranscriptRef.current);
                }
            };

            recognitionRef.current.onresult = (event) => {
                if (isSpeakingRef.current) return;

                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const result = event.results[i];
                    if (result.isFinal) {
                        finalTranscript += result[0].transcript + ' ';
                    } else {
                        interimTranscript += result[0].transcript;
                    }
                }

                if (finalTranscript) {
                    finalTranscriptRef.current += finalTranscript;
                }

                setTranscript(finalTranscriptRef.current + interimTranscript);
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech Recognition Error", event.error);
                if (event.error !== 'no-speech') {
                    setIsListening(false);
                }
            };
        }

        return () => {
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        };
    }, [subject, onAIQuery, stopListening]);

    const startListening = () => {
        if (recognitionRef.current && !isListening) {
            setTranscript('');
            setResponse(''); // Clear previous response

            try {
                recognitionRef.current.start();
            } catch (e) {
                console.error("Start Error", e);
            }
        }
    };

    return {
        isListening,
        transcript,
        response,
        isThinking,
        activePersona,
        startListening,
        stopListening
    };
};

export default useVoiceAssistant;
