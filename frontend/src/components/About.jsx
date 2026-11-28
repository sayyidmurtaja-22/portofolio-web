import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';
import BracketHeading from '../motion/BracketHeading';
import PillButton from '../motion/PillButton';

export default function About() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-editorial"
      data-theme-section="light"
    >
      <div className="section-shell">
        <div className="about-display-row">
          <h2 className="about-display-title" data-about-reveal>
            {t('I build web apps.')}
            <br />
            <em>{t('And test them.')}</em>
          </h2>
          <p className="about-display-sub" data-about-reveal>
            {t('Fullstack engineer and Marine Science graduate who builds TypeScript backends (NestJS, Hono) on PostgreSQL, React and Astro frontends, and automated Playwright E2E tests.')}
          </p>
        </div>

        <div className="about-body-split">
          <dl className="about-facts" data-about-reveal>
            <div className="about-fact-item">
              <dt>{t('Name')}</dt>
              <dd>Muhammad Sayyid Murtaja</dd>
            </div>
            <div className="about-fact-item">
              <dt>{t('Focus')}</dt>
              <dd>{t('Fullstack Engineer & QA Automation')}</dd>
            </div>
            <div className="about-fact-item">
              <dt>{t('Education')}</dt>
              <dd>{t('Bachelor of Marine Science (S.Kel.)')}</dd>
            </div>
            <div className="about-fact-item">
              <dt>{t('Languages')}</dt>
              <dd>{t('Indonesian (Native) · English (Professional Working Proficiency)')}</dd>
            </div>
          </dl>

          <div className="about-copy-col" data-about-reveal>
            <BracketHeading as="h3" className="about-bracket-title">
              {t('About me')}
            </BracketHeading>
            <p className="lead">
              {t('I’m Muhammad Sayyid Murtaja, a Marine Science graduate from Universitas Jenderal Soedirman focusing on fullstack engineering and automated software testing.')}
            </p>
            <p>
              {t('I co-founded Gaplab, a practice-first coding platform, where I own the Drizzle/PostgreSQL core data layer, Hono REST API scaffold, authentication safety spikes, and Astro marketing site on Cloudflare Workers.')}
            </p>
            <p>
              {t('During my Junior Developer internship at Wiratek Solusi Asia, I built NestJS APIs and Handlebars interfaces for Kesatria LMS, and automated Playwright E2E tests alongside SIT/UAT verification for ASABRI YANDU NextGen.')}
            </p>
            <p>
              {t('My background in data and spatial analysis also carries into weather station dashboards, marine research catalogs, 3D WebGIS, and freelance WordPress websites.')}
            </p>
            <div className="action-row">
              <PillButton as="a" href="#resume" variant="cobalt">
                {t('View CV')}
              </PillButton>
              <a href="#experience" className="text-link">
                {t('Read about my work experience')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
