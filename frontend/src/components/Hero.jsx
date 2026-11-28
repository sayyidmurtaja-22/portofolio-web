import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';
import { usePageTransition } from '../motion/TransitionOverlay';
import PillButton from '../motion/PillButton';

export default function Hero() {
  const { language, setLanguage, t } = useLanguage();
  const { runWipe } = usePageTransition();
  const heroRef = useRef(null);
  const wordmarkRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !heroRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity,visibility',
      });

      gsap.to(wordmarkRef.current, {
        yPercent: -24,
        scale: 0.86,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(portraitRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const toggleLanguage = () => {
    const next = language === 'id' ? 'en' : 'id';
    runWipe(() => setLanguage(next));
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-editorial"
      data-theme-section="light"
    >
      <div className="hero-wordmark-wrap" ref={wordmarkRef} data-hero-reveal>
        <h1 className="hero-wordmark">
          SAYYID <span className="hero-wordmark__bracket">[MR]</span>
          <span className="sr-only">
            {' '}— Muhammad Sayyid Murtaja, {t('Fullstack Development & QA')}
          </span>
        </h1>
      </div>

      <div className="hero-stage">
        <figure className="hero-portrait-wrap" ref={portraitRef} data-hero-reveal>
          <div className="hero-portrait-aura" aria-hidden="true" />
          <img
            src="/sayyid_murtaja-removebg-preview.png"
            alt={t('Portrait of Muhammad Sayyid Murtaja, Fullstack Developer and Manual QA')}
            className="hero-portrait-img"
            width="408"
            height="612"
            fetchPriority="high"
          />
        </figure>
      </div>

      <div className="hero-bottom-bar" data-hero-reveal>
        <div className="action-row">
          <span className="hero-role-pill">
            <span>{t('Fullstack Engineer & QA Automation')}</span>
          </span>
          <PillButton as="a" href="#projects" variant="dark">
            {t('View my projects')}
          </PillButton>
        </div>

        <div className="hero-location-box">
          <div className="hero-location-text">
            <span>{t('Tangerang, Banten, Indonesia')}</span>
            <span className="hero-location-sub">{t('Open to work')} · {t('TypeScript · Playwright · WebGIS')}</span>
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            className="hero-lang-trigger"
            aria-label={t('Switch language')}
          >
            <span className="hero-lang-tooltip">
              {language === 'id' ? 'Switch to EN' : 'Ganti ke ID'}
            </span>
            <svg
              className="wireframe-globe"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="15" />
              <ellipse cx="18" cy="18" rx="7.5" ry="15" />
              <line x1="3" y1="18" x2="33" y2="18" />
              <path d="M5.5 11.5 C 12 14.5, 24 14.5, 30.5 11.5" />
              <path d="M5.5 24.5 C 12 21.5, 24 21.5, 30.5 24.5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
