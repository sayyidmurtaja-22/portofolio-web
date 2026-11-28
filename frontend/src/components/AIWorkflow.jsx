import React from 'react';
import { useLanguage } from '../LanguageContext';
import BracketHeading from '../motion/BracketHeading';

const STEPS = [
  {
    num: '[01]',
    title: 'Give clear context',
    sub: 'Requirements and existing code',
    summary: 'I start with what the page needs to do and the parts I want to keep.',
    body: 'For this portfolio, I supplied a design reference, asked for simple English and Indonesian, and placed the CV and contact sections after About. I asked AI to read the existing project before changing the layout.',
  },
  {
    num: '[02]',
    title: 'Build and understand',
    sub: 'React components and language state',
    summary: 'AI helps me draft the code. I also ask for explanations of what changed and how it works.',
    body: "For example, this site's language switch uses React state to select English or Indonesian. A shared translation function supplies the text, and localStorage remembers the choice. The CV has a separate language selector so visitors can read either document.",
  },
  {
    num: '[03]',
    title: 'Check the result',
    sub: 'Browser checks and fixes',
    summary: 'The next step is to check what actually works in the browser.',
    body: "During this portfolio's update, browser testing found a blank embedded PDF preview. The fix was to show images rendered from the original CV, with page controls, while keeping the PDF available to download. Language switching, CV navigation, and project galleries were also tested.",
  },
];

export default function AIWorkflow() {
  const { t } = useLanguage();
  return (
    <section
      id="ai-workflow"
      className="ai-workflow-section section-space"
      aria-labelledby="ai-workflow-title"
      data-theme-section="cobalt"
    >
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <BracketHeading as="p" className="section-label">
              {t('AI in my workflow')}
            </BracketHeading>
            <h2 id="ai-workflow-title">
              {t('How I work')}
              <br />
              <em>{t('with AI.')}</em>
            </h2>
          </div>
          <p>{t('I use AI to help read code, turn requirements into changes, and explain the result. This portfolio is one example of that process.')}</p>
        </div>

        <div className="ai-workflow-grid">
          {STEPS.map((step) => (
            <article key={step.num} className="ai-step-card">
              <span className="ai-step-card__num">{step.num}</span>
              <h3>{t(step.title)}</h3>
              <p className="ai-step-card__sub">{t(step.sub)}</p>
              <p><strong>{t(step.summary)}</strong></p>
              <p>{t(step.body)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
