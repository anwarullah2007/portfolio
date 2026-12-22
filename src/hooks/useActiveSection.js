import { useEffect, useRef, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState('');
  const activeRef = useRef('');

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionIds?.length) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        let nextActive = '';
        if (visibleMap.size > 0) {
          // Pick the intersecting section closest to the top reading zone
          let bestTop = Infinity;
          for (const [id, top] of visibleMap.entries()) {
            const distance = Math.abs(top);
            if (distance < bestTop) {
              bestTop = distance;
              nextActive = id;
            }
          }
        }

        if (nextActive !== activeRef.current) {
          activeRef.current = nextActive;
          setActiveSection(nextActive);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}
