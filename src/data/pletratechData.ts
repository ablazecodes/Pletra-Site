export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ClientLogo {
  name: string;
  sector: string;
  markStyle: 'serif' | 'geometric' | 'mono' | 'condensed';
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  clouds: string[];
  deliverables: string[];
  outcome: string;
  spanWide?: boolean;
}

export interface AgentforceScenario {
  id: string;
  label: string;
  userPrompt: string;
  dataSources: string[];
  agentActions: string[];
  systemResponse: string;
  handoffRule: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  summary: string;
  cloudsUsed: string[];
  challengesSolved: string[];
  blueprintOutcome: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
  metric: string;
}

export interface CaseStudyItem {
  id: string;
  industry: string;
  title: string;
  summary: string;
  metric: string;
  timeframe: string;
  stack: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STATS: StatItem[] = [
  {
    id: 'projects',
    target: 150,
    suffix: '+',
    label: 'Projects Completed',
    detail: 'Enterprise & mid-market Salesforce rollouts since 2018',
  },
  {
    id: 'csat',
    target: 99,
    suffix: '%',
    label: 'Customer Satisfaction',
    detail: 'Verified post-launch delivery and managed support retention',
  },
  {
    id: 'experts',
    target: 100,
    suffix: '+',
    label: 'Certified Salesforce Experts',
    detail: 'Architects, CPQ specialists, and AI engineers across 3 regions',
  },
];

// PLACEHOLDER NOTE: Client logos currently render clean editorial wordmarks.
// Replace with approved client SVG brand marks in /src/components/ClientLogoMark.tsx prior to production launch.
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Bank of America', sector: 'Financial Services', markStyle: 'serif' },
  { name: 'BD', sector: 'Healthcare', markStyle: 'geometric' },
  { name: 'Bunge', sector: 'Agribusiness', markStyle: 'condensed' },
  { name: 'Cigna', sector: 'Healthcare', markStyle: 'geometric' },
  { name: 'Cloud Synapps', sector: 'Cloud Partner', markStyle: 'mono' },
  { name: 'Connexink', sector: 'Enterprise SaaS', markStyle: 'geometric' },
  { name: 'DKS', sector: 'Technology', markStyle: 'mono' },
  { name: "Driscoll's", sector: 'Consumer & Supply', markStyle: 'serif' },
  { name: 'Gravity', sector: 'Software', markStyle: 'geometric' },
  { name: 'IIO', sector: 'Digital Systems', markStyle: 'mono' },
  { name: 'KVP', sector: 'Enterprise Consulting', markStyle: 'condensed' },
  { name: 'Nutanix', sector: 'Cloud Infrastructure', markStyle: 'geometric' },
  { name: 'Orange', sector: 'Telecommunications', markStyle: 'condensed' },
  { name: 'Region of Peel', sector: 'Public Sector', markStyle: 'serif' },
  { name: 'Sysco', sector: 'Global Distribution', markStyle: 'condensed' },
  { name: 'Transfuneel', sector: 'Logistics', markStyle: 'mono' },
  { name: 'Viptela', sector: 'Networking', markStyle: 'geometric' },
  { name: 'VMware', sector: 'Enterprise Cloud', markStyle: 'geometric' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'salesforce-clouds',
    index: '01',
    title: 'Core Salesforce Clouds',
    shortDesc:
      'Unified architecture across Sales, Service, Marketing, Commerce, and Salesforce Industries tailored to complex enterprise workflows.',
    clouds: ['Sales Cloud', 'Service Cloud', 'Marketing Cloud', 'Commerce Cloud', 'Salesforce Industries'],
    deliverables: [
      'Multi-org consolidation & territory modeling',
      'Omni-channel service routing & SLA automation',
      'B2B/D2C storefront and journey orchestration',
    ],
    outcome: 'Single source of commercial truth from first touch to renewal.',
    spanWide: true,
  },
  {
    id: 'agentforce-ai',
    index: '02',
    title: 'Agentforce & Salesforce AI',
    shortDesc:
      'Production-ready autonomous AI agents grounded in your live CRM, ERP, and Data 360 records with deterministic escalation rules.',
    clouds: ['Agentforce', 'Einstein Trust Layer', 'Prompt Builder', 'Apex Actions'],
    deliverables: [
      'Custom Agentforce topics, actions & guardrails',
      'RAG indexing over knowledge bases & order histories',
      'Human-in-the-loop warm handoffs in Service Console',
    ],
    outcome: 'Deflects routine inquiries while preserving compliance and auditability.',
  },
  {
    id: 'revenue-cloud-cpq',
    index: '03',
    title: 'Revenue Cloud & CPQ',
    shortDesc:
      'Accelerate quote-to-cash with governed product catalogs, tiered pricing rules, multi-year subscriptions, and automated billing.',
    clouds: ['Salesforce CPQ', 'Revenue Cloud', 'Billing', 'CLM'],
    deliverables: [
      'Complex bundle & attribute-based pricing architecture',
      'Amendment, renewal & co-termination automation',
      'ERP & payment gateway quote-to-cash synchronization',
    ],
    outcome: 'Eliminates quoting errors and compresses deal desk turnaround.',
  },
  {
    id: 'data-360',
    index: '04',
    title: 'Data 360 (Data Cloud)',
    shortDesc:
      'Real-time identity resolution and zero-copy federation connecting Snowflake, AWS, and transactional databases directly to Customer 360.',
    clouds: ['Data 360', 'Zero-Copy Lakehouse', 'Identity Resolution'],
    deliverables: [
      'Unified customer profile & consent data modeling',
      'Zero-copy Snowflake & Azure Synapse ingestion',
      'Real-time calculated insights triggering CRM flows',
    ],
    outcome: 'Activates enterprise warehouse data across sales, service, and AI.',
  },
  {
    id: 'mulesoft',
    index: '05',
    title: 'MuleSoft Integration',
    shortDesc:
      'API-led connectivity linking Salesforce cleanly with SAP, Oracle, NetSuite, legacy mainframes, and third-party partner ecosystems.',
    clouds: ['Anypoint Platform', 'MuleSoft Composer', 'API Governance'],
    deliverables: [
      'System, process & experience API layer architecture',
      'Event-driven order & inventory synchronization',
      'High-throughput error recovery & circuit breakers',
    ],
    outcome: 'Replaces brittle point-to-point scripts with reusable enterprise APIs.',
  },
  {
    id: 'field-service',
    index: '06',
    title: 'Salesforce Field Service',
    shortDesc:
      'Intelligent technician scheduling, mobile offline execution, parts inventory tracking, and proactive asset maintenance.',
    clouds: ['Field Service Lightning', 'Dispatch Console', 'Offline Mobile'],
    deliverables: [
      'Skill, territory & SLA-weighted automated dispatch',
      'Van stock & depot inventory reconciliation',
      'Asset lifecycle & preventive work order automation',
    ],
    outcome: 'Raises first-time fix rates and reduces technician travel overhead.',
  },
  {
    id: 'managed-services',
    index: '07',
    title: 'Managed Services & DevOps',
    shortDesc:
      'Continuous release engineering, org health governance, backlog delivery, and 24/5 cross-timezone administration from USA, Belgium, and India.',
    clouds: ['Managed Admin', 'CI/CD DevOps', 'QA Automation'],
    deliverables: [
      'Dedicated multi-cloud architect & admin pods',
      'Automated regression suites & release pipelines',
      'Quarterly tech-debt audits and Salesforce release readiness',
    ],
    outcome: 'Predictable velocity without internal hiring bottlenecks.',
    spanWide: true,
  },
];

