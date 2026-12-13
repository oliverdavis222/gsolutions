/**
 * Shared copy: process, commitments, engagement models, audiences, platforms,
 * FAQ. Statements are about how we work (true going forward), never about
 * past clients or results.
 */
import { site, addressLines } from '../site.config.mjs';

export const process = [
  {
    n: '01',
    overview: 'We review your accounts, speak with stakeholders and identify what is holding growth back.',
    title: 'Discover',
    when: 'Weeks 1–2',
    text: 'Stakeholder interviews, audits of your accounts, analytics and website, and research into your audience and competitors. We learn your goals, constraints and approval process before recommending anything.',
    receive: 'Discovery findings and audit report',
  },
  {
    n: '02',
    overview: 'We agree on audiences, channel budgets and the measures that will guide investment.',
    title: 'Strategy',
    when: 'Weeks 2–4',
    text: 'Channel strategy, budget allocation, audiences and messaging, and a measurement framework that defines what success looks like, written down and agreed with you.',
    receive: 'Strategy and measurement plan, signed off by you',
  },
  {
    n: '03',
    overview: 'We prepare campaigns, creative and tracking, then bring the work to you for approval.',
    title: 'Build',
    when: 'Weeks 3–6',
    text: 'Tracking implementation, campaign architecture, creative and content production, and landing pages, with every asset quality-checked and routed through your approvals.',
    receive: 'Launch-ready campaigns, assets and validated tracking',
  },
  {
    n: '04',
    overview: 'We release campaigns in stages and check early results against the plan.',
    title: 'Launch',
    when: 'Week 6 onward',
    text: 'A phased go-live with close daily monitoring in the first weeks, so early signals are acted on quickly and budget is protected.',
    receive: 'Launch report and live performance dashboard',
  },
  {
    n: '05',
    overview: 'We test improvements and move budget toward the channels that earn it.',
    title: 'Optimize & scale',
    when: 'Ongoing',
    text: 'A structured testing roadmap, budget reallocation toward what works, monthly reporting and quarterly business reviews, then expansion into new channels, audiences and markets.',
    receive: 'Monthly reports, quarterly reviews and an updated roadmap',
  },
];

export const commitments = [
  {
    icon: 'key',
    title: 'You own everything',
    text: 'Ad accounts, analytics, data, creative and content are set up in your name and remain yours. Always.',
  },
  {
    icon: 'person',
    title: 'One accountable lead',
    text: 'A single point of contact who knows your business and answers for results across every channel and workstream.',
  },
  {
    icon: 'chart',
    title: 'Transparent reporting',
    text: 'Live dashboards and plain-language reports. Every number is traceable to its source, and nothing is hidden behind jargon.',
  },
  {
    icon: 'compass',
    title: 'Strategy before spend',
    text: 'No campaign launches without an agreed objective, audience, budget and measure of success.',
  },
  {
    icon: 'shield',
    title: 'Confidential by default',
    text: 'We sign your NDA before discovery, and never reference your business publicly without your written permission.',
  },
  {
    icon: 'target',
    title: 'Measured on outcomes',
    text: 'We report on revenue, pipeline and cost of acquisition, not just clicks, impressions and activity.',
  },
];

export const engagements = [
  {
    name: 'Consulting engagement',
    tagline: 'Fixed scope. Fixed fee.',
    text: 'Strategy, audits, go-to-market plans, measurement design or team advisory, delivered over a defined period with clear deliverables.',
    bestFor: 'Leadership teams that need an independent view, or a plan, before investing.',
    includes: ['Discovery and stakeholder interviews', 'Written recommendations and roadmap', 'Executive presentation', 'Handover to your team or partners'],
    term: 'Typically 4–12 weeks',
  },
  {
    name: 'Managed marketing',
    tagline: 'We run it, end to end.',
    text: 'We plan, run and optimize your digital channels as an extension of your team, under one strategy, one dashboard and one accountable lead.',
    bestFor: 'Companies that want a specialist team to own channel execution and results.',
    includes: ['Multi-channel planning and management', 'Creative and content production', 'Live dashboard and monthly reporting', 'Quarterly business reviews'],
    term: 'Monthly fee, reviewed quarterly',
    featured: true,
  },
  {
    name: 'Embedded & advisory',
    tagline: 'Inside your team.',
    text: 'Specialists who work within your team, tools and routines, or a standing advisory relationship with your marketing leadership.',
    bestFor: 'In-house teams that need extra capacity, specific expertise or an outside perspective.',
    includes: ['Dedicated specialist hours', 'Participation in your planning and stand-ups', 'Training and documentation', 'On-call strategic advice'],
    term: 'Flexible monthly commitment',
  },
];

