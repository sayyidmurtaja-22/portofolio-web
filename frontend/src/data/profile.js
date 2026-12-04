export const EXPERIENCE = [
  {
    company: 'Gaplab',
    period: 'November 2026 - Present',
    role: 'Co-Founder & Product Fullstack Engineer · Remote (In Development)',
    assignments: [
      {
        title: 'Practice-First Coding Platform (3-Founder Team)',
        points: [
          'Co-building a practice-first coding platform where learners complete missing core logic verified by automated sandbox tests.',
          'Designed the core data layer with Drizzle ORM and PostgreSQL (Neon): domain-split tables, Better Auth migrations, transaction retry, and tests enforcing module boundaries.',
          'Scaffolded the REST API with Hono, Zod, and Bun with typed error responses, and validated auth safety (session impersonation guards, cascading deletes) through technical spikes.',
          'Built the Astro marketing website (gaplab.dev) on Cloudflare Workers with an interactive in-browser demo, light/dark theme, and automated build, SEO, and accessibility tests.',
        ],
      },
    ],
  },
  {
    company: 'Wiratek Solusi Asia',
    period: 'June 2026 - October 2026',
    role: 'Junior Developer Intern · Purwokerto, Indonesia',
    assignments: [
      {
        title: 'Development assignment: Kesatria LMS',
        points: [
          'Built and maintained NestJS REST APIs and PostgreSQL data models for promotional vouchers, automated invoices, payment flows, and role-based access control (RBAC).',
          'Developed responsive server-rendered interfaces (Handlebars, Tailwind CSS) for 3 user roles (Student, Mentor, Superadmin) with transaction history and multi-language support (i18n).',
        ],
      },
      {
        title: 'QA assignment: ASABRI YANDU NextGen',
        points: [
          'Automated end-to-end tests with Playwright for participant registration (multi-step forms, document uploads, approval queue transitions), alongside manual verification.',
          'Designed positive and negative SIT/UAT scenarios from enterprise functional specifications for the Participant Administration, Data Updates, Services, and Reference modules.',
          'Prepared edge-case bulk-import datasets (duplicate identifiers, invalid formats, empty files, file-size limits) and documented 21 test cases (UC-KEP-013) with Playwright outputs and screenshot evidence.',
        ],
      },
    ],
  },
  {
    company: 'Freelance Web Developer',
    period: 'May 2025 - February 2026',
    role: 'Purwokerto, Indonesia',
    assignments: [
      {
        title: 'PT Biosfer Saintek',
        points: [
          'Designed and launched a responsive company profile website (WordPress, Elementor) with a brand-matched theme, security and speed plugins, and basic SEO.',
        ],
      },
      {
        title: 'Desa Wisata Panembangan',
        points: [
          'Designed the UI and built the official tourism website (WordPress) with a mobile-friendly layout, interactive map, WhatsApp booking links, and an inquiry form.',
        ],
      },
    ],
  },
];

export const ORGANISATIONAL = [
  {
    organization: 'BEM FPIK Unsoed',
    period: 'March 2023 - December 2023',
    role: 'Staff of the Ministry of Student Resource Development (PSDM) · Purwokerto',
    points: [
      'Planned and executed orientation and onboarding programs (PKKMB 2023) for incoming faculty students, coordinating scheduling, speaker sessions, and cross-divisional logistics.',
      "Led the 'Upgrading Internal BEM FPIK Unsoed' capacity-building initiative to strengthen member competencies in team collaboration, leadership, and operational execution.",
    ],
  },
];

export const CERTIFICATES = [
  { id: 'dicoding-sdd-kiro', category: 'Training', title: 'Spec-Driven Development with Kiro', provider: 'Dicoding Indonesia · AWS', date: '4 December 2026', detail: 'Certificate of Competency Completion · 10 hours · ID: 2VX3V549QPYQ · Valid until 4 December 2029.', file: '/sertif/dicoding-spec-driven-development-kiro.pdf', verifyUrl: 'https://www.dicoding.com/certificates/2VX3V549QPYQ' },
  { id: 'kesatria-backend-node-express', category: 'Training', title: 'Backend Development with Node.js & Express', provider: 'Kesatria Academy / Wiratek Solusi Asia', date: '30 November 2026', detail: 'Certificate of Participation · Starter Class · No. KSA-KC-0010.', file: '/sertif/kesatria-backend-node-express.pdf' },
  { id: 'kesatria', category: 'Training', title: 'Javascript Mastery: From Zero to Fullstack Hero', provider: 'Kesatria Academy / Wiratek Solusi Asia', date: '14 February - 14 April 2026', detail: 'Passed the fullstack JavaScript course.', file: '/sertif/sertif.pdf' },
  { id: 'gim-advance-2', category: 'Training', title: 'Integrated 3D GIS & Digital Twin: Advance II', provider: 'GIM Learning Club / PT Geo Investama Mandiri', date: '11 July 2026', detail: 'Passed · GIM-048D0B0A. Name on certificate: Muhammad Sayyid M.', file: '/sertif/E-Sertifikat GIM Learning Club_Muhammad Sayyid M.pdf' },
  { id: 'gim-advance-1', category: 'Training', title: 'Integrated 3D GIS & Digital Twin: Advance I', provider: 'GIM Learning Club / PT Geo Investama Mandiri', date: '4 July 2026', detail: 'Passed · GIM-AB161037. Name on certificate: Muhammad Sayyid M.', file: '/sertif/gim-advance-i.pdf' },
  { id: 'gim-intermediate', category: 'Training', title: 'Integrated 3D GIS & Digital Twin: Intermediate', provider: 'GIM Learning Club / PT Geo Investama Mandiri', date: '27 June 2026', detail: 'Passed · GIM-ACD644DE. Name on certificate: Muhammad Sayyid M.', file: '/sertif/E-Sertifikat GIM Learning Club_Muhammad Sayyid M2.pdf' },
  { id: 'geosoftware', category: 'Training', title: 'WebGIS Fundamentals with Python', provider: 'Geosoftware.ID', date: '10 - 12 October 2025', detail: 'From Scratch to Online Publication via the Web · 540 minutes (12 JPL).', file: '/sertif/Geosoftware.pdf' },
  { id: 'character', category: 'Training', title: 'Student Character and Personality Development', provider: 'Universitas Jenderal Soedirman', date: '10 - 11 August 2022', detail: 'Training participant.', file: '/sertif/student-character.pdf' },
  { id: 'assistant-a', category: 'Teaching assistance', title: 'Marine Remote Sensing: Class A', provider: 'FPIK, Universitas Jenderal Soedirman', date: 'Academic year 2025/2026', detail: 'Teaching assistant for Marine Remote Sensing.', file: '/sertif/sertif-asprak.pdf' },
  { id: 'assistant-b', category: 'Teaching assistance', title: 'Marine Remote Sensing: Class B', provider: 'FPIK, Universitas Jenderal Soedirman', date: 'Academic year 2025/2026', detail: 'Teaching assistant for Marine Remote Sensing.', file: '/sertif/sertifikat noTDFDMDIyMDQ0MjIyNzUz.pdf' },
  { id: 'assistant-c', category: 'Teaching assistance', title: 'Marine Remote Sensing: Class C', provider: 'FPIK, Universitas Jenderal Soedirman', date: 'Academic year 2025/2026', detail: 'Teaching assistant for Marine Remote Sensing.', file: '/sertif/sertifikat noTDFDMDIyMDQ0MjIyODk0.pdf' },
];