export const EXTENDED_CAPABILITIES = [
  'ServiceNow',
  'Microsoft Azure',
  'DevOps & CI/CD',
  'Snowflake',
  'Test Automation',
  'Web & Mobile Engineering',
];

export const AGENTFORCE_SCENARIOS: AgentforceScenario[] = [
  {
    id: 'cpq-renewal',
    label: '01. CPQ Renewal & Co-Terming',
    userPrompt:
      'Account Executive asks: "Prepare a 24-month co-termed renewal for Acme Telecom adding 150 enterprise seats with standard EMEA discount tiers."',
    dataSources: ['Salesforce CPQ Contracts', 'Data 360 Usage Telemetry', 'SAP Pricing Master'],
    agentActions: [
      'Validates active entitlement end dates and usage thresholds',
      'Applies governed EMEA tier discount matrix without manual overrides',
      'Generates draft Quote Q-48291 and flags CFO approval only if margin < 22%',
    ],
    systemResponse:
      'Draft Quote Q-48291 created with 24-month co-termination ($318,400 ACV). Margin check passed at 26.4%. Ready for DocuSign dispatch.',
    handoffRule: 'Automatic Deal Desk escalation triggered only for non-standard SLA riders.',
  },
  {
    id: 'service-triage',
    label: '02. Grounded Case Resolution',
    userPrompt:
      'Enterprise customer asks: "Why did our API webhook batch fail at 04:15 UTC and can you re-enable endpoint #4?"',
    dataSources: ['Service Cloud Case History', 'Data 360 Event Stream', 'MuleSoft Runtime Logs'],
    agentActions: [
      'Queries real-time Data 360 telemetry scoped strictly to customer tenant ID',
      'Identifies expired OAuth certificate rotation at 04:12 UTC',
      'Drafts verified rotation instructions and opens pre-populated Service Case',
    ],
    systemResponse:
      'Root cause identified: TLS/OAuth credential expired at 04:12 UTC. Guided rotation checklist sent; temporary retry window queued.',
    handoffRule: 'Warm handoff to Tier-2 Integration Engineer with full diagnostic trace attached.',
  },
  {
    id: 'field-dispatch',
    label: '03. Proactive Field Dispatch',
    userPrompt:
      'IoT Sensor Alert: "Cold-chain HVAC unit #882 at Brussels hub reporting compressor variance above threshold."',
    dataSources: ['Field Service Asset Graph', 'Snowflake Sensor History', 'Van Inventory API'],
    agentActions: [
      'Correlates asset warranty status and spare compressor availability',
      'Identifies certified technician within 18 km carrying required valve kit',
      'Books priority Work Order and notifies site operations lead',
    ],
    systemResponse:
      'Work Order WO-9914 scheduled for 13:30 CET. Certified technician assigned with verified van stock.',
    handoffRule: 'Escalates to Regional Dispatch Manager if SLA window drops under 90 minutes.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'telco',
    name: 'Telco',
    headline: 'High-volume subscriber lifecycle, B2B fiber quoting, and convergent billing.',
    summary:
      'We architect Salesforce Communications Cloud, CPQ, and MuleSoft stacks for carriers managing millions of SIMs, enterprise WAN contracts, and multi-site SLAs.',
    cloudsUsed: ['Communications Cloud', 'Revenue Cloud CPQ', 'MuleSoft', 'Service Cloud'],
    challengesSolved: [
      'Multi-site enterprise quote decomposition into downstream provisioning orders',
      'Automated SLA breach tracking and proactive outage case deflection',
      'Unified subscriber visibility across prepaid, postpaid, and B2B accounts',
    ],
    blueprintOutcome: 'Faster quote-to-activation across complex multi-region carrier offers.',
  },
  {
    id: 'retail',
    name: 'Retail',
    headline: 'Omnichannel commerce, real-time inventory visibility, and unified loyalty.',
    summary:
      'Connect D2C and B2B Commerce Cloud storefronts with Data 360 profiles and Marketing Cloud personalization so store associates and agents share one live customer view.',
    cloudsUsed: ['Commerce Cloud', 'Data 360', 'Marketing Cloud', 'Order Management'],
    challengesSolved: [
      'Real-time BOPIS (buy online, pick up in store) and returns orchestration',
      'Cross-channel identity resolution linking POS, web, and mobile app activity',
      'AI-assisted order status, exchange, and loyalty tier service automation',
    ],
    blueprintOutcome: 'Consistent fulfillment accuracy and higher repeat purchase velocity.',
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    headline: 'Compliant client onboarding, householding, and wealth relationship management.',
    summary:
      'Implement Financial Services Cloud with strict role-based security, audit trails, and core banking integration for retail banks, insurers, and wealth advisors.',
    cloudsUsed: ['Financial Services Cloud', 'Data 360', 'MuleSoft', 'Agentforce'],
    challengesSolved: [
      'Automated KYC/AML onboarding checklists and document verification routing',
      'Household and commercial entity relationship mapping across business lines',
      'Policy and portfolio servicing with Einstein Trust Layer compliance',
    ],
    blueprintOutcome: 'Shorter onboarding cycles with full regulatory audit readiness.',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    headline: 'Brokerage pipeline governance, unit inventory, and tenant lifecycle automation.',
    summary:
      'Power commercial and residential developers with structured lead-to-lease workflows, escrow milestone tracking, and our Rise & Nest accelerator.',
    cloudsUsed: ['Sales Cloud', 'Experience Cloud', 'Rise & Nest', 'Marketing Cloud'],
    challengesSolved: [
      'Real-time unit availability, reservation holds, and payment schedule tracking',
      'Broker portal self-service for deal registration and commission visibility',
      'Automated handover inspections and post-possession service ticketing',
    ],
    blueprintOutcome: 'Transparent inventory velocity from inquiry through property handover.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'HIPAA-aligned patient engagement, provider credentialing, and care coordination.',
    summary:
      'Build Health Cloud environments that unify EHR clinical events, prior authorizations, and medical device field servicing under strict data governance.',
    cloudsUsed: ['Health Cloud', 'Field Service', 'MuleSoft', 'Data 360'],
    challengesSolved: [
      'HL7/FHIR integration between EHR platforms and Salesforce care plans',
      'Streamlined patient intake, referral management, and benefit verification',
      'Medical equipment preventive maintenance and compliance dispatch',
    ],
    blueprintOutcome: 'Reduced administrative intake friction for clinical and support teams.',
  },
  {
    id: 'saas-tech',
    name: 'SaaS & Technology',
    headline: 'Usage-based CPQ, automated renewals, and low-touch customer success.',
    summary:
      'Scale recurring revenue engines with Salesforce CPQ, Snowflake usage telemetry in Data 360, and automated expansion triggers for B2B software leaders.',
    cloudsUsed: ['Revenue Cloud CPQ', 'Data 360', 'Snowflake', 'Agentforce'],
    challengesSolved: [
      'Hybrid seat + consumption billing, ramp deals, and mid-term co-terming',
      'Product telemetry signals surfacing churn risk and upsell readiness in CRM',
      'Automated Tier-1 technical documentation support grounded in release notes',
    ],
    blueprintOutcome: 'Clean ARR reporting and faster enterprise expansion cycles.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'rise-nest',
    name: 'Rise & Nest',
    category: 'Real Estate Accelerator',
    description:
      'End-to-end Salesforce property management and brokerage suite covering unit inventory, milestone billing, broker portals, and tenant handovers.',
    highlights: ['Unit Reservation Engine', 'Payment Schedule Automation', 'Broker Experience Portal'],
    image: '/src/assets/images/product_rise_nest_1796887210291.jpg',
    imageAlt: 'Architectural dark concrete and glass residence symbolizing Rise & Nest property platform',
  },
  {
    id: 'munchly',
    name: 'Munchly',
    category: 'Hospitality & Multi-Unit Commerce',
    description:
      'Cloud-connected ordering, franchise operations, and loyalty engagement framework designed for multi-location food, beverage, and retail groups.',
    highlights: ['Omnichannel Order Routing', 'Franchise Operations CRM', 'Loyalty Tier Automation'],
    image: '/src/assets/images/product_munchly_1796887211762.jpg',
    imageAlt: 'Precision matte black anodized modular units representing Munchly commerce architecture',
  },
  {
    id: 'coffers',
    name: 'Coffers',
    category: 'Financial Operations Suite',
    description:
      'Structured financial ledger synchronization, treasury visibility, and quote-to-invoice reconciliation built natively on Salesforce and ERP connectors.',
    highlights: ['Multi-Currency Ledger Sync', 'Invoice Exception Workflows', 'Audit-Ready Approvals'],
    image: '/src/assets/images/product_coffers_1796887209773.jpg',
    imageAlt: 'Interlocking milled titanium and cobalt ledger plates representing Coffers financial suite',
  },
  {
    id: 'pletratech-ai-agents',
    name: 'PletraTech AI Agents',
    category: 'Agentforce Blueprints',
    description:
      'Pre-engineered Agentforce topic libraries, Data 360 connectors, and enterprise guardrail packs that cut AI deployment timelines in half.',
    highlights: ['Pre-Built CPQ & Case Topics', 'Zero-Copy RAG Connectors', 'Deterministic Escalation'],
    image: '/src/assets/images/product_ai_agents_1796887210060.jpg',
    imageAlt: 'Optical glass cubes connected by cyan light filaments representing PletraTech AI Agents',
  },
];

