"use client";

import { useState, useEffect, useRef } from "react";

interface UseTypewriterOptions {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

export function useTypewriter({
  words,
  typeSpeed = 80,
  deleteSpeed = 45,
  pauseDuration = 1800,
}: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const wordIndexRef = useRef(0);
  const charIndexRef = useRef(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentWord = words[wordIndexRef.current % words.length];

      if (!isDeleting) {
        // Typing forward
        charIndexRef.current += 1;
        setDisplayText(currentWord.slice(0, charIndexRef.current));

        if (charIndexRef.current === currentWord.length) {
          // Finished typing — pause then start deleting
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDuration);
          return;
        }
        timeout = setTimeout(tick, typeSpeed);
      } else {
        // Deleting
        charIndexRef.current -= 1;
        setDisplayText(currentWord.slice(0, charIndexRef.current));

        if (charIndexRef.current === 0) {
          // Finished deleting — move to next word
          setIsDeleting(false);
          wordIndexRef.current += 1;
          timeout = setTimeout(tick, typeSpeed);
          return;
        }
        timeout = setTimeout(tick, deleteSpeed);
      }
    };

    timeout = setTimeout(tick, typeSpeed);
    return () => clearTimeout(timeout);
  }, [isDeleting, words, typeSpeed, deleteSpeed, pauseDuration]);

  return { displayText, isDeleting };
}
