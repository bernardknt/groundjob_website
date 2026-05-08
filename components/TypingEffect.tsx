import React, { useState, useEffect } from 'react';

interface TypingEffectProps {
    phrases: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
    className?: string;
}

export const TypingEffect: React.FC<TypingEffectProps> = ({
    phrases,
    typingSpeed = 50,
    deletingSpeed = 30,
    pauseDuration = 2000,
    className = ''
}) => {
    const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[currentPhraseIndex];

        if (isPaused) {
            const pauseTimeout = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(true);
            }, pauseDuration);
            return () => clearTimeout(pauseTimeout);
        }

        if (!isDeleting && currentText === currentPhrase) {
            // Finished typing, pause before deleting
            setIsPaused(true);
            return;
        }

        if (isDeleting && currentText === '') {
            // Finished deleting, move to next phrase
            setIsDeleting(false);
            setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
            return;
        }

        const timeout = setTimeout(
            () => {
                if (isDeleting) {
                    // Delete one character
                    setCurrentText(currentPhrase.substring(0, currentText.length - 1));
                } else {
                    // Type one character
                    setCurrentText(currentPhrase.substring(0, currentText.length + 1));
                }
            },
            isDeleting ? deletingSpeed : typingSpeed
        );

        return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentPhraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration, isPaused]);

    return (
        <span className={className}>
            "{currentText}
            <span className="animate-pulse">|</span>"
        </span>
    );
};
