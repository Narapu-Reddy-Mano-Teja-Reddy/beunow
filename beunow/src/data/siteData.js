// Central brand & contact metadata for BEUNOW

export const BRAND = {
  name: 'BEUNOW',
  parentCompany: 'Tenspick Labs',
  website: 'https://beunow.tenspick.com',
  email: 'beunow@tenspick.com',
  emailHref: 'mailto:beunow@tenspick.com',
  formRecipientEmail: 'tenspickofficial@gmail.com',
  formEndpoint: 'https://formsubmit.co/ajax/tenspickofficial@gmail.com',
  phoneDisplay: '+91 7330863893',
  phoneShort: '7330863893',
  phoneHref: 'tel:+917330863893',
  whatsappHref:
    'https://wa.me/917330863893?text=Hi%20BEUNOW%20team%2C%20I%20would%20like%20to%20learn%20more%20about%20AI%20agents%20for%20my%20business.',
  primaryMessage: 'Your AI Workforce. Always On.',
  mainTagline: "We build agents that work like you, even when you're away.",
  secondaryTagline: 'You Focus on Growth. We Handle the Work.',
  logo: '/assets/beunow-logo.webp',
  mark: '/assets/beunow-mark.webp',
};

export const WORKFORCE_AGENTS = [
  {
    id: 'support',
    title: 'Support Agent',
    shortLabel: 'Support',
    heroDesc: 'Handling customer queries',
    teamDesc: 'Resolve queries 24/7',
    image: '/assets/support-agent.webp',
    progress: 82,
    slug: 'customer-support-automation',
  },
  {
    id: 'sales',
    title: 'Sales Agent',
    shortLabel: 'Sales',
    heroDesc: 'Following up leads',
    teamDesc: 'Find, follow up & close leads',
    image: '/assets/sales-agent.webp',
    progress: 74,
    slug: 'sales-automation',
  },
  {
    id: 'operations',
    title: 'Operations Agent',
    shortLabel: 'Operations',
    heroDesc: 'Running daily workflows',
    teamDesc: 'Run and automate workflows',
    image: '/assets/operations-agent.webp',
    progress: 68,
    slug: 'workflow-automation',
  },
  {
    id: 'research',
    title: 'Research Agent',
    shortLabel: 'Research',
    heroDesc: 'Gathering insights',
    teamDesc: 'Collect, analyze & summarize',
    image: '/assets/research-agent.webp',
    progress: 79,
    slug: 'research-agents',
  },
  {
    id: 'productivity',
    title: 'Productivity Agent',
    shortLabel: 'Productivity',
    heroDesc: 'Automating routine tasks',
    teamDesc: 'Handle routine work & more',
    image: '/assets/productivity-agent.webp',
    progress: 86,
    slug: 'custom-ai-agents',
  },
];

export const PRODUCT_CATEGORIES = [
  'All',
  'Customer Conversations',
  'Sales & Marketing',
  'Operations & Productivity',
  'Custom AI',
];