export const PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Global Presence',
    description:
      'Delivery hubs in the USA, Belgium, and India operate in coordinated shifts so discovery workshops, architecture reviews, and release windows stay aligned to your timezone.',
    metric: 'USA · Belgium · India',
  },
  {
    index: '02',
    title: 'Proven Expertise',
    description:
      'More than 100 certified Salesforce architects, CPQ specialists, and integration engineers bring battle-tested patterns across 150+ complex enterprise deployments.',
    metric: '100+ Certified Experts',
  },
  {
    index: '03',
    title: 'Industry Knowledge',
    description:
      'We design around regulatory, billing, and data realities in Telco, Financial Services, Healthcare, Retail, Real Estate, and SaaS—never generic templates.',
    metric: '6 Core Verticals',
  },
  {
    index: '04',
    title: 'Committed to Your Success',
    description:
      'Our 99% customer satisfaction score comes from transparent sprint governance, clean documentation, and responsive post-go-live managed services.',
    metric: '99% CSAT Retention',
  },
];

// REPRESENTATIVE PLACEHOLDERS: Verify exact client names, metrics, and approvals before production launch.
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-saas-cpq',
    industry: 'SaaS & Technology',
    title: 'Multi-entity Revenue Cloud & CPQ transformation for a global infrastructure provider',
    summary:
      'Replaced fragmented spreadsheets and legacy quoting scripts with unified Salesforce CPQ, automated ramp pricing, and real-time NetSuite billing sync.',
    metric: '64% faster quote turnaround',
    timeframe: '14-week phased rollout',
    stack: ['Revenue Cloud CPQ', 'MuleSoft', 'NetSuite ERP'],
  },
  {
    id: 'cs-telco-service',
    industry: 'Telecommunications',
    title: 'Service Cloud, Data 360 & Agentforce triage for enterprise carrier operations',
    summary:
      'Consolidated five regional service desks into one Customer 360 console with Data 360 telemetry and grounded AI triage for recurring SLA inquiries.',
    metric: '38% lower Tier-1 ticket load',
    timeframe: '12-week delivery',
    stack: ['Service Cloud', 'Data 360', 'Agentforce'],
  },
  {
    id: 'cs-health-field',
    industry: 'Healthcare & MedTech',
    title: 'Field Service and Health Cloud asset orchestration across regional clinics',
    summary:
      'Automated preventive maintenance scheduling, mobile offline work orders, and EHR incident visibility with strict HIPAA-aligned permission sets.',
    metric: '94% first-time fix compliance',
    timeframe: '10-week implementation',
    stack: ['Health Cloud', 'Field Service', 'MuleSoft'],
  },
];

