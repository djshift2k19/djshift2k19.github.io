import type { DiagramSpec } from '../components/Diagram';

export type Product = {
  id: string;
  name: string;
  tagline: string;
  kind: 'Salesforce-native' | 'Full-stack' | 'Tooling';
  problem: string;
  built: string;
  highlights: string[];
  stack: string[];
  link: string; // placeholder until filled in
  diagram: DiagramSpec;
};

export const products: Product[] = [
  {
    id: 'agreement-cloud',
    name: 'Agreement Cloud',
    tagline: 'A Salesforce-native eSignature platform',
    kind: 'Salesforce-native',
    problem:
      'Contract signing usually leaves the CRM for a third-party tool, so the agreement, the signer trail and the customer record end up in different systems.',
    built:
      'An eSignature platform that runs entirely inside Salesforce: agreement builder, recipient wizard with routing order and a witness role, a public guest signing page, CSV bulk send and a sealed completion certificate PDF.',
    highlights: [
      'State machine service publishes a Platform Event on every transition',
      'Hash-chained audit trail, so a tampered event breaks the chain',
      'Routing as a strategy pattern, with conditional gates configured in Custom Metadata',
      'Guest signing gated by an access token, with the trust boundary documented class by class',
      'Selectors, services and thin triggers; 16 objects, 6 permission sets, 27 test classes',
    ],
    stack: ['Apex', 'LWC', 'Platform Events', 'Custom Metadata', 'Batch & Queueable', 'Visualforce PDF', 'Experience Cloud (LWR)', 'Scheduled Flow'],
    link: '[AGREEMENT_CLOUD_LINK]',
    diagram: {
      title: 'Agreement Cloud architecture',
      groups: [{ label: 'SALESFORCE ORG', x: 8, y: 8, w: 624, h: 246 }],
      nodes: [
        { id: 'wizard', label: 'Recipient wizard', sub: 'LWC · bulk send', x: 24, y: 34, kind: 'ui' },
        { id: 'builder', label: 'Agreement builder', sub: 'LWC', x: 24, y: 110, kind: 'ui' },
        { id: 'signer', label: 'Guest signer', sub: 'public LWR site', x: 24, y: 192, kind: 'ext' },
        { id: 'routing', label: 'Routing strategy', sub: 'CMDT conditions', x: 190, y: 34 },
        { id: 'state', label: 'State machine', sub: 'state service', x: 190, y: 110, kind: 'key' },
        { id: 'signing', label: 'Signing controller', sub: 'token-gated', x: 190, y: 192 },
        { id: 'notify', label: 'Notifications', sub: 'routing-order aware', x: 356, y: 34 },
        { id: 'audit', label: 'Audit trail', sub: 'hash-chained', x: 356, y: 110, kind: 'data' },
        { id: 'bus', label: 'Platform Event', sub: 'state change', x: 356, y: 192 },
        { id: 'cert', label: 'Certificate PDF', sub: 'Queueable · VF', x: 500, y: 150, kind: 'data' },
      ],
      edges: [
        ['wizard', 'routing'],
        ['builder', 'state'],
        ['signer', 'signing'],
        ['signing', 'state'],
        ['routing', 'notify'],
        ['state', 'audit'],
        ['state', 'bus'],
        ['audit', 'cert'],
        ['bus', 'cert'],
      ],
    },
  },
  {
    id: 'offramp',
    name: 'Offramp',
    tagline: 'A CRM exit engine: Salesforce metadata in, an owned React + Postgres app out',
    kind: 'Full-stack',
    problem:
      "A company's processes live in its CRM's metadata: objects, validation rules, layouts, approvals, permissions. Rebuilding that by hand to leave or slim down the platform takes months.",
    built:
      'A CLI and a web Studio that parse Salesforce metadata into a typed canonical model, then generate a working app the customer owns (PostgreSQL, a Fastify API and a React UI) plus a migration report of what converted, what did not, and why. A read-only exporter moves the records across.',
    highlights: [
      'Adapter boundary enforced by an architecture test, so Salesforce knowledge never leaks into the core',
      'Formula compiler; validation rules, roll-ups, permission sets and approval processes carried across',
      '93% component coverage on the sample org, with an effort estimate for the rest',
      'Data loader runs in dependency order with dry runs, idempotent re-runs and row-count reconciliation',
      'Read-only by design: refuses any org alias that looks like production',
      '152 Vitest and 16 Playwright tests, including a byte-for-byte output snapshot',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Fastify', 'React', 'Vite', 'pnpm monorepo', 'Docker', 'Vitest', 'Playwright', 'Salesforce CLI'],
    link: '[OFFRAMP_LINK]',
    diagram: {
      title: 'Offramp pipeline',
      groups: [{ label: 'GENERATED APP', x: 474, y: 8, w: 158, h: 246 }],
      nodes: [
        { id: 'meta', label: 'Salesforce metadata', sub: 'source or MDAPI', x: 16, y: 44, kind: 'ext' },
        { id: 'records', label: 'Org records', sub: 'read-only query', x: 16, y: 192, kind: 'ext' },
        { id: 'adapter', label: 'Source adapter', sub: 'parse · vocabulary', x: 166, y: 44 },
        { id: 'model', label: 'Canonical model', sub: 'typed · versioned', x: 316, y: 44, kind: 'key' },
        { id: 'gen', label: 'Generator', sub: 'formula compiler', x: 316, y: 132 },
        { id: 'loader', label: 'Data loader', sub: 'reconciliation', x: 166, y: 192 },
        { id: 'report', label: 'Migration report', sub: 'what & why', x: 492, y: 30, w: 124, kind: 'data' },
        { id: 'web', label: 'React app', sub: 'layouts · approvals', x: 492, y: 86, w: 124, kind: 'ui' },
        { id: 'api', label: 'Fastify API', sub: 'rules · access', x: 492, y: 142, w: 124 },
        { id: 'pg', label: 'PostgreSQL', sub: 'migrations · views', x: 492, y: 198, w: 124, kind: 'data' },
      ],
      edges: [
        ['meta', 'adapter'],
        ['adapter', 'model'],
        ['model', 'gen'],
        ['gen', 'report'],
        ['gen', 'web'],
        ['gen', 'api'],
        ['gen', 'pg'],
        ['records', 'loader'],
        ['loader', 'pg'],
      ],
    },
  },
  {
    id: 'evidence',
    name: 'Evidence',
    tagline: 'Multi-tenant performance and audit-readiness platform',
    kind: 'Full-stack',
    problem:
      'In performance and audit reporting, figures often arrive without proof. The person who prepared a result can approve it, and signed-off numbers quietly change afterwards.',
    built:
      'A platform where an organisation tracks objectives, indicators, risks and audit findings. Every reported figure carries the evidence behind it, and approvals, period locks and corrections follow rules the database itself enforces. Reports export to CSV and PDF.',
    highlights: [
      'Tenant isolation in PostgreSQL row-level security (FORCE), not in the API; composite foreign keys stop cross-tenant references',
      'Business rules as constraints and triggers: evidence before submit, segregation of duties, immutable approved results',
      'Append-only audit trail: INSERT and SELECT only, with UPDATE, DELETE and TRUNCATE refused',
      'Ports and adapters for auth, storage, email, jobs and PDF; business code never imports a provider SDK',
      'Uploads typed by their bytes; files served only through short-lived signed URLs',
      'Each rule proven three times: a database test, an API test and a Playwright test',
    ],
    stack: ['TypeScript', 'React 19', 'Vite', 'TanStack Query', 'Hono', 'PostgreSQL 16 (RLS)', 'Better Auth', 'Zod', 'S3 / R2', 'Playwright'],
    link: '[EVIDENCE_LINK]',
    diagram: {
      title: 'Evidence architecture',
      groups: [{ label: 'POSTGRESQL 16', x: 344, y: 8, w: 288, h: 168 }],
      nodes: [
        { id: 'web', label: 'React web', sub: 'TanStack Query', x: 16, y: 106, kind: 'ui' },
        { id: 'api', label: 'Hono API', sub: 'session → tenant', x: 180, y: 106, kind: 'key' },
        { id: 'auth', label: 'Auth port', sub: 'Better Auth', x: 180, y: 24 },
        { id: 'storage', label: 'Storage port', sub: 'S3 / R2 · signed URLs', x: 180, y: 192 },
        { id: 'rls', label: 'Row-level security', sub: 'FORCE · composite FKs', x: 360, y: 36, w: 128, kind: 'data' },
        { id: 'rules', label: 'Rule triggers', sub: 'SoD · state machine', x: 496, y: 36, w: 124, kind: 'data' },
        { id: 'audit', label: 'Audit log', sub: 'append-only', x: 360, y: 112, w: 128, kind: 'data' },
        { id: 'queue', label: 'Job queue', sub: 'in Postgres', x: 496, y: 112, w: 124, kind: 'data' },
        { id: 'worker', label: 'Worker', sub: 'PDF · email', x: 496, y: 198, w: 124 },
      ],
      edges: [
        ['web', 'api'],
        ['api', 'auth'],
        ['api', 'storage'],
        ['api', 'rls'],
        ['rls', 'rules'],
        ['rules', 'audit'],
        ['queue', 'worker'],
      ],
    },
  },
  {
    id: 'plan-doctor',
    name: 'Plan Doctor',
    tagline: 'Field Service maintenance-plan diagnostics',
    kind: 'Salesforce-native',
    problem:
      'When a Field Service maintenance plan stops generating work orders, Salesforce gives no reason. Admins check the plan, every asset and every work rule by hand.',
    built:
      'A component for the Maintenance Plan record page that answers one question: why did this plan not generate work orders? It lists each blocker and fixes the most common one, stale or empty next-maintenance dates, in one click.',
    highlights: [
      'Checks dates, plan range, work type, frequency, last generation status and the user’s own permissions',
      'Rules taken from Salesforce’s published guidance for work-order generation',
      'Runs entirely in the org: no callouts, no connected app, no external server',
      'Scoped as a managed package with its own permission set',
    ],
    stack: ['Apex', 'LWC', 'Field Service', 'Dynamic SOQL', 'SFDX packaging'],
    link: '[PLAN_DOCTOR_LINK]',
    diagram: {
      title: 'Plan Doctor architecture',
      groups: [{ label: 'INSIDE THE ORG · NO CALLOUTS', x: 8, y: 8, w: 624, h: 246 }],
      nodes: [
        { id: 'page', label: 'Maintenance Plan', sub: 'record page', x: 24, y: 104, kind: 'ui' },
        { id: 'lwc', label: 'Plan Doctor', sub: 'LWC', x: 170, y: 104, kind: 'ui' },
        { id: 'fix', label: 'One-click fix', sub: 'reset stale dates', x: 170, y: 196 },
        { id: 'apex', label: 'Diagnostic engine', sub: 'Apex check rules', x: 318, y: 104, w: 140, kind: 'key' },
        { id: 'c1', label: 'Plan & dates', x: 488, y: 34, w: 130 },
        { id: 'c2', label: 'Assets & rules', x: 488, y: 88, w: 130 },
        { id: 'c3', label: 'Work type & frequency', x: 488, y: 142, w: 130 },
        { id: 'c4', label: 'User permissions', x: 488, y: 196, w: 130 },
      ],
      edges: [
        ['page', 'lwc'],
        ['lwc', 'apex'],
        ['lwc', 'fix'],
        ['apex', 'c1'],
        ['apex', 'c2'],
        ['apex', 'c3'],
        ['apex', 'c4'],
      ],
    },
  },
  {
    id: 'sf-tracker',
    name: 'SF Consultant Tracker',
    tagline: 'Chrome extension, Express API and a time dashboard',
    kind: 'Full-stack',
    problem: 'Consultants reconstruct their timesheets from memory, so time spent on configuration, development and testing in Salesforce is guesswork.',
    built:
      'A Manifest V3 Chrome extension that observes activity inside Salesforce. It records page types, clicks, editor activity (keystroke counts only, never content) and idle time, then sends it to an API that classifies it into work types and builds hourly summaries for a live dashboard.',
    highlights: [
      'Priority-ordered rule engine: idle → event signal → page type → URL, with session carry-forward',
      'Batched ingestion every 10–30 seconds; aggregation by cron every 5 minutes',
      'Idle detection from both event gaps and the Chrome idle API',
      'Privacy by design: captures counts and context, never typed content',
    ],
    stack: ['Chrome Extension (MV3)', 'JavaScript', 'Node.js', 'Express', 'SQLite', 'Chart.js'],
    link: '[SF_TRACKER_LINK]',
    diagram: {
      title: 'SF Consultant Tracker architecture',
      groups: [{ label: 'CHROME · MV3', x: 156, y: 14, w: 300, h: 88 }],
      nodes: [
        { id: 'sf', label: 'Salesforce tab', sub: 'any org', x: 16, y: 38, kind: 'ext' },
        { id: 'content', label: 'Content script', sub: 'nav · clicks · idle', x: 172, y: 38 },
        { id: 'sw', label: 'Service worker', sub: 'batches events', x: 320, y: 38 },
        { id: 'api', label: 'Express API', sub: 'validate · persist', x: 490, y: 38, w: 130, kind: 'key' },
        { id: 'cls', label: 'Classifier', sub: 'priority rules', x: 490, y: 136, w: 130 },
        { id: 'db', label: 'SQLite', sub: 'events · summaries', x: 320, y: 136, kind: 'data' },
        { id: 'agg', label: 'Aggregator', sub: 'cron · idle gaps', x: 320, y: 206 },
        { id: 'dash', label: 'Dashboard', sub: 'Chart.js · live', x: 160, y: 136, kind: 'ui' },
      ],
      edges: [
        ['sf', 'content'],
        ['content', 'sw'],
        ['sw', 'api'],
        ['api', 'cls'],
        ['cls', 'db'],
        ['agg', 'db'],
        ['db', 'dash'],
      ],
    },
  },
  {
    id: 'kyc-scanner',
    name: 'KYC Document Scanner',
    tagline: 'AI-assisted KYC/KYB document checklist inside Salesforce',
    kind: 'Salesforce-native',
    problem:
      'Compliance teams open each uploaded ID, registration or tax document and compare it to the record by hand: slow, inconsistent and hard to audit.',
    built:
      'A configurable document checklist on business and individual records. A React app embedded in an LWC accepts a PDF per requirement; a model extracts the details and screens for tampering, Apex compares them to the record, and the overall KYC status rolls up live.',
    highlights: [
      'The model only advises: Apex re-checks every field, so AI output can never mark a document Verified',
      'Prompt-injection hardening: documents treated as untrusted input',
      'Deterministic ICAO 9303 passport MRZ check-digit validation, independent of the AI',
      'Queueable with a Finalizer, so a failed job lands in Needs Review, never stuck',
      'API key in an External Credential behind a Named Credential; all Apex in user mode',
      'One-command PowerShell deploy: build React, package the static resource, deploy, test, assign access',
    ],
    stack: ['React', 'Vite', 'LWC', 'Apex', 'Queueable + Finalizer', 'Named Credentials', 'LLM document extraction', 'PowerShell'],
    link: '[KYC_SCANNER_LINK]',
    diagram: {
      title: 'KYC Document Scanner architecture',
      groups: [{ label: 'SALESFORCE ORG', x: 8, y: 8, w: 486, h: 246 }],
      nodes: [
        { id: 'react', label: 'React scanner', sub: 'in LWC container', x: 24, y: 40, kind: 'ui' },
        { id: 'ctrl', label: 'Verification API', sub: 'Apex · user mode', x: 178, y: 40, w: 136 },
        { id: 'job', label: 'Queueable check', sub: 'with Finalizer', x: 344, y: 40, w: 136 },
        { id: 'eval', label: 'Evaluator', sub: 'field match · MRZ', x: 344, y: 130, w: 136, kind: 'key' },
        { id: 'item', label: 'Checklist item', sub: 'status · risk', x: 178, y: 130, w: 136, kind: 'data' },
        { id: 'roll', label: 'Rollup service', sub: 'trigger → KYC status', x: 178, y: 204, w: 136 },
        { id: 'ai', label: 'AI model API', sub: 'extract · screen', x: 516, y: 40, w: 112, kind: 'ext' },
      ],
      edges: [
        ['react', 'ctrl'],
        ['ctrl', 'job'],
        ['job', 'ai', 'Named Cred.'],
        ['job', 'eval'],
        ['eval', 'item'],
        ['item', 'roll'],
      ],
    },
  },
  {
    id: 'quote-orchestration',
    name: 'Quote Approval Orchestration',
    tagline: 'Flow Orchestration with Apex decisioning and a reviewer workspace',
    kind: 'Salesforce-native',
    problem:
      'Discount approvals happened in email and chat. Reps could approve their own quotes, nothing was audited, and a failed step left a quote stuck.',
    built:
      'A record-triggered Flow Orchestration on Quote with four stages: prepare, manager, executive and finalize. Reviewers decide in a single-screen LWC workspace. The approval PDF is generated into Files, every decision is written to an immutable audit trail, and a human-in-the-loop step handles failures.',
    highlights: [
      'Thresholds as data (Custom Metadata): discount above 20% or margin below 15% adds an executive step',
      'Gating uses orchestration variables from step outputs, not a record that may not have refreshed mid-run',
      'Concurrency: soft lock by validation rules, FOR UPDATE in short transactions and a version token',
      'Manager step routed to the owner’s manager, so reps cannot approve their own quotes',
      'Customer-facing PDF deliberately excludes internal cost and margin',
      '39 Apex test methods and 11 LWC Jest tests',
    ],
    stack: ['Flow Orchestration', 'Apex', 'LWC', 'Visualforce PDF', 'Custom Metadata', 'Custom Permissions', 'Jest'],
    link: '[QUOTE_ORCHESTRATION_LINK]',
    diagram: {
      title: 'Quote Approval Orchestration architecture',
      groups: [{ label: 'FLOW ORCHESTRATION · QUOTE', x: 150, y: 8, w: 334, h: 150 }],
      nodes: [
        { id: 'rep', label: 'Review workspace', sub: 'LWC', x: 16, y: 64, kind: 'ui' },
        { id: 'prep', label: '1 · Prepare', sub: 'margin · routing', x: 166, y: 34, w: 140 },
        { id: 'mgr', label: '2 · Manager', sub: 'interactive', x: 330, y: 34, w: 140 },
        { id: 'exec', label: '3 · Executive', sub: 'if thresholds hit', x: 166, y: 100, w: 140 },
        { id: 'fin', label: '4 · Finalize', sub: 'PDF → approved', x: 330, y: 100, w: 140, kind: 'key' },
        { id: 'apex', label: 'Apex services', sub: 'decide · thresholds', x: 16, y: 196, kind: 'data' },
        { id: 'rec', label: 'Recovery step', sub: 'human-in-the-loop', x: 330, y: 196, w: 140 },
        { id: 'pdf', label: 'Approval PDF', sub: 'saved to Files', x: 504, y: 100, w: 124, kind: 'data' },
        { id: 'audit', label: 'Audit trail', sub: 'immutable events', x: 504, y: 196, w: 124, kind: 'data' },
      ],
      edges: [
        ['rep', 'prep'],
        ['rep', 'apex'],
        ['prep', 'mgr'],
        ['mgr', 'exec'],
        ['exec', 'fin'],
        ['fin', 'pdf'],
        ['fin', 'rec'],
        ['rec', 'audit'],
      ],
    },
  },
  {
    id: 'claude-sf-kit',
    name: 'Claude SF Kit',
    tagline: 'A safety layer for AI-assisted Salesforce development',
    kind: 'Tooling',
    problem:
      'AI coding agents can deploy to production, print access tokens or query customer data. On consulting teams with many client orgs, one wrong alias is a serious incident.',
    built:
      'An installable kit for Claude Code: global allow/ask/deny permission rules, a guard hook that blocks commands against protected orgs, an org-sync hook that notices newly authorised orgs, six review agents, nine slash commands and a per-project conventions file grounded in Salesforce Well-Architected.',
    highlights: [
      'Two layers: global safety installed once per machine, conventions once per project',
      'Guard hook reads a protected-org list the agent itself cannot edit',
      'Org-sync hook reads only alias, type and host; tokens are discarded',
      'Idempotent Bash and PowerShell installers that never overwrite existing settings',
      'Review agents for Apex, LWC, Flow, security, architecture and test writing',
    ],
    stack: ['Node.js', 'Bash', 'PowerShell', 'Claude Code hooks', 'Agents', 'Salesforce CLI'],
    link: '[CLAUDE_SF_KIT_LINK]',
    diagram: {
      title: 'Claude SF Kit architecture',
      groups: [{ label: 'GLOBAL SAFETY LAYER', x: 314, y: 30, w: 156, h: 214 }],
      nodes: [
        { id: 'dev', label: 'Developer', sub: 'prompt', x: 16, y: 108, kind: 'ext' },
        { id: 'cc', label: 'Claude Code', sub: 'agents · commands', x: 164, y: 108, kind: 'ui' },
        { id: 'guard', label: 'Guard hook', sub: 'before each command', x: 330, y: 62, kind: 'key' },
        { id: 'sync', label: 'Org-sync hook', sub: 'session start', x: 330, y: 178 },
        { id: 'sandbox', label: 'Sandbox / dev org', sub: 'allowed', x: 498, y: 14, w: 128 },
        { id: 'prod', label: 'Protected org', sub: 'blocked', x: 498, y: 100, w: 128, kind: 'ext' },
        { id: 'md', label: 'Project CLAUDE.md', sub: 'org roles', x: 498, y: 196, w: 128, kind: 'data' },
      ],
      edges: [
        ['dev', 'cc'],
        ['cc', 'guard'],
        ['cc', 'sync'],
        ['guard', 'sandbox', 'allow'],
        ['guard', 'prod', 'deny'],
        ['sync', 'md'],
      ],
    },
  },
];
