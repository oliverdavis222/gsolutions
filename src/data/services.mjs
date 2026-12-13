/**
 * Services offered. Copy here describes WHAT WE DO and HOW — never past
 * results, client names or numbers we can't prove.
 */
export const serviceGroups = [
  {
    id: 'consulting',
    label: 'Consulting',
    title: 'Consulting & advisory',
    intro:
      'Independent strategic advice for leadership and marketing teams. Engage it on its own, or as the foundation for the work we run for you.',
    services: [
      {
        slug: 'marketing-strategy',
        nav: 'Strategy',
        name: 'Marketing Strategy & Planning',
        short: 'Where to play, how to win and what to spend, turned into a plan your organization can execute.',
        summary:
          'We translate commercial goals into a digital marketing strategy: which audiences matter, which channels earn their budget, what the message is, and how progress will be measured. The result is a plan leadership can approve and teams can execute.',
        whatWeDo: [
          'Commercial goal mapping: revenue, pipeline and brand objectives turned into marketing targets',
          'Audience and customer-journey research',
          'Channel mix and budget allocation modeling',
          'Annual and quarterly marketing plans with owners and milestones',
          'KPI framework and forecasting',
          'Executive- and board-ready strategy presentations',
        ],
        deliverables: [
          'Digital marketing strategy',
          'Channel and budget allocation plan',
          '12-month roadmap with quarterly milestones',
          'KPI framework and targets',
        ],
        measures: [
          'Progress against revenue and pipeline targets',
          'Blended cost of acquisition',
          'Marketing efficiency ratio',
          'Share of search and market visibility',
        ],
      },
      {
        slug: 'marketing-audits',
        nav: 'Audits',
        name: 'Marketing Audits & Performance Reviews',
        short: 'An independent, line-by-line review of what your marketing does today, and what it should do next.',
        summary:
          'A structured, independent review of your ad accounts, website, search presence, content, CRM and analytics. We identify wasted spend, missed demand and measurement gaps, then rank every recommendation by impact and effort.',
        whatWeDo: [
          'Paid media account audits across search, social and programmatic',
          'Technical and content SEO audits',
          'Analytics and tracking accuracy review',
          'Website conversion and user-experience review',
          'CRM and email program review',
          'Competitive benchmarking',
        ],
        deliverables: [
          'Audit report with findings by channel',
          'Prioritized action plan, ranked by impact and effort',
          'Quick wins for the first 30 days',
          'Executive summary and walkthrough session',
        ],
        measures: [
          'Spend identified as wasted or misallocated',
          'Tracking coverage and data accuracy',
          'Projected impact of prioritized fixes',
        ],
      },
      {
        slug: 'go-to-market',
        nav: 'Go-to-market',
        name: 'Go-to-Market & Positioning',
        short: 'Launch products, enter new markets and sharpen your message with research-backed positioning.',
        summary:
          'For launches, new markets, rebrands and repositioning. We research the audience and the competitive landscape, define positioning and messaging, and build the plan that takes it to market across digital channels.',
        whatWeDo: [
          'Market, audience and competitor research',
          'Positioning and value-proposition development',
          'Messaging frameworks by audience and funnel stage',
          'Launch planning and channel sequencing',
          'Offer and message testing',
          'Sales and marketing alignment',
        ],
        deliverables: [
          'Market and competitor landscape',
          'Positioning and messaging framework',
          'Go-to-market plan and launch calendar',
          'Creative brief for campaign development',
        ],
        measures: [
          'Awareness and consideration lift',
          'Qualified demand in target segments',
          'Launch-period acquisition cost',
          'Message testing results',
        ],
      },
      {
        slug: 'martech-measurement',
        nav: 'MarTech & data',
        name: 'MarTech, Data & Measurement',
        short: 'The right stack, clean data and measurement leadership can trust.',
        summary:
          'We help you choose, connect and govern the tools behind your marketing (analytics, tag management, CRM, automation and reporting) so every decision rests on accurate, privacy-compliant data.',
        whatWeDo: [
          'Marketing technology stack review and selection',
          'Measurement planning and attribution approach',
          'Consent-aware, privacy-compliant tracking (CCPA/CPRA, GDPR)',
          'CRM and marketing-automation architecture',
          'Data integration across ad platforms, CRM and analytics',
          'Dashboard and reporting design',
        ],
        deliverables: [
          'MarTech stack recommendation',
          'Measurement plan and tracking specification',
          'Implementation roadmap',
          'Executive reporting dashboard',
        ],
        measures: [
          'Tracking accuracy and coverage',
          'Time from data to decision',
          'Attribution confidence',
          'Stack cost versus utilization',
        ],
      },
      {
        slug: 'team-enablement',
        nav: 'Team enablement',
        name: 'Team Enablement & Advisory',
        short: 'Build in-house capability, structure your team and choose the right partners.',
        summary:
          'Ongoing advisory for marketing leaders and their teams. We help you structure the function, upskill people, set up processes, and select or oversee agencies and vendors, including fractional marketing leadership when you need it.',
        whatWeDo: [
          'Marketing team structure and role design',
          'Training and workshops for in-house teams',
          'Playbooks, processes and approval workflows',
          'Agency and vendor selection and oversight',
          'Fractional marketing leadership',
          'Ongoing executive advisory',
        ],
        deliverables: [
          'Team and operating-model recommendations',
          'Custom playbooks and process documentation',
          'Training sessions and materials',
          'Vendor scorecards and briefs',
        ],
        measures: [
          'Team capability and output',
          'Speed from brief to launch',
          'Vendor performance against agreed KPIs',
        ],
      },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing services',
    title: 'Digital marketing services',
    intro:
      'Hands-on planning, production and management across every major digital channel, run as one connected system rather than a set of separate vendors.',
    services: [
      {
        slug: 'seo',
        nav: 'SEO & AI search',
        name: 'SEO & AI Search Visibility',
        short: 'Be found in classic search results and in AI-generated answers.',
        summary:
          'Search is where intent lives. We improve your site’s technical health, content and authority so you rank for the searches that matter commercially, and we structure content so it can be cited in AI search experiences and assistants.',
        whatWeDo: [
          'Technical SEO: crawlability, speed, structured data, indexation',
          'Keyword and search-intent research mapped to your funnel',
          'On-page optimization and content briefs',
          'Local SEO and Google Business Profile management',
          'Digital PR and authority building',
          'AI search visibility (generative engine optimization)',
        ],
        deliverables: [
          'Technical audit and fix roadmap',
          'Keyword and content strategy',
          'Monthly optimization and content plan',
          'Rankings, traffic and visibility reporting',
        ],
        measures: [
          'Organic traffic and conversions',
          'Rankings for priority keywords',
          'Visibility in AI-generated answers',
          'Organic share of search',
        ],
      },
      {
        slug: 'paid-media',
        nav: 'Paid media',
        name: 'Paid Media & PPC',
        short: 'Search, social, video and programmatic campaigns managed for return, not just reach.',
        summary:
          'We plan, build and manage paid campaigns across search engines, social platforms, video and programmatic networks, with disciplined budget control, continuous testing and reporting tied to revenue.',
        whatWeDo: [
          'Google Ads and Microsoft Advertising: search, shopping, Performance Max',
          'Paid social on Meta, LinkedIn, TikTok, Pinterest and more',
          'YouTube and connected-TV video campaigns',
          'Programmatic display and retargeting',
          'Audience strategy, bidding and budget pacing',
          'Ad creative and landing-page testing',
        ],
        deliverables: [
          'Media plan and budget allocation',
          'Campaign architecture and launch',
          'Ongoing optimization and test log',
          'Weekly pacing and monthly performance reports',
        ],
        measures: [
          'Return on ad spend (ROAS)',
          'Cost per acquisition and cost per lead',
          'Conversion volume and lead quality',
          'Incremental revenue',
        ],
      },
      {
        slug: 'social-media',
        nav: 'Social media',
        name: 'Social Media Marketing',
        short: 'A consistent, credible brand presence, and a community that grows around it.',
        summary:
          'We manage organic social media for brands that need to look and sound right on every platform: strategy, content calendars, production, publishing, community management and reporting.',
        whatWeDo: [
          'Platform strategy and channel selection',
          'Content calendars and editorial planning',
          'Post, short-form video and story production',
          'Community management and moderation',
          'Influencer and creator partnerships',
          'Social listening and reputation monitoring',
        ],
        deliverables: [
          'Social media strategy',
          'Monthly content calendar',
          'Ready-to-publish content',
          'Community and listening reports',
        ],
        measures: [
          'Reach and engagement quality',
          'Audience growth in target segments',
          'Traffic and conversions from social',
          'Sentiment and share of voice',
        ],
      },
      {
        slug: 'content-creative',
        nav: 'Content & creative',
        name: 'Content & Creative',
        short: 'Content and creative that earns attention and builds trust.',
        summary:
          'From thought leadership to campaign creative, we produce the words, visuals and video behind every channel: on brief, on brand, and built around what your audience searches for and responds to.',
        whatWeDo: [
          'Content strategy and editorial planning',
          'Articles, guides, reports and thought leadership',
          'Campaign concepts and ad creative',
          'Graphic design and brand-consistent templates',
          'Video scripting and production',
          'Copywriting for web, email and ads',
        ],
        deliverables: [
          'Content strategy and calendar',
          'Production-ready content and creative',
          'Brand-aligned templates',
          'Content performance reviews',
        ],
        measures: [
          'Engagement and time on content',
          'Content-assisted conversions',
          'Search visibility of content',
          'Creative test win rate',
        ],
      },
      {
        slug: 'email-automation',
        nav: 'Email & automation',
        name: 'Email & Marketing Automation',
        short: 'Lifecycle programs that nurture leads and bring customers back.',
        summary:
          'We design and run email and automation programs that move people from first interaction to purchase and beyond: segmented, personalized and connected to your CRM.',
        whatWeDo: [
          'Lifecycle and customer-journey mapping',
          'Automated flows: welcome, nurture, cart recovery, re-engagement',
          'Newsletters and campaign email',
          'Segmentation and personalization',
          'Lead scoring and sales handoff',
          'Deliverability and list health management',
        ],
        deliverables: [
          'Lifecycle strategy',
          'Automated flows, built and tested',
          'Email templates and campaign calendar',
          'Monthly program reporting',
        ],
        measures: [
          'Revenue or pipeline from email',
          'Open, click and conversion rates',
          'Lead-to-customer conversion',
          'List growth and health',
        ],
      },
      {
        slug: 'web-cro',
        nav: 'Web & CRO',
        name: 'Websites, Landing Pages & CRO',
        short: 'Turn more of the traffic you already have into leads and customers.',
        summary:
          'We design and optimize websites and landing pages for conversion, combining analytics, user research and structured A/B testing to steadily raise the share of visitors who take action.',
        whatWeDo: [
          'Conversion audits and funnel analysis',
          'Landing-page design and development',
          'A/B and multivariate testing',
          'User research, heatmaps and session analysis',
          'Form and checkout optimization',
          'Site speed and mobile experience improvements',
        ],
        deliverables: [
          'Conversion audit and test roadmap',
          'New or redesigned landing pages',
          'Test results with documented learnings',
          'Implementation-ready recommendations',
        ],
        measures: [
          'Conversion rate',
          'Cost per conversion',
          'Revenue per visitor',
          'Test velocity and win rate',
        ],
      },
      {
        slug: 'analytics',
        nav: 'Analytics',
        name: 'Analytics & Reporting',
        short: 'Clear reporting that shows what is working, and what to do next.',
        summary:
          'We set up and maintain the analytics behind every channel, and turn the data into reporting your leadership team will actually read: concise, accurate and tied to business outcomes.',
        whatWeDo: [
          'GA4 and Google Tag Manager implementation',
          'Conversion and event tracking',
          'Cross-channel dashboards (e.g. Looker Studio)',
          'Attribution and incrementality analysis',
          'Monthly and quarterly performance reviews',
          'Forecasting and scenario planning',
        ],
        deliverables: [
          'Tracking implementation and QA',
          'Live performance dashboard',
          'Monthly performance report',
          'Quarterly business review',
        ],
        measures: [
          'Data accuracy',
          'Reporting adoption by stakeholders',
          'Decisions informed by testing',
          'Forecast versus actual',
        ],
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) =>
  g.services.map((s) => ({ ...s, group: g.id, groupLabel: g.label })),
);