// REPRESENTATIVE PLACEHOLDERS: Replace with signed-off client quotes prior to launch.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Before PletraTech stepped in, our global deal desk spent four days reconciling multi-year amendments manually. Their CPQ architects rebuilt our product rules cleanly and synced everything into billing without disrupting quarter-end close.',
    name: 'Elena Vance',
    role: 'VP of Revenue Operations',
    company: 'Enterprise Cloud Systems Partner (Placeholder)',
    outcome: 'Quote approvals dropped from 4 days to under 4 hours',
  },
  {
    id: 'test-2',
    quote:
      'Having senior Salesforce leads in Brussels and engineering pods in Pune meant every morning we reviewed working sandbox builds rather than slide decks. Their MuleSoft and Data 360 architecture held up under peak carrier load.',
    name: 'Hendrik Peeters',
    role: 'Director of Digital Platforms',
    company: 'European Telecom Group (Placeholder)',
    outcome: 'Unified 5 legacy service orgs onto Customer 360',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services does PletraTech provide?',
    answer:
      'PletraTech provides end-to-end Salesforce consulting, implementation, custom Apex/LWC development, Revenue Cloud (CPQ), Agentforce AI, Data 360, MuleSoft integration, Field Service, and ongoing managed services. Beyond Salesforce, our engineering teams also deliver ServiceNow, Microsoft Azure, DevOps, Snowflake, test automation, and web/mobile applications.',
  },
  {
    id: 'faq-partner',
    question: 'How should an enterprise choose a Salesforce implementation partner?',
    answer:
      'Look for verified multi-cloud certifications, domain depth in your industry’s regulatory and billing models, direct access to senior solution architects during delivery, and clean handoff governance. Avoid partners that over-customize with brittle code where declarative Salesforce flows or standard clouds belong.',
  },
  {
    id: 'faq-cost',
    question: 'How much does a Salesforce implementation cost?',
    answer:
      'Implementation investment depends on the number of clouds, legacy data migration complexity, ERP/billing integrations, and custom Agentforce or CPQ rules. After an initial discovery workshop, we provide transparent fixed-milestone or dedicated pod pricing tailored to your phased roadmap.',
  },
  {
    id: 'faq-timeline',
    question: 'What is the typical implementation timeline?',
    answer:
      'Focused single-cloud Sales or Service Cloud launches generally go live in 6 to 10 weeks. Multi-cloud enterprise programs involving Revenue Cloud CPQ, Data 360, or MuleSoft integrations are structured in 8 to 20 week release increments so your teams capture value early.',
  },
  {
    id: 'faq-clouds',
    question: 'Which Salesforce clouds do you support?',
    answer:
      'We implement and support Sales Cloud, Service Cloud, Revenue Cloud & CPQ, Data 360 (Data Cloud), Agentforce, Marketing Cloud, Commerce Cloud, Salesforce Industries (Communications, Financial Services, Health), Experience Cloud, Field Service, and MuleSoft.',
  },
  {
    id: 'faq-agentforce',
    question: 'How does PletraTech approach Agentforce and AI readiness?',
    answer:
      'We start with data readiness and security boundaries—structuring permissions, clean knowledge articles, and Data 360 zero-copy connections. From there, we configure grounded Agentforce topics, deterministic Apex actions, and clear human escalation paths so every AI response is auditable.',
  },
  {
    id: 'faq-managed',
    question: 'What is included in your Managed Services?',
    answer:
      'Our Managed Services include dedicated Salesforce administrators, architects, and QA engineers across USA, Belgium, and India timezones. Coverage spans backlog enhancements, CI/CD release management, automated regression testing, org health monitoring, and seasonal Salesforce release readiness.',
  },
  {
    id: 'faq-start',
    question: 'How do we get started with PletraTech?',
    answer:
      'Book a free discovery call using the form below or email info@pletratech.com. Within 48 hours, a senior Salesforce architect will review your current org landscape, business targets, and timeline to outline a practical phased plan.',
  },
];