// All 14 BEUNOW AI products & automation services
export const PRODUCTS = [
  {
    slug: 'ai-website-chatbots',
    title: 'AI Website Chatbots',
    shortTitle: 'AI Chatbots',
    category: 'Customer Conversations',
    icon: 'MessageSquareText',
    illustration: '/assets/delegate-chat.webp',
    summary:
      'Answer visitor questions, capture qualified leads, book meetings, and provide 24/7 support directly on your website.',
    tags: ['Website Chat', 'Lead Capture', 'Support'],
    description:
      'Your website never sleeps — and neither should your front desk. BEUNOW builds brand-trained AI chatbots that understand your products, policies, and pricing, resolve questions naturally, qualify high-intent visitors, and seamlessly escalate complex conversations to your team.',
    capabilities: [
      'Trained on your website pages, help docs, FAQs, and PDFs',
      'Instant lead capture with structured qualification questions',
      'Direct calendar booking inside the chat window',
      'Smart handoff to live agents via email, Slack, or CRM tickets',
      'Multi-language conversation support for global audiences',
    ],
    benefits: [
      'Eliminate missed inquiries during nights, weekends, and peak hours',
      'Shorten first-response time from hours to seconds',
      'Convert passive website traffic into qualified demo requests',
      'Reduce repetitive Level-1 support workload for human staff',
    ],
    idealFor: ['SaaS & Tech', 'E-commerce', 'Healthcare Clinics', 'Real Estate', 'Education'],
  },
  {
    slug: 'whatsapp-business-automation',
    title: 'WhatsApp Business Automation',
    shortTitle: 'WhatsApp Automation',
    category: 'Customer Conversations',
    icon: 'MessageCircle',
    illustration: '/assets/contact-agent.webp',
    summary:
      'Automate customer conversations, send order and booking updates, collect information, and drive sales on WhatsApp.',
    tags: ['WhatsApp Bot', 'Notifications', 'Campaigns'],
    description:
      'Meet your customers on the messaging app they check first. BEUNOW deploys intelligent WhatsApp Business AI agents that reply in natural language, qualify incoming inquiries, send automated reminders, collect documents or order details, and sync everything straight to your CRM.',
    capabilities: [
      '24/7 conversational replies for inbound WhatsApp messages',
      'Automated order confirmations, payment nudges, and booking reminders',
      'Interactive menu flows, quick replies, and catalog browsing',
      'Lead capture and instant synchronization with Google Sheets or CRM',
      'Opt-in broadcast follow-ups and segmented re-engagement sequences',
    ],
    benefits: [
      'Higher open and response rates compared to cold email follow-ups',
      'Zero lost leads from unanswered chats or slow manual typing',
      'Consistent, polite brand voice across every conversation',
      'Seamless escalation to human team members when needed',
    ],
    idealFor: ['Small Businesses', 'D2C & E-commerce', 'Real Estate', 'Clinics & Diagnostics'],
  },
  {
    slug: 'ai-voice-agents',
    title: 'AI Voice Agents',
    shortTitle: 'AI Voice Agents',
    category: 'Customer Conversations',
    icon: 'PhoneCall',
    illustration: '/assets/support-agent.webp',
    summary:
      'Handle inbound and outbound phone calls with natural, responsive AI voice agents that answer questions, qualify callers, and book slots.',
    tags: ['Inbound Calls', 'Voice AI', 'Booking'],
    description:
      'Never send another important caller to voicemail. Our AI Voice Agents greet callers naturally, answer common questions, screen sales inquiries, schedule appointments, and log full call summaries and action items directly into your business tools.',
    capabilities: [
      'Natural conversational speech handling with contextual follow-ups',
      'Inbound reception, FAQ handling, and smart department routing',
      'Outbound appointment confirmations and feedback follow-up calls',
      'Real-time calendar availability checks and instant booking',
      'Automated call transcripts, summaries, and CRM note logging',
    ],
    benefits: [
      'Handle simultaneous calls without busy signals or long hold queues',
      'Free front-desk staff from repetitive scheduling and status calls',
      'Capture caller intent and contact details with 100% consistency',
      'Extend phone coverage beyond standard business hours',
    ],
    idealFor: ['Healthcare', 'Real Estate', 'Automotive & Services', 'Enterprise Support'],
  },
  {
    slug: 'customer-support-automation',
    title: 'Customer Support Automation',
    shortTitle: 'Customer Support',
    category: 'Customer Conversations',
    icon: 'Headphones',
    illustration: '/assets/delegate-support.webp',
    summary:
      'Resolve customer queries, create tickets, route requests to the right team, and follow up automatically across channels.',
    tags: ['Ticketing', 'Auto Replies', 'Escalation'],
    description:
      'Deliver calm, accurate, round-the-clock support across email, web chat, WhatsApp, and helpdesk portals. BEUNOW support agents pull answers from your internal knowledge base, resolve routine tickets autonomously, tag urgency accurately, and brief your human agents before handoff.',
    capabilities: [
      'Omnichannel triage across email, chat, WhatsApp, and portals',
      'Automated ticket creation, tagging, priority scoring, and routing',
      'Grounded answers from product docs, SOPs, and order databases',
      'Proactive status follow-ups and CSAT check-ins after resolution',
      'Clear escalation summaries so humans never ask customers to repeat themselves',
    ],
    benefits: [
      'Keep response times consistently fast as ticket volume grows',
      'Allow human specialists to focus on nuanced, high-value issues',
      'Standardize policy accuracy across every customer interaction',
      'Gain clear visibility into recurring customer pain points',
    ],
    idealFor: ['E-commerce', 'SaaS Companies', 'Customer Support Teams', 'Enterprises'],
  },
  {
    slug: 'sales-automation',
    title: 'Sales Automation',
    shortTitle: 'Sales Automation',
    category: 'Sales & Marketing',
    icon: 'TrendingUp',
    illustration: '/assets/sales-agent.webp',
    summary:
      'Find and qualify leads, follow up across channels, book demos, and keep your sales pipeline moving automatically.',
    tags: ['Lead Discovery', 'Follow-ups', 'Meeting Booking'],
    description:
      'Great deals cool down when follow-ups slip. BEUNOW sales agents engage new leads immediately, ask smart qualification questions, answer product objections using approved playbooks, follow up politely until you get an answer, and drop booked meetings straight onto your reps’ calendars.',
    capabilities: [
      'Instant speed-to-lead outreach on form fill, chat, or WhatsApp',
      'Multi-touch follow-up sequences across email and messaging apps',
      'Qualification scoring based on your budget, timeline, and fit criteria',
      'Automated demo scheduling and pre-call reminder sequences',
      'Automatic CRM stage updates and pipeline hygiene reminders',
    ],
    benefits: [
      'Dramatically lower lead drop-off caused by delayed follow-ups',
      'Keep your sales team focused on closing warm, qualified calls',
      'Maintain disciplined follow-up without manual spreadsheet chasing',
      'Increase visibility into deal momentum and conversion bottlenecks',
    ],
    idealFor: ['B2B Teams', 'Real Estate', 'Marketing Agencies', 'Education Admissions'],
  },
  {
    slug: 'lead-generation-agents',
    title: 'Lead Generation Agents',
    shortTitle: 'Lead Generation',
    category: 'Sales & Marketing',
    icon: 'Target',
    illustration: '/assets/research-agent.webp',
    summary:
      'Identify ideal prospects, enrich contact records, score buyer intent, and prepare personalized outreach lists automatically.',
    tags: ['Prospecting', 'Enrichment', 'Scoring'],
    description:
      'Build a repeatable pipeline without spending hours copy-pasting profiles. BEUNOW Lead Generation Agents research matching companies, gather publicly available business context, enrich CRM rows, verify fit against your ICP, and draft tailored opening messages for team review.',
    capabilities: [
      'Automated ICP-aligned company and market research workflows',
      'Structured lead enrichment (industry, size, offering, public links)',
      'Custom fit-scoring rubrics and duplicate detection',
      'Context-aware outreach message drafts tailored per segment',
      'Clean exports directly into HubSpot, Salesforce, or Google Sheets',
    ],
    benefits: [
      'Save hours of manual list-building every week',
      'Focus outbound energy only on well-matched prospects',
      'Keep prospect records complete, organized, and ready to act on',
      'Support consistent top-of-funnel momentum alongside growth campaigns',
    ],
    idealFor: ['Marketing Agencies', 'B2B Sales Teams', 'Consultancies', 'Startups'],
  },
  {
    slug: 'email-automation',
    title: 'Email Automation',
    shortTitle: 'Email Automation',
    category: 'Sales & Marketing',
    icon: 'Mail',
    illustration: '/assets/icon-email.webp',
    summary:
      'Sort incoming emails, draft context-aware replies, run nurture sequences, and trigger workflows directly from your inbox.',
    tags: ['Inbox Triage', 'Smart Replies', 'Drip Flows'],
    description:
      'Reclaim hours buried in overflowing inboxes. BEUNOW Email Automation reads, categorizes, summarizes, and prepares replies for common business emails — from sales inquiries and vendor quotes to client updates and follow-up nudges — while keeping you in control of sensitive sends.',
    capabilities: [
      'Intelligent inbox categorization (sales, support, billing, urgent)',
      'Drafted responses grounded in your past answers and knowledge base',
      'Behavior-triggered welcome, onboarding, and re-engagement sequences',
      'Automatic extraction of attachments and key data into trackers',
      'Scheduled digest summaries for busy founders and team leads',
    ],
    benefits: [
      'Clear routine email volume before your morning coffee',
      'Prevent important customer or vendor threads from getting buried',
      'Keep tone polished, concise, and aligned with your brand',
      'Trigger downstream tasks automatically when key emails arrive',
    ],
    idealFor: ['Founders', 'Operations Teams', 'Sales Teams', 'Service Businesses'],
  },
  {
    slug: 'marketing-automation',
    title: 'Marketing Automation',
    shortTitle: 'Marketing Automation',
    category: 'Sales & Marketing',
    icon: 'Megaphone',
    illustration: '/assets/control-chart.webp',
    summary:
      'Run multi-channel campaigns, nurture leads, send personalized messages, and track engagement automatically.',
    tags: ['Campaigns', 'Lead Nurture', 'Personalization'],
    description:
      'Turn scattered marketing tasks into coordinated, always-on journeys. BEUNOW connects your lead sources, email tools, WhatsApp channels, and spreadsheets so every new subscriber receives timely, relevant messaging and your team gets crisp performance summaries without manual exports.',
    capabilities: [
      'Multi-step lead nurturing journeys across email and WhatsApp',
      'Audience segmentation based on inquiry source and engagement',
      'Automated webinar, launch, and seasonal campaign reminders',
      'Campaign performance summaries delivered to Slack or email',
      'UTM and attribution capture synced into CRM records',
    ],
    benefits: [
      'Stay consistently top-of-mind with prospects who are not ready yet',
      'Launch repeat campaigns faster with reusable workflow templates',
      'Eliminate manual list syncing between ads, forms, and CRMs',
      'Deliver timely, relevant touches instead of generic blasts',
    ],
    idealFor: ['Marketing Agencies', 'E-commerce', 'Education', 'Growth Teams'],
  },
  {
    slug: 'workflow-automation',
    title: 'Workflow Automation',
    shortTitle: 'Workflow Automation',
    category: 'Operations & Productivity',
    icon: 'Settings',
    illustration: '/assets/operations-agent.webp',
    summary:
      'Automate daily business tasks like data entry, reports, approvals, notifications, and cross-app workflows.',
    tags: ['Workflows', 'Data Sync', 'Reports'],
    description:
      'Connect the apps your business already runs on and retire repetitive copy-paste chores. BEUNOW designs resilient end-to-end workflows that move data cleanly between forms, CRMs, spreadsheets, Slack, Notion, email, and internal tools — with clear monitoring and exception alerts.',
    capabilities: [
      'Cross-app automation linking forms, CRMs, sheets, email, and Slack',
      'Automated daily, weekly, and monthly summary report generation',
      'Approval routing and task assignments triggered by status changes',
      'Structured document parsing and data validation before entry',
      'Error handling, retry rules, and team alerts for edge cases',
    ],
    benefits: [
      'Reduce manual data entry mistakes across disconnected systems',
      'Give operations leaders reliable, up-to-date visibility without chasing teams',
      'Scale daily task volume without linearly adding back-office overhead',
      'Keep processes documented, repeatable, and easy to adjust',
    ],
    idealFor: ['Small Businesses', 'Operations Teams', 'Agencies', 'Enterprises'],
  },
  {
    slug: 'research-agents',
    title: 'Research Agents',
    shortTitle: 'Research & Insights',
    category: 'Operations & Productivity',
    icon: 'Search',
    illustration: '/assets/research-agent.webp',
    summary:
      'Collect, analyze, and summarize information from the web, uploaded files, and internal business data into crisp briefs.',
    tags: ['Web Research', 'Data Analysis', 'Summaries'],
    description:
      'Move from raw documents to clear decisions in minutes instead of afternoons. BEUNOW Research Agents scan approved web sources, PDFs, reports, and spreadsheets, synthesize patterns and comparisons, flag key takeaways, and deliver concise structured summaries with source references.',
    capabilities: [
      'Competitor, market, and industry update monitoring briefs',
      'Multi-document comparison across PDFs, decks, and internal SOPs',
      'Structured data extraction into clean CSV or Notion tables',
      'Executive summary digests tailored for leadership meetings',
      'Citation-backed outputs to keep verification straightforward',
    ],
    benefits: [
      'Cut hours spent manually reading long decks and scattered web pages',
      'Keep teams updated with consistent weekly intelligence digests',
      'Surface actionable comparisons quickly before client pitches',
      'Standardize how research notes are formatted and stored',
    ],
    idealFor: ['Founders', 'Strategy Teams', 'Marketing Agencies', 'Consultants'],
  },
  {
    slug: 'appointment-booking-agents',
    title: 'Appointment Booking Agents',
    shortTitle: 'Scheduling & Booking',
    category: 'Operations & Productivity',
    icon: 'CalendarCheck',
    illustration: '/assets/how-it-works-relax.webp',
    summary:
      'Book meetings, manage calendar availability, send automated reminders, handle reschedules, and reduce no-shows.',
    tags: ['Calendar Sync', 'Meeting Booking', 'Reminders'],
    description:
      'Stop playing back-and-forth ping-pong to find a time slot. BEUNOW Appointment Booking Agents check real-time availability across Google Calendar and booking tools, confirm appointments across web chat, WhatsApp, or voice, send timely reminders, and process reschedules smoothly.',
    capabilities: [
      'Real-time calendar slot lookup with buffer and working-hour rules',
      'Instant booking via website chat, WhatsApp, email, or phone',
      'Automated confirmation messages and pre-meeting reminders',
      'Self-service rescheduling and cancellation handling',
      'Pre-appointment intake forms synced before the call starts',
    ],
    benefits: [
      'Eliminate scheduling delays that cause interested prospects to drop off',
      'Reduce missed appointments with friendly, timely nudges',
      'Save reception and sales teams hours of calendar coordination',
      'Deliver a smooth, modern booking experience 24/7',
    ],
    idealFor: ['Healthcare Clinics', 'Real Estate', 'Sales Teams', 'Education & Coaching'],
  },
  {
    slug: 'content-automation',
    title: 'Content Automation',
    shortTitle: 'Content Automation',
    category: 'Sales & Marketing',
    icon: 'FileText',
    illustration: '/assets/productivity-agent.webp',
    summary:
      'Create on-brand blog drafts, product descriptions, social captions, newsletters, and documentation workflows with AI.',
    tags: ['Blog Posts', 'Social Media', 'Docs'],
    description:
      'Maintain a steady publishing cadence without burning out your marketing team. BEUNOW sets up guided content pipelines that turn briefs, transcripts, or product specs into structured drafts tailored to your brand voice — ready for quick human review and scheduling.',
    capabilities: [
      'Brand-voice calibrated drafting for blogs, LinkedIn posts, and emails',
      'Repurposing one webinar, podcast, or doc into multi-channel assets',
      'Bulk e-commerce product description and FAQ generation',
      'Editorial calendar syncing with Notion, Google Docs, and CMS tools',
      'Human-in-the-loop review checkpoints before anything publishes',
    ],
    benefits: [
      'Multiply content output while keeping brand tone consistent',
      'Turn scattered internal knowledge into polished marketing assets',
      'Speed up catalog launches with consistent product copy',
      'Reduce blank-page bottlenecks for small marketing teams',
    ],
    idealFor: ['E-commerce', 'Marketing Agencies', 'B2B Content Teams', 'Founders'],
  },
  {
    slug: 'crm-automation',
    title: 'CRM Automation',
    shortTitle: 'CRM Automation',
    category: 'Operations & Productivity',
    icon: 'Database',
    illustration: '/assets/operations-agent.webp',
    summary:
      'Keep CRM records clean, log conversations automatically, update deal stages, enrich contacts, and trigger follow-up tasks.',
    tags: ['Auto Logging', 'Pipeline Sync', 'Data Hygiene'],
    description:
      'A CRM is only useful when it stays accurate. BEUNOW CRM Automation eliminates manual data logging by syncing chats, emails, call summaries, and lead forms straight into HubSpot, Salesforce, or your preferred CRM — automatically assigning owners and keeping deal pipelines tidy.',
    capabilities: [
      'Automatic contact creation, deduplication, and field enrichment',
      'Two-way sync between web chat, WhatsApp, email, and CRM timelines',
      'Call and chat summary notes attached directly to deal records',
      'Rule-based owner assignment and SLA reminder alerts',
      'Weekly pipeline hygiene checks flagging stalled opportunities',
    ],
    benefits: [
      'End messy, incomplete CRM records caused by rushed manual updates',
      'Give managers trustworthy real-time pipeline reporting',
      'Help reps spend less time updating fields and more time selling',
      'Ensure zero leads fall through the cracks during team handoffs',
    ],
    idealFor: ['Sales Teams', 'Real Estate Agencies', 'Enterprise Operations', 'Agencies'],
  },
  {
    slug: 'custom-ai-agents',
    title: 'Custom AI Agents',
    shortTitle: 'Custom AI Agents',
    category: 'Custom AI',
    icon: 'Sparkles',
    illustration: '/assets/cta-excited.webp',
    summary:
      'Bespoke AI agents engineered around your exact internal tools, proprietary workflows, approval rules, and business goals.',
    tags: ['Tailored Logic', 'API Integration', 'Private Data'],
    description:
      'When off-the-shelf automations are not enough, BEUNOW partners with you to architect, build, and maintain custom AI agents tailored to your organization’s unique processes — integrating securely with your databases, internal APIs, ERP/CRM platforms, and human approval checkpoints.',
    capabilities: [
      'Discovery workshops mapping your real workflow and exception paths',
      'Custom tool-calling agents integrated with your internal APIs and data',
      'Role-aware guardrails, approval gates, and audit logging',
      'Evaluation, monitoring, and iterative tuning as processes evolve',
      'Dedicated engineering support from Tenspick Labs',
    ],
    benefits: [
      'Automate high-impact, domain-specific workflows generic tools miss',
      'Maintain full control over brand behavior, policies, and approvals',
      'Build reusable AI infrastructure that grows with your company',
      'Move from concept to working deployment without hiring a full AI team',
    ],
    idealFor: ['Enterprise Businesses', 'Fast-Scaling Startups', 'Operations Leaders', 'Specialized Industries'],
  },
];

