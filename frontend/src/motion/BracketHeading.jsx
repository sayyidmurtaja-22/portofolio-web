import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function BracketHeading({ as: Tag = 'h2', className = '', children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        yPercent: 32,
        rotateX: -40,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        transformOrigin: 'top center',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={ref} className={`bracket-label${className ? ' ' + className : ''}`}>
      <span className="bracket-char" aria-hidden="true">[</span>
      <span>{children}</span>
      <span className="bracket-char" aria-hidden="true">]</span>
    </Tag>
  );
}
