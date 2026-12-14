// Client engagements at Cloud23. Described by industry only: no client, people or org names.

export type Engagement = {
  id: string;
  industry: string;
  title: string;
  role: string;
  brief: string;
  delivered: string[];
  hardPart: string;
  artefacts: string[];
  numbers?: [string, string][];
  tags: string[];
};

export const engagements: Engagement[] = [
  {
    id: 'property-leasing',
    industry: 'Property leasing',
    title: 'Leasing approvals, moved into Slack',
    role: 'Lead developer, build to UAT',
    brief:
      'A property group runs its whole leasing lifecycle in Salesforce: vetting, executive sign-off, lease approval, pre-occupation and renewals. Approvers live in Slack, not in Salesforce, and the org is shared with three other business streams.',
    delivered: [
      'Flow-based approval orchestrations for every stage, from light vetting to the executive final lease, with recall, and with no classic approval processes',
      'Approvers resolved from opportunity teams with queue fallbacks, so nothing is hard-coded to a user',
      'Slack approval DMs plus regional channel broadcasts, routed by custom metadata per region and threaded per record',
      'Pre-occupation tenant-installation approval rebuilt from the legacy process, with error handling that tells users what to fix',
      'Lead-conversion guard rules, lead-owner notifications, paths, record pages and a permission set group for consultants',
      'SharePoint document integration tests fixed, and coverage raised on the approval event publishers',
    ],
    hardPart:
      'The UAT org also hosts two other streams. A folder deploy would have overwritten their sharing and flows, so I built every release as a scoped, additive package: retrieve, patch, validate, then a human quick-deploys.',
    artefacts: ['36 dated release packages', 'Test scripts for 4 approval journeys, 2 rounds', 'Solution handover document', 'Work plans per change'],
    numbers: [
      ['36', 'release packages'],
      ['7', 'approval flows'],
      ['4', 'journeys tested'],
    ],
    tags: ['Flow Orchestration', 'Slack', 'Custom Metadata', 'Apex', 'SharePoint', 'Release engineering'],
  },
  {
    id: 'lighting-manufacturer',
    industry: 'Lighting manufacturer',
    title: 'Quoting, from solution design to production go-live',
    role: 'Lead developer, design to go-live',
    brief:
      'Sales staff and outside partners quoted in different ways, approvals could be skipped, and tenders inflated the pipeline because every bidder became its own opportunity.',
    delivered: [
      'Account-level price books and a quote line editor with custom line descriptions and price-structure changes',
      'A hard approval gate before any PDF is created or sent; quotes with no discount below a value threshold approve themselves',
      'Quotes lock once a PDF exists, with a clone-to-new-version path instead of silent edits',
      'A "My Approvals" workspace to approve or reject in bulk, with approval comments so approvers know what they are signing',
      'Tenders with related bidders that sync their quote amounts, so one tender is one opportunity',
      'The same quoting rules for partners on an Experience Cloud portal, with automatic access for new partner users',
      'Quote emails that carry the PDF plus extra datasheets, logged against the quote',
    ],
    hardPart:
      'Partners had to quote under the same rules on a portal where modals are not supported. I split each tool into one shared form with separate staff and partner hosts, and recorded the trade-offs in an ADR.',
    artefacts: ['Solution design', 'ADR: shared forms for staff and partners', 'Go-live runbook with backup, dry run and rollback', 'End-to-end UAT scripts', 'Training guide', 'Handover document'],
    numbers: [
      ['6', 'work streams'],
      ['2', 'audiences, one rule set'],
      ['1', 'go-live dry run, passed'],
    ],
    tags: ['Apex', 'LWC', 'Experience Cloud', 'Approvals', 'Visualforce PDF', 'Release'],
  },
  {
    id: 'investment-bank',
    industry: 'Investment bank',
    title: 'Deal lifecycle, credit papers and onboarding',
    role: 'Developer, then lead on the amendments phase',
    brief:
      'An investment bank runs mandates, credit approval, board papers, KYC and client onboarding on one org, and kept refining the process after go-live.',
    delivered: [
      'Credit papers whose approver chain follows the deal type, with approvers able to amend and every approver notified of changes through Chatter',
      'An execution stage on the client journey tracker, with milestones captured in a modal form',
      'A risk-rating scale whose descriptions and risk ranges appear on hover, without changing the field type',
      'Document checklists that accept and show multiple files per item, with correct counts',
      'Call reports named after the client they are about, and readable notes in a four-column layout',
      'Estimates for the amendments backlog within a fixed-hour budget, and a review of the updated user stories as an architect',
    ],
    hardPart:
      'Production changes had to land without disrupting live deals: validate-only deploys, quick deploys by job ID, and a Git backup before every release.',
    artefacts: ['ADR: credit-paper amendment by approver', 'Work plans per change', 'Estimate workbook', 'User story review'],
    numbers: [
      ['3+', 'production releases'],
      ['6', 'change streams'],
      ['80 h', 'budget estimated'],
    ],
    tags: ['Apex', 'LWC', 'Flow', 'Approvals', 'Chatter', 'KYC'],
  },
  {
    id: 'food-distribution',
    industry: 'Food distribution',
    title: 'Recurring orders and a reactive call list',
    role: 'Developer',
    brief:
      'A food distributor takes repeat orders by phone. The call centre needed to know who is due to order this cycle and who has not ordered yet.',
    delivered: [
      'A recurring-order engine: order cycles per customer profile, a price-book resolver and a reorder confirmation component',
      'A Recurring Call List on the call-centre home page, scoped per user with full visibility for admins',
      'Admin-only fields behind a dedicated permission set, plus seeded demo data',
      'A read-only migration dry run with a field map and a duplicate survivor map before any data moved',
    ],
    hardPart:
      'Part of the engine existed only in the org, not in source control, so I snapshot-retrieved it before building on it rather than trusting the local copy.',
    artefacts: ['Technical design', 'BA testing deck (non-technical)', 'Demo guide'],
    tags: ['Apex', 'LWC', 'Permission sets', 'Data migration'],
  },
  {
    id: 'drinks-distributor',
    industry: 'Wine & spirits distributor',
    title: 'Field-sales demo with Salesforce Maps',
    role: 'Solution build and demo owner',
    brief:
      'A drinks distributor wanted to see its reps plan routes, check in at outlets and give managers a live view, before committing to licences.',
    delivered: [
      'Visits and journey plans with GPS check-in and check-out, double-booking checks, missed-visit marking and daily reminders',
      'Rules that stop reps working on each other’s visits or approving their own journey plans',
      'Address fields shaped for Salesforce Maps layers, and a check-in flow wired to Maps',
      'A branded Field Sales app, record pages for six objects and a Field Sales Control dashboard',
      'Seed and reset scripts so every demo starts from a clean, realistic state',
    ],
    hardPart:
      'The first demo org had no Maps licence. I built a stand-in prototype that deployed without Apex, then moved the whole build to an org with Maps.',
    artefacts: ['Company research', 'Requirements traceability matrix', 'Solution architecture', 'Demo script and presenter guide', 'Test report'],
    numbers: [
      ['36', 'commits'],
      ['5', 'active flows'],
      ['26', 'decisions logged'],
    ],
    tags: ['Salesforce Maps', 'Flow', 'Dashboards', 'Python seed scripts'],
  },
  {
    id: 'retail-bank',
    industry: 'Retail bank',
    title: 'Overdraft requirements, made buildable',
    role: 'Technical lead on requirements',
    brief:
      'A bank’s overdraft user stories had to be turned into something Salesforce could build, across dev and QA orgs that were not in sync.',
    delivered: [
      'Reviewed every story against the retrieved org metadata, raising only what was unclear, conflicting or not possible as written',
      'Rewrote the overdraft stories with a change-rationale document for the business analyst',
      'Made a forms library available to every user from any record’s Files list',
      'Diagnosed QA errors and access issues, and assigned the right permission sets',
    ],
    hardPart:
      'Telling a senior analyst that stories need to change, without undermining her. Every issue came with a "here is how we can do it".',
    artefacts: ['Requirements clarification log', 'User story review', 'Rewritten overdraft stories', 'Change rationale'],
    tags: ['Requirements', 'Solution design', 'Sales Cloud'],
  },
  {
    id: 'medical-devices',
    industry: 'Medical-device servicing',
    title: 'Field Service demo for an audit finding',
    role: 'Solution build',
    brief:
      'A company servicing medical instruments ran on paper service reports re-keyed into Excel, which caused a quality-audit finding.',
    delivered: [
      'A declarative Field Service build: every service report, part and engineer hour captured against the instrument’s serial number',
      'Standard Field Service objects first, with only the custom fields the design allowed',
      'Demo data and a console app for the pitch',
    ],
    hardPart: 'The org was shared, so every change was retrieved and diffed first, and nothing was deleted or overwritten.',
    artefacts: ['Solution design', 'Build plan', 'Org context notes'],
    tags: ['Field Service', 'Flow', 'Declarative'],
  },
];