export interface GlobalOffice {
  region: string;
  city: string;
  address: string;
  phone: string;
  href: string;
  timezone: string;
  focus: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: 'Advisory & Training' | 'Growth & Business Development' | 'Salesforce Delivery';
  location: 'Pune, India' | 'Brussels, Belgium' | 'Pune / Hybrid';
  experience: string;
  type: string;
  summary: string;
  skills: string[];
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'sf-trainer-pune',
    title: 'Salesforce Trainer',
    department: 'Advisory & Training',
    location: 'Pune, India',
    experience: '3+ Years',
    type: 'Full-Time',
    summary:
      'Deliver structured Salesforce Admin and Platform Developer training spanning Apex, Lightning Web Components (LWC), Triggers, and live project mentoring with strong communication clarity.',
    skills: ['Salesforce Admin', 'Apex & Triggers', 'LWC Development', 'Technical Coaching'],
  },
  {
    id: 'bd-intern-belgium',
    title: 'Business Development Intern',
    department: 'Growth & Business Development',
    location: 'Brussels, Belgium',
    experience: 'Bachelor / Final-Year Student',
    type: 'Internship',
    summary:
      'Support European business development and outreach from our Brussels hub—working across multilingual client communications, MS Office proposals, translation tools, and digital marketing.',
    skills: ['Dutch, French & English', 'MS Office', 'Translation Tools', 'Digital Marketing'],
  },
  {
    id: 'sf-staff-aug-pm',
    title: 'Salesforce Staff Augmentation & Implementation Lead',
    department: 'Salesforce Delivery',
    location: 'Pune / Hybrid',
    experience: '5–8 Years',
    type: 'Full-Time',
    summary:
      'Bridge IT staffing, enterprise delivery coordination, and Salesforce multi-cloud implementations (Sales, Service, CPQ, and LWC) for global client engagements.',
    skills: ['Salesforce Implementations', 'IT Staffing & Delivery', 'Project Coordination', 'Sales / Service / CPQ'],
  },
];

