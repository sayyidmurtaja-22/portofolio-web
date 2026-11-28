import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const footerRef = useRef(null);
  const homeAnchor = (id) => (pathname === '/' ? '#' : '/#') + id;

  useEffect(() => {
    if (typeof window === 'undefined' || !footerRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.footer-bracket--left', {
        xPercent: -120,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          end: 'top 45%',
          scrub: true,
        },
      });
      gsap.from('.footer-bracket--right', {
        xPercent: 120,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          end: 'top 45%',
          scrub: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={footerRef} className="site-footer-wrap" data-theme-section="cobalt">
      <div className="section-shell site-footer-inner">
        <div className="footer-bracket-box">
          <span className="footer-bracket footer-bracket--left" aria-hidden="true" />
          <span className="footer-bracket footer-bracket--right" aria-hidden="true" />

          <div className="footer-columns">
            <div className="footer-col">
              <h3>[ {t('Socials')} ]</h3>
              <ul>
                <li>
                  <a href="https://github.com/sayyidmurtaja-22" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/sayyidmurtaja" target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>[ {t('Navigation')} ]</h3>
              <ul>
                <li><Link to={homeAnchor('about')}>{t('About')}</Link></li>
                <li><Link to={homeAnchor('skills')}>{t('Skills in practice')}</Link></li>
                <li><Link to={homeAnchor('projects')}>{t('Projects')}</Link></li>
                <li><Link to={homeAnchor('experience')}>{t('Experience')}</Link></li>
                <li><Link to={homeAnchor('resume')}>CV</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>[ {t('Direct')} ]</h3>
              <ul>
                <li><a href="mailto:sayyid.tw@gmail.com">sayyid.tw@gmail.com</a></li>
                <li><a href="tel:+62882003431868">0882-0034-31868</a></li>
              </ul>
            </div>
          </div>

          <p className="footer-watermark" aria-hidden="true">
            SAYYID MURTAJA.
          </p>
        </div>

        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Muhammad Sayyid Murtaja</p>
          <p>{t('Built with React & Vite.')}</p>
          <Link to={homeAnchor('home')} className="text-link">
            {t(pathname === '/' ? 'Back to top ↑' : 'Back to home')}
          </Link>
        </footer>
      </div>
    </div>
  );
}
