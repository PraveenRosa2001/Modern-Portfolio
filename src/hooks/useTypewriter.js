import { useState, useEffect } from 'react';

export function useTypewriter(words, typingSpeed = 100, deletingSpeed = 50, pauseTime = 1800) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setSubIndex(words[index % words.length].length);
      return;
    }

    if (isPaused) {
      const timer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseTime);
      return () => clearTimeout(timer);
    }

    const currentWord = words[index % words.length];

    if (!isDeleting && subIndex === currentWord.length) {
      setIsPaused(true);
      return;
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timer = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [subIndex, index, isDeleting, isPaused, words, typingSpeed, deletingSpeed, pauseTime]);

  const currentWord = words[index % words.length] || '';
  const displayText = currentWord.substring(0, subIndex);

  return displayText;
}
