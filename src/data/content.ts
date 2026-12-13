export type ClientProject = { industry: string; title: string; summary: string; points: string[]; tags: string[] };

// Client engagements at Cloud23. Described by industry only: no client or org names.
export const clientWork: ClientProject[] = [
  {
    industry: 'Investment bank',
    title: 'Client onboarding, KYC and credit',
    summary: 'The end-to-end journey from first contact to a funded client, on one data model.',
    points: [
      'Metadata-driven onboarding with milestone evaluators and a client journey tracker',
      'KYC review workspace, document checklists and submission readiness checks',
      'Credit approval panel with policy-based approvers and credit paper PDFs',
      'Term sheets, a deal workspace, and async document and journey sync jobs with Finalizers',
    ],
    tags: ['Apex', 'LWC', 'Queueable', 'Batch', 'PDF'],
  },
  {
    industry: 'Shipping & logistics',
    title: 'Warehouse and container operations',
    summary: 'Goods received to goods dispatched, with the billing to match.',
    points: [
      'GRN and GDN processing with line editors and packing lists',
      'Container management, consignments and customs manifests',
      'Invoice and credit-note allocation; statement and credit-note PDFs',
      'Excel import and export for containers and stock reports',
    ],
    tags: ['Apex', 'LWC', 'Flow', 'Excel I/O', 'Experience Cloud'],
  },
  {
    industry: 'Lighting manufacturer',
    title: 'Quote-to-order and tenders',
    summary: 'A quoting platform for staff and partners, taken from design to production go-live.',
    points: [
      'Quote line editor, price-book swap and quote versioning',
      'Quote PDF generation and bulk approvals',
      'Partner bidders on tenders through a partner portal',
      'Solution design, ADRs, a go-live runbook, UAT scripts and training material',
    ],
    tags: ['Apex', 'LWC', 'Experience Cloud', 'Approvals', 'Release'],
  },
  {
    industry: 'Hospitality',
    title: 'Lodge bookings and resource calendar',
    summary: 'Booking a lodge stay without a spreadsheet beside the CRM.',
    points: ['Multi-step booking wizard', 'Resource calendar grid with availability checks', 'Booking REST endpoint and quote PDF'],
    tags: ['LWC', 'Apex REST'],
  },
  {
    industry: 'Property leasing',
    title: 'SharePoint document integration',
    summary: 'Upload and retrieve deal documents in SharePoint without leaving Salesforce.',
    points: ['Upload and retrieval components on leads, opportunities and related records', 'Required-documents tracking'],
    tags: ['Integration', 'SharePoint', 'Apex'],
  },
  {
    industry: 'Financial services',
    title: 'DocFox KYC integration',
    summary: 'Opening KYC applications and pulling verified documents back into the CRM.',
    points: ['Create KYC applications from Salesforce', 'Fetch and file returned documents'],
    tags: ['Integration', 'DocFox', 'LWC'],
  },
  {
    industry: 'Media',
    title: 'Proposal builder and site availability',
    summary: 'Building advertising proposals from live site inventory.',
    points: ['Proposal builder with CSV handling and document generation', 'Site availability calendar'],
    tags: ['LWC', 'Apex'],
  },
  {
    industry: 'Field service',
    title: 'Work-order image capture',
    summary: 'Technicians attach and review photos against work order line items.',
    points: ['Image capture and gallery on work order line items'],
    tags: ['Field Service', 'LWC'],
  },
  {
    industry: 'Student accommodation',
    title: 'Enquiries and student access',
    summary: 'From a website enquiry to a student with access.',
    points: ['Enquiry REST API and accommodation forms', 'Student access creation and prohibited-item overrides'],
    tags: ['Apex REST', 'LWC'],
  },
  {
    industry: 'B2B commerce',
    title: 'Storefront notifications',
    summary: 'A reusable toast notification component for a B2B Commerce storefront.',
    points: ['Drop-in notifications for storefront actions'],
    tags: ['B2B Commerce', 'LWC'],
  },
];

export type TimelineItem = { when: string; title: string; org?: string; body: string; current?: boolean };

export const timeline: TimelineItem[] = [
  {
    when: 'Before 2024',
    title: 'Self-taught',
    body: 'Learned Salesforce on my own through Trailhead and build-it-yourself projects, and earned my first certifications.',
  },
  {
    when: 'Jan 2024',
    title: 'Intern',
    org: 'Cloud23 · Salesforce partner',
    body: 'Started on admin and configuration work, then moved quickly into Flow, Apex and LWC on live client projects.',
  },
  {
    when: '2025',
    title: 'Junior Developer',
    org: 'Cloud23',
    body: 'Owned features end to end on client builds: integrations, custom components, PDFs and approvals.',
  },
  {
    when: 'Jan 2026 – present',
    title: 'Intermediate Salesforce Developer',
    org: 'Cloud23',
    body: 'Lead developer on multi-cloud builds from solution design to go-live, and building full-stack products alongside.',
    current: true,
  },
];

export const certifications = [
  'Platform Administrator',
  'Advanced Administrator',
  'Platform App Builder',
  'Business Analyst',
  'Platform Developer I',
];

export const awards = [
  { title: 'The Quiet Assassin', org: 'Cloud23' },
  { title: 'Top Performance, Development Department', org: 'Cloud23' },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Salesforce',
    items: ['Apex (enterprise patterns, Batch, Platform Events)', 'LWC', 'Flow & Flow Orchestration', 'Visualforce', 'SOQL', 'SFDX / CLI'],
  },
  { group: 'Clouds', items: ['Sales Cloud', 'Field Service', 'Experience Cloud', 'B2B Commerce'] },
  { group: 'Full-stack', items: ['React', 'TypeScript', 'Vite', 'Node / Express', 'PostgreSQL (RLS)', 'Supabase', 'Chrome extensions'] },
  { group: 'Integrations', items: ['SharePoint', 'DocuSign', 'DocFox', 'REST APIs', 'Named Credentials'] },
];
