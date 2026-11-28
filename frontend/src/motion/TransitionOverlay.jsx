import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const TransitionContext = createContext({
  runWipe: (action) => action?.(),
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

const BRUSH_PATHS = [
  'M -120 120 L 1120 -60',
  'M -120 340 L 1120 140',
  'M -120 560 L 1120 360',
  'M -120 780 L 1120 580',
];

export function TransitionProvider({ children }) {
  const pathRefs = useRef([]);
  const markRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('portfolio-intro-seen') === '1';
    } catch {
      seen = false;
    }

    const paths = pathRefs.current.filter(Boolean);
    if (reduced || seen || !paths.length) return undefined;

    try {
      sessionStorage.setItem('portfolio-intro-seen', '1');
    } catch {
      // Session storage may be blocked in restricted browsing modes.
    }

    setActive(true);
    const lengths = paths.map((el) => el.getTotalLength());
    paths.forEach((el, i) => {
      gsap.set(el, {
        strokeDasharray: lengths[i],
        strokeDashoffset: 0,
        strokeWidth: 320,
      });
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setActive(false);
        paths.forEach((el, i) => gsap.set(el, { strokeDashoffset: lengths[i], strokeWidth: 40 }));
      },
    });

    tl.fromTo(
      markRef.current,
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' },
      0.08
    )
      .to(markRef.current, { autoAlpha: 0, y: -14, duration: 0.35, ease: 'power2.in' }, 0.72)
      .to(
        paths,
        {
          strokeDashoffset: (i) => -lengths[i],
          strokeWidth: 42,
          duration: 0.78,
          stagger: 0.05,
          ease: 'power2.inOut',
        },
        0.78
      );

    return () => tl.kill();
  }, []);

  const runWipe = useCallback((action) => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      action?.();
      return;
    }

    const paths = pathRefs.current.filter(Boolean);
    if (!paths.length) {
      action?.();
      return;
    }

    setActive(true);
    const lengths = paths.map((el) => el.getTotalLength());
    paths.forEach((el, i) => {
      gsap.set(el, {
        strokeDasharray: lengths[i],
        strokeDashoffset: lengths[i],
        strokeWidth: 48,
      });
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setActive(false);
      },
    });

    tl.to(paths, {
      strokeDashoffset: 0,
      strokeWidth: 320,
      duration: 0.38,
      stagger: 0.03,
      ease: 'power2.inOut',
    })
      .add(() => {
        action?.();
      })
      .to(
        paths,
        {
          strokeDashoffset: (i) => -lengths[i],
          strokeWidth: 48,
          duration: 0.42,
          stagger: 0.03,
          ease: 'power2.inOut',
        },
        '+=0.05'
      );
  }, []);

  return (
    <TransitionContext.Provider value={{ runWipe }}>
      {children}
      <div className={`transition-overlay${active ? ' is-active' : ''}`} aria-hidden="true">
        <svg className="transition-overlay__svg" viewBox="0 0 1000 720" preserveAspectRatio="none">
          {BRUSH_PATHS.map((d, i) => (
            <path
              key={d}
              ref={(el) => { pathRefs.current[i] = el; }}
              d={d}
              fill="none"
              stroke="#2a4093"
              strokeWidth="40"
              strokeLinecap="round"
              strokeDasharray="1600"
              strokeDashoffset="1600"
            />
          ))}
        </svg>
        <div ref={markRef} className="transition-overlay__mark">
          SAYYID [MR]
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
