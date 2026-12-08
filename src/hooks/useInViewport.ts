import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a section/element intersects the viewport so continuous
 * GPU animations can pause automatically when offscreen.
 */
export function useInViewport<T extends HTMLElement = HTMLElement>(rootMargin = '120px 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView } as const;
}
