import { useLanguage } from '../LanguageContext';
import React from 'react';

const CONTACTS = [
  { label: 'Email', text: 'sayyid.tw@gmail.com', href: 'mailto:sayyid.tw@gmail.com' },
  { label: 'Phone', text: '0882-0034-31868', href: 'tel:+62882003431868' },
  { label: 'LinkedIn', text: 'Sayyid Murtaja', href: 'https://www.linkedin.com/in/sayyidmurtaja' },
  { label: 'GitHub', text: 'sayyidmurtaja-22', href: 'https://github.com/sayyidmurtaja-22' },
];

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="section-shell contact-section">
      <div><p className="section-label">{t("Contact")}</p><h2>{t("Let’s work")}<br /><em>{t("together.")}</em></h2><p>{t("Have a role or a website project in mind? You can reach me through any of these channels.")}</p></div>
      <dl className="contact-list">{CONTACTS.map((contact) => (
        <div key={contact.label}><dt>{t(contact.label)}</dt><dd><a href={contact.href} target={contact.href.startsWith('https') ? '_blank' : undefined} rel="noreferrer">{contact.text}<span aria-hidden="true">↗</span></a></dd></div>
      ))}</dl>
    </section>
  );
}