export const CONTACT_OFFICES: GlobalOffice[] = [
  {
    region: 'USA',
    city: 'New York',
    address: '276 5th Avenue, New York, NY 10001',
    phone: '+1 646-777-4977',
    href: 'tel:+16467774977',
    timezone: 'EST / EDT',
    focus: 'Enterprise Advisory, Account Leadership & Solution Architecture',
  },
  {
    region: 'Belgium',
    city: 'Brussels',
    address: 'Levels 5 & 6, EU Quarter, 2-4 Schuman Roundabout, 1040 Brussels',
    phone: '+32 24033629',
    href: 'tel:+3224033629',
    timezone: 'CET / CEST',
    focus: 'European Telco, Financial Services & Multi-Cloud Governance',
  },
  {
    region: 'India',
    city: 'Pune',
    address: 'Office # 102, Pentagon 1, Magarpatta City, Hadapsar, Pune - 411013',
    phone: '+91 9156025822',
    href: 'tel:+919156025822',
    timezone: 'IST',
    focus: 'Core Engineering, Agentforce R&D, QA Automation & Managed Services',
  },
];

export const LEADERSHIP = [
  {
    name: 'Nirupama Shrivastava',
    role: 'Founder & Director',
    bio: 'Leads global enterprise delivery strategy, multi-cloud partner alliances, and customer success across North America, Europe, and APAC.',
  },
  {
    name: 'Rakhi Ranjan',
    role: 'Founder & Director',
    bio: 'Spearheads operational excellence, talent enablement, and global engineering hubs spanning Pune, Brussels, and New York.',
  },
];

