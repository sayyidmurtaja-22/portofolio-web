import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';
import PillButton from '../motion/PillButton';

const CONTACTS = [
  { label: 'Email', text: 'sayyid.tw@gmail.com', href: 'mailto:sayyid.tw@gmail.com' },
  { label: 'Phone', text: '0882-0034-31868', href: 'tel:+62882003431868' },
  { label: 'LinkedIn', text: 'Sayyid Murtaja', href: 'https://www.linkedin.com/in/sayyidmurtaja' },
  { label: 'GitHub', text: 'sayyidmurtaja-22', href: 'https://github.com/sayyidmurtaja-22' },
];

const FLOATING_WORDS = [
  { text: 'CONTACT', top: '10%', left: '8%' },
  { text: 'KONTAK', top: '16%', left: '72%' },
  { text: 'FULLSTACK', top: '30%', left: '14%' },
  { text: 'MANUAL QA', top: '28%', left: '78%' },
  { text: 'WEBGIS', top: '52%', left: '6%' },
  { text: 'COLLABORATE', top: '48%', left: '74%' },
  { text: 'CONTACTO', top: '74%', left: '12%' },
  { text: 'KONTAKT', top: '78%', left: '76%' },
  { text: 'CONNECT', top: '86%', left: '42%' },
];

export default function Contact() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.contact-float-word').forEach((word, index) => {
        gsap.fromTo(
          word,
          { y: 60 + (index % 3) * 28, scale: 0.72, opacity: 0.04 },
          {
            y: -70 - (index % 3) * 24,
            scale: 1.18,
            opacity: 0.16,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      gsap.from('.contact-inner', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-dark"
      data-theme-section="dark"
    >
      <div className="contact-words-layer" aria-hidden="true">
        {FLOATING_WORDS.map((word) => (
          <span
            key={word.text}
            className="contact-float-word"
            style={{ top: word.top, left: word.left }}
          >
            {word.text}
          </span>
        ))}
      </div>

      <div className="section-shell contact-inner">
        <p className="section-label" style={{ color: 'rgba(226, 225, 225, 0.72)' }}>
          [ {t('Contact')} ]
        </p>
        <h2 className="contact-giant-title">{t('Contact')}</h2>
        <p className="contact-subtitle">
          {t('Have a role or a website project in mind? You can reach me through any of these channels.')}
        </p>

        <div className="contact-cta-row">
          <PillButton as="a" href="mailto:sayyid.tw@gmail.com" variant="light">
            {t('Email me')}
          </PillButton>
          <PillButton as="a" href="#resume" variant="cobalt">
            {t('View CV')}
          </PillButton>
        </div>

        <dl className="contact-list">
          {CONTACTS.map((contact) => (
            <div key={contact.label}>
              <dt>{t(contact.label)}</dt>
              <dd>
                <a
                  href={contact.href}
                  target={contact.href.startsWith('https') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {contact.text}
                  <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
