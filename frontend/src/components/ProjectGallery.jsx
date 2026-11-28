import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';

export default function ProjectGallery({ project, onClose }) {
  const { t } = useLanguage();
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const screenshots = project.screenshots;
  const current = screenshots[index];

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('portfolio-scroll-lock', { detail: { paused: true } }));
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent('portfolio-scroll-lock', { detail: { paused: false } }));
    };
  }, []);

  const move = (direction) => {
    setIndex((value) => (value + direction + screenshots.length) % screenshots.length);
    setImageFailed(false);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-gallery-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      className="project-gallery m-auto w-[calc(100%-24px)] max-w-5xl max-h-[calc(100dvh-24px)] overflow-y-auto rounded-2xl border border-line bg-card p-4 sm:p-6 text-ink"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id="project-gallery-title" className="min-w-0 text-lg sm:text-xl font-bold">
          {project.fullTitle}
        </h2>
        <button
          type="button"
          autoFocus
          aria-label={t('Close screenshots')}
          onClick={onClose}
          className="button button-secondary"
        >
          {t('Close')}
        </button>
      </div>
      <figure className="mt-4">
        {imageFailed ? (
          <div role="status" className="flex h-[55dvh] items-center justify-center px-4 text-center text-muted">
            {t('This image could not load. Try another screenshot or open the full image.')}
          </div>
        ) : (
          <img
            key={current.src}
            src={current.src}
            alt={t(current.label)}
            onError={() => setImageFailed(true)}
            className="h-[55dvh] sm:h-[60dvh] w-full rounded-lg bg-[#eceeef] object-contain"
          />
        )}
        <figcaption className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
          <span aria-live="polite" className="text-muted">
            {t(current.label)}
          </span>
          <a
            href={current.src}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-accent underline underline-offset-4"
          >
            {t('Open full image')}
          </a>
        </figcaption>
      </figure>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label={t('Previous screenshot')}
          onClick={() => move(-1)}
          className="button button-secondary"
        >
          {t('Previous')}
        </button>
        <span
          className="text-sm text-muted"
          aria-label={t('Screenshot') + ' ' + (index + 1) + ' / ' + screenshots.length}
        >
          {index + 1} / {screenshots.length}
        </span>
        <button
          type="button"
          aria-label={t('Next screenshot')}
          onClick={() => move(1)}
          className="button button-primary"
        >
          {t('Next')}
        </button>
      </div>
    </dialog>
  );
}
