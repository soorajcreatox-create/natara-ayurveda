import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for scroll-triggered reveal animations using IntersectionObserver.
 * @param {number} threshold - Visibility threshold (0–1)
 * @param {boolean} once - If true, stays visible after first trigger
 * @returns {[React.RefObject, boolean]}
 */
export function useScrollReveal(threshold = 0.1, once = true) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, isVisible];
}
