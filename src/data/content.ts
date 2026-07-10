export const services = [
  {
    n: '01',
    title: 'Lead Generation & Qualification',
    desc: 'Captures leads across channels, scores and qualifies automatically, personalizes outreach, routes hot leads to sales with full context.',
    tags: ['Real Estate', 'EdTech', 'SaaS', 'B2B Sales'],
  },
  {
    n: '02',
    title: 'Customer Support Automation',
    desc: 'Classifies incoming queries, resolves the standard ones, escalates the complex ones, drafts responses for approval, logs everything to CRM.',
    tags: ['E-commerce', 'D2C', 'Telecom'],
  },
  {
    n: '03',
    title: 'Recruitment & Hiring Automation',
    desc: 'Reads job descriptions, ranks candidates, runs async screening, schedules interviews, keeps the pipeline moving without manual chase.',
    tags: ['Staffing', 'HR', 'Agencies'],
  },
  {
    n: '04',
    title: 'Document Intelligence',
    desc: 'Reads and extracts from unstructured documents at scale (contracts, invoices, filings), routed to the right person or system.',
    tags: ['Legal', 'Finance', 'Insurance'],
  },
  {
    n: '05',
    title: 'Research & Competitive Intelligence',
    desc: 'Continuously monitors competitors, industry news, and regulatory shifts. Compiles structured reports, alerts on what matters.',
    tags: ['Strategy', 'Investment', 'Product'],
  },
  {
    n: '06',
    title: 'Internal Knowledge & Ops Assistant',
    desc: 'Trained on internal docs and SOPs. Employees ask, the system answers, drafts, routes, without a manager in the loop.',
    tags: ['Mid-size Cos', 'Internal Ops'],
  },
  {
    n: '07',
    title: 'Content & Marketing Automation',
    desc: 'Takes a brief or signal and produces on-brand drafts across formats, routed for human approval before anything publishes.',
    tags: ['Agencies', 'D2C', 'Media'],
  },
  {
    n: '08',
    title: 'Sales Intelligence & CRM Automation',
    desc: 'Monitors pipeline, enriches leads, flags stale deals, preps meeting briefs, updates CRM straight from call transcripts.',
    tags: ['B2B SaaS', 'Enterprise Sales'],
  },
]

export const process = [
  {
    step: '01',
    title: 'Audit & Discovery',
    desc: 'We spend real time inside your workflow: mapping what happens today, where agents fit, and what the ROI actually looks like. No build. Just clarity.',
  },
  {
    step: '02',
    title: 'Architecture & Proposal',
    desc: 'A concrete system design: which agents, what each one does, how they hand off. Timeline, milestones, pricing, all in writing before we touch a line of code.',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Production-grade agents on the Claude/Anthropic stack. Error handling, human-in-loop escalation, and monitoring built in from day one, not bolted on after.',
  },
  {
    step: '04',
    title: 'Ship & Monitor',
    desc: 'Live in your workflow in weeks, not quarters. Then we watch it: performance, token usage, error rates, and keep it sharp as your business changes.',
  },
]

export const edge = [
  {
    title: 'Certified expertise',
    desc: 'Anthropic-backed, verifiable Claude expertise. Not a generalist dev shop bolting AI onto a services menu.',
  },
  {
    title: 'Speed',
    desc: 'A working system in weeks, not the 6–8 month timelines of large system integrators.',
  },
  {
    title: 'Built for production',
    desc: 'Every system ships with error handling, escalation paths, and monitoring, because agents fail in the real world in ways demos never show.',
  },
  {
    title: 'One thing, deeply',
    desc: 'We are not a full-stack IT vendor. We design and run multi-agent systems. That is the entire business.',
  },
]

export const stats = [
  { value: '35%', label: 'CAGR, global agentic AI market' },
  { value: '58,000+', label: 'Mid-size Indian companies in target range' },
  { value: '6–8', label: 'Weeks to a working production system' },
]

export const tiers = [
  {
    name: 'Discovery',
    price: 'Fixed fee',
    desc: 'A short, paid engagement to map your workflow and validate feasibility before any commitment.',
    items: ['Workflow audit', 'ROI estimate', 'Architecture recommendation', 'Credited toward a build if you proceed'],
  },
  {
    name: 'Build',
    price: 'Scoped per system',
    desc: 'End-to-end design and delivery of a production multi-agent system tailored to one workflow.',
    items: ['Agent architecture & build', 'Integrations with your stack', 'Testing & edge-case hardening', 'Handover & documentation'],
    featured: true,
  },
  {
    name: 'Retainer',
    price: 'Monthly',
    desc: 'Ongoing monitoring, maintenance, and iteration once your system is live.',
    items: ['Performance monitoring', 'Model & prompt updates', 'Bug fixes & edge cases', 'Monthly performance review'],
  },
]