export type EarlierBuild = { industry: string; title: string; line: string; tags: string[] };

export const earlierBuilds: EarlierBuild[] = [
  { industry: 'Shipping & logistics', title: 'Warehouse and container operations', line: 'GRN and GDN line editors, packing lists, container and consignment management, customs manifests, invoice allocation and statement PDFs.', tags: ['Apex', 'LWC', 'Excel I/O'] },
  { industry: 'Logistics', title: 'Dispatch and signing', line: 'Goods dispatch, packing and unique lot numbers, with DocuSign templates picked from the record.', tags: ['LWC', 'DocuSign'] },
  { industry: 'Hospitality', title: 'Lodge bookings', line: 'Booking wizard, resource calendar with availability checks, a booking REST endpoint and quote PDFs.', tags: ['LWC', 'Apex REST'] },
  { industry: 'Professional services', title: 'Engagement letters and SharePoint', line: 'Engagement letters, a KYC questionnaire, proforma invoices, public links and SharePoint file retrieval by role.', tags: ['Apex', 'SharePoint', 'PDF'] },
  { industry: 'Outdoor media', title: 'Proposal generator', line: 'Proposals built from site availability and CSV data, generated as PowerPoint files inside Salesforce.', tags: ['LWC', 'PptxGenJS'] },
  { industry: 'Financial services', title: 'DocFox KYC', line: 'Open KYC applications in DocFox from Salesforce and file the verified documents back on the record.', tags: ['Integration', 'LWC'] },
  { industry: 'Student accommodation', title: 'Enquiries to access', line: 'An enquiry REST API and email handler, accommodation forms, student access and prohibited-item overrides.', tags: ['Apex REST', 'LWC'] },
  { industry: 'Engineering services', title: 'Work-order photos', line: 'Technicians capture and review images against work order line items.', tags: ['Field Service', 'LWC'] },
  { industry: 'Document storage', title: 'Activation uploads', line: 'A document manager with an activation file uploader.', tags: ['Apex', 'LWC'] },
  { industry: 'Home automation', title: 'B2B web forms', line: 'Web-to-lead forms for a B2B channel and dashboards with dynamic filters.', tags: ['Web-to-Lead', 'Apex'] },
  { industry: 'B2B commerce', title: 'Storefront notifications', line: 'A drop-in toast notification component for storefront actions.', tags: ['B2B Commerce', 'LWC'] },
];