export const audiences = [
  {
    title: 'Enterprise & corporate brands',
    text: 'Multiple stakeholders, brand governance and formal approvals. Our process is built to work inside them, not around them.',
  },
  {
    title: 'Growth-stage companies',
    text: 'Moving from founder-led marketing to a repeatable, measurable growth engine with the right team and tools behind it.',
  },
  {
    title: 'B2B & professional services',
    text: 'Long sales cycles, buying committees and pipeline that must be traced from first touch to closed revenue.',
  },
  {
    title: 'Consumer & e-commerce',
    text: 'Full-funnel performance, from discovery and acquisition through conversion, retention and lifetime value.',
  },
  {
    title: 'Entertainment, media & creative',
    text: 'Launches, release windows and audience building for entertainment, media and creative businesses.',
  },
  {
    title: 'Regulated categories',
    text: 'Finance, healthcare, legal and other sectors where every claim is reviewed, and compliance shapes the plan.',
  },
];

/** Platforms the team works in. Names are trademarks of their owners; no partnership implied. */
export const platforms = [
  { group: 'Advertising', items: ['Google Ads', 'Microsoft Advertising', 'Meta', 'LinkedIn', 'TikTok', 'YouTube', 'Pinterest', 'Amazon Ads'] },
  { group: 'Analytics & data', items: ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'Search Console', 'BigQuery'] },
  { group: 'CRM & automation', items: ['HubSpot', 'Salesforce', 'Klaviyo', 'Mailchimp'] },
  { group: 'Web & commerce', items: ['WordPress', 'Shopify', 'Webflow'] },
  { group: 'Search & research', items: ['Semrush', 'Ahrefs', 'Screaming Frog'] },
];

const office = addressLines().join(', ');

export const faqs = [
  {
    topic: 'Company',
    q: `What does ${site.name} do?`,
    a: `${site.name} is a digital marketing and marketing consulting company. We advise leadership teams on strategy, measurement and go-to-market, and we plan and run digital marketing across search, paid media, social, content, email and web.`,
  },
  {
    topic: 'Getting started',
    q: 'What kinds of companies are you set up to work with?',
    a: 'Established companies and fast-growing businesses where marketing has real stakes: meaningful budgets, several stakeholders, brand standards and approval processes. Our process, reporting and governance are designed for that environment.',
  },
  {
    topic: 'Getting started',
    q: 'Can we hire you for consulting only?',
    a: 'Yes. Consulting engagements such as audits, strategy, go-to-market planning, measurement design and team enablement stand on their own. They can be delivered to your in-house team or your existing agencies. Execution is available, never required.',
  },
  {
    topic: 'Getting started',
    q: 'How does an engagement start?',
    a: 'With a conversation about your goals. If there is a fit, we run a short discovery, then send a written proposal covering scope, timeline, team and fees. Nothing starts until you have agreed to it.',
  },
  {
    topic: 'Getting started',
    q: 'How is pricing structured?',
    a: 'Consulting projects are quoted as a fixed fee for a defined scope. Ongoing marketing management is billed as a monthly fee. Advertising spend is paid directly to the platforms from accounts you own, so it is always visible to you.',
  },
  {
    topic: 'Day-to-day work',
    q: 'Who owns the ad accounts, data and creative?',
    a: 'You do. Accounts are created in your name, or we are granted access to yours. All data, creative and content we produce for you belong to you.',
  },
  {
    topic: 'Day-to-day work',
    q: 'How do you report on performance?',
    a: 'Every engagement gets a live dashboard, a monthly report with written commentary and next steps, and a quarterly business review with leadership. Reporting focuses on the outcomes agreed in the strategy phase.',
  },
  {
    topic: 'Day-to-day work',
    q: 'Will you sign an NDA?',
    a: 'Yes. We are glad to sign your NDA before discovery begins.',
  },
  {
    topic: 'Day-to-day work',
    q: 'Do you work alongside in-house teams and other agencies?',
    a: 'Yes. We can lead, support or advise. Ownership of each channel and deliverable is agreed up front so responsibilities never overlap.',
  },
  {
    topic: 'Company',
    q: 'Where are you located?',
    a: `Our office is at ${office}. We meet in person across the Los Angeles area and work remotely with teams anywhere.`,
  },
];
