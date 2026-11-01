import { useLanguage } from '../LanguageContext';
import React from 'react';

const GITHUB = 'https://github.com/sayyidmurtaja-22';

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="skills-section section-space">
      <div className="section-shell">
        <div className="section-heading"><div><p className="section-label">{t("Skills in practice")}</p><h2>{t("How I use code")}<br /><em>{t("in real projects.")}</em></h2></div><p>{t("A closer look at what I built, how the code works, and the tools I used along the way.")}</p></div>
        <article className="skill-entry">
          <div><h3>{t("JavaScript & React")}</h3><p className="skill-project">{t("Marine Tech research catalog")}</p></div>
          <div>
            <p className="skill-summary">{t("I built a search that checks the title, author, and tags, then combines the results with a category filter.")}</p>
            <p>{t("React state holds the search text and selected category. I use")} <code>{t("filter()")}</code> {t("to choose matching records,")} <code>{t("includes()")}</code> {t("to match text, and")} <code>{t("some()")}</code> {t("to check tags. The results are sorted from newest to oldest. If nothing matches, the page shows an empty result message.")}</p>
            <p>{t("In the admin form, I use")} <code>{t("map()")}</code> {t("to update an entry without changing the original array. The linked public version saves its data in the browser with")} <code>{t("localStorage")}</code>.</p>
            <a className="text-link" href={GITHUB + '/marinetech/blob/main/src/pages/ResearchPage.js'} target="_blank" rel="noreferrer">{t("Read the search code on GitHub")}</a>
          </div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("TypeScript & SQL")}</h3><p className="skill-project">{t("Automatic Weather Station dashboard")}</p></div>
          <div>
            <p className="skill-summary">{t("I turn weather station records into summaries that the app can display and export.")}</p>
            <p>{t("The data function takes a location, start date, end date, and interval. It checks the dates before running a query through Prisma. In SQL,")} <code>{t("AVG()")}</code> {t("calculates an average,")} <code>{t("MIN()")}</code> {t("and")} <code>{t("MAX()")}</code> {t("find the lowest and highest values, and")} <code>{t("SUM()")}</code> {t("adds up rainfall.")}</p>
            <p>{t("I then map the query results into the shape the app needs.")} <code>{t("Number()")}</code> {t("converts numeric values, while missing readings stay")} <code>{t("null")}</code>{t(". TypeScript describes the inputs and outputs so they are easier to work with.")}</p>
            <a className="text-link" href={GITHUB + '/Monitoring-Website/blob/main/app/ExportData/GetDataExport.ts'} target="_blank" rel="noreferrer">{t("Read the data query on GitHub")}</a>
          </div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("Python & Flask")}</h3><p className="skill-project">{t("Intelligent Academic Assistant")}</p></div>
          <div><p className="skill-summary">{t("I built a chatbot that finds information in university documents before writing an answer.")}</p><p>{t("The project uses LlamaIndex to retrieve context, HuggingFace embeddings to represent document content, and Groq to generate responses. Flask handles the web app, while Flask-SocketIO supports live chat. It also includes request forms for transcripts and student status letters.")}</p><a className="text-link" href="#project-rag">{t("See the chatbot project")}</a></div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("Dart & Flutter")}</h3><p className="skill-project">{t("AI Object Detection")}</p></div>
          <div><p className="skill-summary">{t("I connected a device camera to a TensorFlow Lite model to detect and count objects.")}</p><p>{t("I used Flutter for the camera screen, model settings, and detection results. Provider manages the app state so the screen can update when results change. The model runs on the device. This project is a mobile app.")}</p><a className="text-link" href="#project-detect">{t("See the object detection app")}</a></div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("JavaScript & GeoJSON")}</h3><p className="skill-project">{t("3D WebGIS")}</p></div>
          <div><p className="skill-summary">{t("I display buildings on a 3D map with search, map layers, and distance measurement.")}</p><p>{t("GeoJSON holds the map data, which JavaScript reads and displays. HTML and CSS controls connect user choices to the map. The project also includes flood scenarios for visual exploration. They are illustrations, not flood predictions.")}</p><a className="text-link" href="#project-webgis-3d">{t("See the 3D WebGIS project")}</a></div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("NestJS & PostgreSQL")}</h3><p className="skill-project">{t("Kesatria LMS")}</p></div>
          <div><p className="skill-summary">{t("I developed backend services for vouchers, invoices, payments, and role-based access.")}</p><p>{t("I worked with PostgreSQL schemas and built server-rendered pages using Handlebars and Tailwind CSS. The interfaces covered student, mentor, and superadmin roles, including transaction history and language support.")}</p><a className="text-link" href="#project-kesatria-lms">{t("See the LMS project")}</a></div>
        </article>
        <article className="skill-entry">
          <div><h3>{t("Manual QA & SIT/UAT")}</h3><p className="skill-project">{t("ASABRI YANDU NextGen")}</p></div>
          <div><p className="skill-summary">{t("I turned functional specifications into positive and negative test scenarios, then recorded the results.")}</p><p>{t("I tested registration, document uploads, and approval submissions, and prepared bulk-import data for valid records, duplicate IDs, invalid formats, empty files, and file-size limits. I maintained a 12-column Excel tracker with 21 test cases for UC-KEP-013 and screenshot evidence in Word.")}</p><a className="text-link" href="#experience">{t("Read about my work experience")}</a></div>
        </article>
      </div>
    </section>
  );
}