export const SOLUTIONS = [
  {
    id: 'small-businesses',
    title: 'Small Businesses',
    icon: 'Store',
    tagline: 'Look always-on without stretching a lean team thin.',
    description:
      'Small teams wear ten hats a day. BEUNOW agents cover your front desk, reply on WhatsApp and web chat, follow up quotes, and keep spreadsheets updated while you serve customers.',
    workflows: [
      'Instant inquiry replies on website and WhatsApp',
      'Automated quote follow-ups and booking reminders',
      'Daily lead summaries delivered straight to your phone or inbox',
    ],
    recommendedProducts: ['whatsapp-business-automation', 'ai-website-chatbots', 'appointment-booking-agents'],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    icon: 'ShoppingBag',
    tagline: 'Convert shoppers faster and resolve order questions around the clock.',
    description:
      'Shoppers abandon carts when questions wait for morning. AI agents answer sizing, shipping, and return questions instantly, send order updates on WhatsApp, and help draft crisp catalog copy.',
    workflows: [
      'Product Q&A and guided recommendations on storefront chat',
      'Automated shipping, delivery, and return status updates',
      'Abandoned inquiry nudges and product description workflows',
    ],
    recommendedProducts: ['ai-website-chatbots', 'whatsapp-business-automation', 'content-automation'],
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    icon: 'Building2',
    tagline: 'Qualify every property inquiry before it goes cold.',
    description:
      'In real estate, the first thoughtful response often wins the viewing. BEUNOW captures budget, preferred location, and move-in timeline across WhatsApp and web chat, then schedules site visits directly.',
    workflows: [
      '24/7 property inquiry qualification on WhatsApp and web',
      'Automated site-visit booking and reminder nudges',
      'CRM syncing and structured lead summaries for brokers',
    ],
    recommendedProducts: ['whatsapp-business-automation', 'appointment-booking-agents', 'crm-automation'],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: 'Stethoscope',
    tagline: 'Streamline patient scheduling and routine clinic communication.',
    description:
      'Help patients book, confirm, or reschedule appointments effortlessly via chat, voice, or WhatsApp — while relieving front-desk teams from repetitive timing, location, and preparation questions.',
    workflows: [
      'Appointment scheduling, confirmations, and reschedule handling',
      'Clinic hours, doctor availability, and department FAQs',
      'Follow-up reminders and structured intake pre-screening',
    ],
    recommendedProducts: ['appointment-booking-agents', 'ai-voice-agents', 'whatsapp-business-automation'],
  },
  {
    id: 'education',
    title: 'Education',
    icon: 'GraduationCap',
    tagline: 'Guide prospective students and families smoothly through admissions.',
    description:
      'Admissions seasons overwhelm counselors with hundreds of similar questions about courses, fees, deadlines, and scholarships. AI agents reply immediately and book counselor calls for serious applicants.',
    workflows: [
      '24/7 course, eligibility, and admissions FAQ handling',
      'Automated counselor callback and campus tour booking',
      'Application deadline reminders across WhatsApp and email',
    ],
    recommendedProducts: ['ai-website-chatbots', 'whatsapp-business-automation', 'sales-automation'],
  },
  {
    id: 'marketing-agencies',
    title: 'Marketing Agencies',
    icon: 'Layers',
    tagline: 'Scale client delivery, lead follow-ups, and reporting without burnout.',
    description:
      'Agencies juggle multiple client campaigns, content calendars, and lead pipelines at once. BEUNOW automates client reporting digests, lead enrichment, outreach drafts, and content repurposing pipelines.',
    workflows: [
      'Automated lead capture and follow-up systems for client accounts',
      'Research briefs, content drafts, and multi-channel repurposing',
      'Scheduled campaign summaries pushed to Slack or client email',
    ],
    recommendedProducts: ['marketing-automation', 'lead-generation-agents', 'content-automation'],
  },
  {
    id: 'customer-support-teams',
    title: 'Customer Support Teams',
    icon: 'Headphones',
    tagline: 'Clear routine ticket volume so specialists focus on complex cases.',
    description:
      'Equip your support desk with AI agents that answer repetitive questions accurately from your knowledge base, categorize tickets automatically, and escalate edge cases with clean context summaries.',
    workflows: [
      'Instant Tier-1 resolution across web, email, and WhatsApp',
      'Automated ticket creation, tagging, and priority routing',
      'Post-resolution follow-ups and issue trend summaries',
    ],
    recommendedProducts: ['customer-support-automation', 'ai-website-chatbots', 'email-automation'],
  },
  {
    id: 'sales-teams',
    title: 'Sales Teams',
    icon: 'TrendingUp',
    tagline: 'Keep reps focused on conversations that close revenue.',
    description:
      'Automate prospect research, instant inbound qualification, persistent polite follow-ups, meeting booking, and CRM logging so your sales team always enters calls prepared.',
    workflows: [
      'Sub-minute lead response and qualification across channels',
      'Automated follow-up cadences and calendar booking',
      'Zero-manual-entry CRM updates and call summary logs',
    ],
    recommendedProducts: ['sales-automation', 'lead-generation-agents', 'crm-automation'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Businesses',
    icon: 'ShieldCheck',
    tagline: 'Custom AI workforce architecture with governance and control.',
    description:
      'Partner with BEUNOW and Tenspick Labs to design bespoke multi-agent workflows aligned with your security standards, approval hierarchies, internal APIs, and cross-departmental operations.',
    workflows: [
      'Bespoke multi-tool agents connected to internal systems',
      'Human-in-the-loop approval gates and structured audit trails',
      'Dedicated onboarding, monitoring, and ongoing optimization',
    ],
    recommendedProducts: ['custom-ai-agents', 'workflow-automation', 'crm-automation'],
  },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    badge: 'Best to begin',
    priceLabel: 'Custom Quote',
    priceNote: 'Tailored to your workflow scope & message volume',
    description:
      'Ideal for small businesses and founders launching their first AI agent on website chat, WhatsApp, or email.',
    features: [
      '1 focused AI agent (Website, WhatsApp, or Email)',
      'Custom training on your business FAQs & documents',
      'Lead capture & structured email/sheet notifications',
      'Core tool integration (up to 2 apps)',
      'Guided setup & launch by BEUNOW team',
      'Email & WhatsApp onboarding support',
    ],
    ctaLabel: 'Request Starter Quote',
    ctaTo: '/contact?service=Starter+Plan+Enquiry',
    featured: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Popular',
    priceLabel: 'Custom Quote',
    priceNote: 'Flexible monthly engagement based on active agents',
    description:
      'Designed for growing teams automating sales, support, bookings, and cross-app workflows across multiple channels.',
    features: [
      'Multiple coordinated AI agents across channels',
      'WhatsApp Business, Web Chat, Email & CRM sync',
      'Automated appointment booking & reminder flows',
      'Multi-step sales & customer follow-up workflows',
      'Custom escalation rules & human handoff summaries',
      'Ongoing tuning, prompt updates & performance reviews',
    ],
    ctaLabel: 'Book Growth Consultation',
    ctaTo: '/book-demo',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'Full Scale',
    priceLabel: 'Tailored Proposal',
    priceNote: 'Scoped with Tenspick Labs engineering team',
    description:
      'For organizations needing bespoke AI agent architectures, internal API integrations, governance, and dedicated engineering.',
    features: [
      'Custom AI agents built around internal APIs & ERPs',
      'Multi-department workflow orchestration',
      'Human-in-the-loop approval gates & access controls',
      'AI Voice Agents & omnichannel automation suites',
      'Dedicated architecture workshop & deployment roadmap',
      'Priority support & continuous optimization',
    ],
    ctaLabel: 'Contact Enterprise Team',
    ctaTo: '/contact?service=Enterprise+Custom+AI+Agents',
    featured: false,
  },
];

