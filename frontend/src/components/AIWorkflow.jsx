import { useLanguage } from '../LanguageContext';
import React from 'react';

export default function AIWorkflow() {
  const { t } = useLanguage();
  return (
    <section id="ai-workflow" className="ai-workflow-section section-space" aria-labelledby="ai-workflow-title">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <p className="section-label">{t("AI in my workflow")}</p>
            <h2 id="ai-workflow-title">{t("How I work")}<br /><em>{t("with AI.")}</em></h2>
          </div>
          <p>{t("I use AI to help read code, turn requirements into changes, and explain the result. This portfolio is one example of that process.")}</p>
        </div>
        <article className="skill-entry">
          <div><h3>{t("Give clear context")}</h3><p className="skill-project">{t("Requirements and existing code")}</p></div>
          <div>
            <p className="skill-summary">{t("I start with what the page needs to do and the parts I want to keep.")}</p>
            <p>{t("For this portfolio, I supplied a design reference, asked for simple English and Indonesian, and placed the CV and contact sections after About. I asked AI to read the existing project before changing the layout.")}</p>
          </div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("Build and understand")}</h3><p className="skill-project">{t("React components and language state")}</p></div>
          <div>
            <p className="skill-summary">{t("AI helps me draft the code. I also ask for explanations of what changed and how it works.")}</p>
            <p>{t("For example, this site's language switch uses React state to select English or Indonesian. A shared translation function supplies the text, and localStorage remembers the choice. The CV has a separate language selector so visitors can read either document.")}</p>
          </div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("Check the result")}</h3><p className="skill-project">{t("Browser checks and fixes")}</p></div>
          <div>
            <p className="skill-summary">{t("The next step is to check what actually works in the browser.")}</p>
            <p>{t("During this portfolio's update, browser testing found a blank embedded PDF preview. The fix was to show images rendered from the original CV, with page controls, while keeping the PDF available to download. Language switching, CV navigation, and project galleries were also tested.")}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
