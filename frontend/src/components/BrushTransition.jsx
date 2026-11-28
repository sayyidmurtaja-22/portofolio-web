import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';

const WIPE_PATHS = [
  'M -120 140 L 1120 -60',
  'M -120 380 L 1120 180',
  'M -120 620 L 1120 420',
];

export default function BrushTransition() {
  const { t } = useLanguage();
  const wrapRef = useRef(null);
  const pathRefs = useRef([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !wrapRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const paths = pathRefs.current.filter(Boolean);
    if (!paths.length) return undefined;

    const ctx = gsap.context(() => {
      const lengths = paths.map((el) => el.getTotalLength());
      paths.forEach((el, i) => {
        gsap.set(el, {
          strokeDasharray: lengths[i],
          strokeDashoffset: lengths[i],
          strokeWidth: 44,
        });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        strokeWidth: 360,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 55%',
          end: 'bottom 25%',
          scrub: true,
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="brush-transition" data-theme-section="light" aria-hidden="true">
      <div className="brush-transition__content">
        <p className="brush-transition__eyebrow">[ {t('Skills in practice')} ]</p>
        <p className="brush-transition__statement">
          {t('Small details.')}
          <span>{t('Reliable apps.')}</span>
        </p>
      </div>
      <svg className="brush-transition__svg" viewBox="0 0 1000 720" preserveAspectRatio="none">
        {WIPE_PATHS.map((d, i) => (
          <path
            key={d}
            ref={(el) => { pathRefs.current[i] = el; }}
            d={d}
            fill="none"
            stroke="#2a4093"
            strokeWidth="44"
            strokeLinecap="round"
            strokeDasharray="1600"
            strokeDashoffset="1600"
          />
        ))}
      </svg>
    </div>
  );
}
