import { useEffect, useState } from 'react';

/**
 * Theo dõi id của section đang nằm trong vùng nhìn thấy để highlight mục điều hướng.
 *
 * @param {string[]} sectionIds
 * @returns {string}
 */
export function useActiveSection(sectionIds = []) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');
  const idsKey = sectionIds.join(',');

  useEffect(() => {
    if (!idsKey || typeof IntersectionObserver === 'undefined') return;

    const ids = idsKey.split(',');
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = '';
        let bestRatio = 0;
        for (const id of ids) {
          const ratio = visibleMap.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [idsKey]);

  return activeId;
}