/** How a client build goes from a brief to a handover, with the artefacts I produce at each step. */
export const deliverySteps: { title: string; body: string; artefacts: string[] }[] = [
  { title: 'Understand', body: 'Read the org before the brief: retrieve metadata, map the data model, then review the user stories against it.', artefacts: ['User story reviews', 'Clarification logs', 'Estimates'] },
  { title: 'Design', body: 'Write down the design and the decisions, so the next developer knows why, not only what.', artefacts: ['Solution designs', 'ADRs', 'Traceability matrices'] },
  { title: 'Build', body: 'Declarative first, Apex where scale or testing needs it. Bulk-safe, user mode, tests with real assertions.', artefacts: ['Apex & LWC', 'Flows', 'Jest & Apex tests'] },
  { title: 'Release', body: 'Scoped packages, validate-only first, a backup and a rollback for every production change.', artefacts: ['Release packages', 'Runbooks', 'Dry runs'] },
  { title: 'Hand over', body: 'Make it testable and teachable for people who did not build it.', artefacts: ['UAT scripts', 'BA test decks', 'Training & handover docs'] },
];

export type TimelineItem = { when: string; title: string; org?: string; body: string; points?: string[]; current?: boolean };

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
    points: [
      'Integrations with SharePoint, DocuSign and DocFox',
      'Line editors, booking calendars, proposal generators and PDF documents across logistics, hospitality and media',
      'Enquiry REST APIs and web-to-lead forms feeding Salesforce',
    ],
  },
  {
    when: 'Jan 2026 – present',
    title: 'Intermediate Salesforce Developer',
    org: 'Cloud23',
    body: 'Lead developer on multi-cloud builds from solution design to go-live, and building full-stack products alongside.',
    points: [
      'Led a property group’s leasing approvals into Slack: seven approval flows and 36 scoped releases into a shared UAT org',
      'Took a lighting manufacturer’s quoting from solution design to a production go-live runbook, for staff and partners',
      'Lead on an investment bank’s amendments phase: estimates, credit-paper changes and production releases',
      'Requirements lead on a retail bank’s overdraft stories, reviewed against the live org',
    ],
    current: true,
  },
];

export const certifications = [
  'Platform Administrator',
  'Advanced Administrator',
  'Platform App Builder',
  'Business Analyst',
  'Platform Developer I',
  'AI Associate',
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
  { group: 'Full-stack', items: ['React 19', 'TypeScript', 'Vite', 'Node / Express', 'PostgreSQL (RLS)', 'Supabase', 'Chrome extensions'] },
  { group: 'Integrations', items: ['SharePoint', 'DocuSign', 'DocFox', 'REST APIs', 'Named Credentials'] },
];