export const ACTION_EXAMPLES = [
  {
    id: 'support',
    label: 'Customer support',
    icon: 'Headphones',
    headingIcon: 'Headphones',
    title: 'Example: AI Customer Support Agent',
    steps: [
      {
        icon: 'MessageSquareText',
        title: 'Customer asks a question',
        desc: 'On your website chat, WhatsApp, or email — anytime day or night.',
      },
      {
        icon: 'Sparkles',
        title: 'BEUNOW Agent analyzes',
        desc: 'Understands intent and finds the exact answer from your docs, FAQs, or policies.',
      },
      {
        icon: 'CheckCircle2',
        title: 'Responds instantly',
        desc: 'Sends a clear, helpful, brand-aligned reply without making them wait.',
      },
      {
        icon: 'CalendarCheck',
        title: 'Creates ticket & notifies',
        desc: 'If human help is needed, logs context, updates your CRM, and alerts your team.',
      },
    ],
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp automation',
    icon: 'MessageCircle',
    headingIcon: 'MessageCircle',
    title: 'Example: WhatsApp Lead & Booking Agent',
    steps: [
      {
        icon: 'MessageCircle',
        title: 'Lead sends WhatsApp message',
        desc: 'Clicks your ad, website button, or QR code to ask about pricing or availability.',
      },
      {
        icon: 'Sparkles',
        title: 'Agent qualifies naturally',
        desc: 'Answers key questions and asks for requirements, location, or preferred slot.',
      },
      {
        icon: 'CalendarCheck',
        title: 'Books & confirms slot',
        desc: 'Checks calendar availability, reserves the time, and sends confirmation details.',
      },
      {
        icon: 'Database',
        title: 'Syncs CRM & reminds',
        desc: 'Updates your lead sheet/CRM and sends an automated reminder before the call.',
      },
    ],
  },
  {
    id: 'sales',
    label: 'Sales follow-up',
    icon: 'TrendingUp',
    headingIcon: 'TrendingUp',
    title: 'Example: AI Sales Follow-Up Agent',
    steps: [
      {
        icon: 'Target',
        title: 'New lead arrives',
        desc: 'Captured from a website form, landing page, or incoming inquiry message.',
      },
      {
        icon: 'Mail',
        title: 'Instant personalized reply',
        desc: 'Acknowledges their specific need and shares relevant context within seconds.',
      },
      {
        icon: 'Clock',
        title: 'Polite multi-step follow-up',
        desc: 'Nudges unresponsive prospects on schedule without manual chasing.',
      },
      {
        icon: 'CalendarCheck',
        title: 'Hands off warm meetings',
        desc: 'Books the demo and posts a concise lead summary for your sales rep.',
      },
    ],
  },
  {
    id: 'operations',
    label: 'Operations (data & reports)',
    icon: 'Layers',
    headingIcon: 'Layers',
    title: 'Example: AI Operations & Reporting Agent',
    steps: [
      {
        icon: 'FileText',
        title: 'Inputs arrive across tools',
        desc: 'Form entries, invoices, support logs, or spreadsheet updates come in daily.',
      },
      {
        icon: 'Settings',
        title: 'Agent extracts & validates',
        desc: 'Cleans entries, flags missing fields, and routes records to the right destination.',
      },
      {
        icon: 'Database',
        title: 'Syncs systems automatically',
        desc: 'Keeps Notion, Google Sheets, CRM, and Slack aligned without copy-pasting.',
      },
      {
        icon: 'TrendingUp',
        title: 'Delivers summary brief',
        desc: 'Sends your team a clean daily or weekly digest of completed tasks and alerts.',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'General',
    q: 'What is BEUNOW and how is it connected to Tenspick Labs?',
    a: 'BEUNOW is an AI Agent as a Service (AaaS) platform built by Tenspick Labs. We design, configure, integrate, and maintain intelligent AI agents tailored to automate conversations, follow-ups, bookings, and repetitive workflows for businesses.',
  },
  {
    category: 'General',
    q: 'Do I need technical skills or coding knowledge to use BEUNOW?',
    a: 'No coding is required. You simply tell us what business tasks you want automated in plain language. Our team handles designing the agent workflow, connecting your approved tools, testing edge cases, and helping you launch.',
  },
  {
    category: 'WhatsApp & Channels',
    q: 'How does WhatsApp Business Automation work?',
    a: 'We integrate your AI agent with the official WhatsApp Business workflow so it can respond instantly to inbound messages, qualify leads, share approved product or service details, book appointments, send reminders, and hand off complex chats to your human team.',
  },
  {
    category: 'WhatsApp & Channels',
    q: 'Can the AI agent escalate conversations to a real human?',
    a: 'Yes. You stay in complete control. Whenever a conversation requires human judgment, pricing exceptions, or VIP attention, the agent pauses cleanly, summarizes what has been discussed so far, and notifies your team.',
  },
  {
    category: 'Integrations',
    q: 'Which business tools can BEUNOW connect with?',
    a: 'BEUNOW integrates with widely used business tools including WhatsApp Business, Gmail, Google Calendar, Slack, Notion, HubSpot, Salesforce, Google Sheets, webhooks, and custom REST APIs depending on your workflow requirements.',
  },
  {
    category: 'Pricing & Setup',
    q: 'How is BEUNOW priced?',
    a: 'Because every business workflow and volume requirement is unique, BEUNOW uses enquiry-based custom pricing across Starter, Growth, and Enterprise tiers. Contact us or book a demo and we will share a clear proposal tailored to your goals with no hidden surprises.',
  },
  {
    category: 'Pricing & Setup',
    q: 'How long does it take to launch an AI agent?',
    a: 'Focused workflows like website FAQs, lead capture, or basic WhatsApp automation can be scoped and prepared rapidly once your documents and tool access are ready. Custom multi-system enterprise agents follow a phased build, testing, and rollout timeline shared upfront.',
  },
  {
    category: 'Security & Control',
    q: 'How do you keep my business data and AI responses safe?',
    a: 'Agents are grounded in your approved business knowledge base, follow explicit guardrails on what they should and should not say, and can include human-approval steps before taking sensitive actions like sending external quotes or updating critical records.',
  },
  {
    category: 'Security & Control',
    q: 'Will the website claim AI agents are live before backend setup is finished?',
    a: 'Never. Every BEUNOW deployment is clearly scoped, tested in a staging environment with your team, and verified against your real business rules before going live for customers.',
  },
];

export const INTEGRATION_LIST = [
  { id: 'whatsapp', name: 'WhatsApp' },
  { id: 'gmail', name: 'Gmail' },
  { id: 'slack', name: 'Slack' },
  { id: 'notion', name: 'Notion' },
  { id: 'hubspot', name: 'HubSpot' },
  { id: 'salesforce', name: 'Salesforce' },
  { id: 'calendar', name: 'Calendar' },
];

export const SERVICE_OPTIONS = [
  'AI Website Chatbots',
  'WhatsApp Business Automation',
  'AI Voice Agents',
  'Customer Support Automation',
  'Sales Automation',
  'Lead Generation Agents',
  'Email Automation',
  'Marketing Automation',
  'Workflow Automation',
  'Research Agents',
  'Appointment Booking Agents',
  'Content Automation',
  'CRM Automation',
  'Custom AI Agents',
  'Starter Plan Enquiry',
  'Growth Consultation',
  'Enterprise Custom AI Agents',
  'General Enquiry',
];
