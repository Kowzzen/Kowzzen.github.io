'use client';

import { useEffect } from 'react';

const amplitudes = [18, 34, 24, 38, 28];

export function HomeParallax() {
  useEffect(() => {
    const frames = Array.from(document.querySelectorAll<HTMLElement>('.contact-print, .proof-image'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrame = 0;

    const update = () => {
      animationFrame = 0;
      if (reducedMotion.matches) {
        frames.forEach((frame) => { frame.style.translate = ''; });
        return;
      }

      frames.forEach((frame, index) => {
        const bounds = frame.getBoundingClientRect();
        const centerOffset = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const progress = Math.max(-1, Math.min(1, centerOffset));
        frame.style.translate = `0 ${Math.round(progress * amplitudes[index])}px`;
      });
    };

    const requestUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    reducedMotion.addEventListener('change', requestUpdate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      reducedMotion.removeEventListener('change', requestUpdate);
      frames.forEach((frame) => { frame.style.translate = ''; });
    };
  }, []);

  return null;
}