export const ABOUT_MILESTONES = [
  {
    year: '2018',
    title: 'Founded as a Specialized Salesforce Partner',
    detail: 'Established PletraTech to solve complex CRM, CPQ, and cross-system architecture challenges without agency bloat.',
  },
  {
    year: '2020',
    title: 'Cross-Timezone Delivery Expansion',
    detail: 'Scaled coordinated consulting and engineering hubs connecting New York, Brussels, and Magarpatta City in Pune.',
  },
  {
    year: '2023',
    title: 'Data 360 & Vertical Accelerators',
    detail: 'Launched industry accelerators including Rise & Nest, Munchly, and Coffers alongside MuleSoft and Snowflake practices.',
  },
  {
    year: '2026',
    title: '150+ Projects & Agentforce Era',
    detail: 'Over 100 certified Salesforce specialists delivering grounded Agentforce AI, Revenue Cloud, and enterprise managed services at 99% CSAT.',
  },
];

export const CAREER_PERKS = [
  {
    index: '01',
    title: 'Sponsored Salesforce Certifications',
    detail: 'Full exam vouchers, Architect & Agentforce Specialist study tracks, and structured mentor reviews.',
  },
  {
    index: '02',
    title: 'Multi-Cloud Enterprise Exposure',
    detail: 'Build real production architectures across Revenue Cloud CPQ, Data 360, MuleSoft, and Agentforce AI.',
  },
  {
    index: '03',
    title: 'Global Hub Collaboration',
    detail: 'Work directly alongside solution architects and client stakeholders across New York, Brussels, and Pune.',
  },
  {
    index: '04',
    title: 'Merit-Driven Ownership',
    detail: 'Direct feedback loops with founders and practice leads—zero rigid bureaucracy or invisible hierarchies.',
  },
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/pletratech', handle: 'PletraTech' },
  { name: 'X', href: 'https://x.com/Pletratech1', handle: '@Pletratech1' },
  { name: 'Instagram', href: 'https://www.instagram.com/pletratech', handle: '@pletratech' },
  { name: 'Facebook', href: 'https://www.facebook.com/pletratech', handle: 'PletraTech' },
  { name: 'YouTube', href: 'https://www.youtube.com/@pletratech', handle: '@pletratech' },
];

