export const COMPANY = {
  name: 'Star IT Consultancy Services',
  shortName: 'Star IT Consultancy',
  tagline: 'A New Experience',
  established: 'February 2019',
  headOffice: {
    building: 'Bhagyashree Building',
    street: 'Office No. 102, 2nd Floor, Near Kalamkar TVS Showroom',
    area: 'Baner Road, Baner, Pune – 411045, Maharashtra, India',
  },
  branches: ['Pune', 'Mumbai', 'Delhi NCR', 'Chennai', 'Kerala'],
  phones: ['+91 96571 56561', '+91 96233 47833'],
  emails: ['hr@staritcs.in', 'support@staritcs.in'],
  website: 'www.staritcs.in',
  gstin: '27IQIPS2941N1ZZ',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_enterprise_consulting_1798613969798.jpg',
  erpNext: '/src/assets/images/erp_operations_dashboard_1798613968794.jpg',
  sapCloud: '/src/assets/images/sap_cloud_architecture_1798613969621.jpg',
  training: '/src/assets/images/corporate_training_session_1798613969647.jpg',
  staffing: '/src/assets/images/executive_staffing_team_1798613968792.jpg',
  advisory: '/src/assets/images/advisory_strategy_workshop_1798613971411.jpg',
} as const;

export const KEY_METRICS = [
  {
    value: '15+',
    unit: 'Years Experience',
    detail: 'Senior SAP & ERP consultants driving business transformation',
  },
  {
    value: '100+',
    unit: 'Happy Clients',
    detail: 'Successful SAP S/4 HANA, Oracle, B1 & ERPNext projects',
  },
  {
    value: '1,000+',
    unit: 'Professionals Placed',
    detail: 'Trained and placed across global ERP teams in 8 years',
  },
  {
    value: '5',
    unit: 'Regional Offices',
    detail: 'Pune HQ with branches in Mumbai, Delhi NCR, Chennai & Kerala',
  },
] as const;

export const CORE_SERVICES = [
  'End-to-End ERP Implementation',
  'ERP Customization and Integration',
  'ERP Re-Implementation',
  'ERP Support Services (L1 / L2 / L3)',
  'ERP Migration and Upgradation',
  'Multi-Location Rollout Services',
  'Annual Maintenance and Managed Services',
  'Business Requirement Document (BRD) Preparation',
  'SAP S/4 HANA & Oracle Training',
  'Staffing and Outsourced Payroll Services',
] as const;

export const MISSION_VISION = {
  mission:
    'To transform business challenges into smarter, simpler, and more scalable solutions by combining ERP expertise, industry knowledge, and technology innovation. We are committed to delivering measurable business value, operational excellence, and lasting success for every customer we serve.',
  vision:
    'To be a trusted global technology and ERP partner, enabling organizations to embrace digital transformation, unlock their potential, and achieve sustainable growth through innovative solutions, expert consulting, and long-term partnerships.',
} as const;

export const ERPNEXT_DATA = {
  headline: '100% open-source ERP with zero licensing fees.',
  summary:
    'ERPNext brings every department onto one integrated platform—cloud or on-premise—eliminating vendor lock-in while cutting implementation costs by up to 75% compared to proprietary suites.',
  modules: [
    'Accounting & Finance',
    'CRM',
    'Sales Management',
    'Buying & Purchase',
    'Inventory & Warehouse',
    'Manufacturing',
    'Projects',
    'Production Planning',
    'Assets Management',
    'Quality Management',
    'Point of Sales (POS)',
    'HR & Payroll (HRMS)',
    'Website & E-Commerce',
  ],
  advantages: [
    {
      title: 'No Licensing Fees, No Lock-Ins',
      description: 'Unlimited users with full source-code access and up to 75% lower total implementation cost than SAP, Oracle, or Microsoft.',
    },
    {
      title: 'Tailored Without Heavy Rewrites',
      description: 'Adapt workflows, fields, print formats, and approvals directly to your operations without brittle custom coding.',
    },
    {
      title: 'Seamless Open API Integrations',
      description: 'Connect banking gateways, e-commerce stores, messaging tools, and third-party logistics applications effortlessly.',
    },
    {
      title: 'Scalable & Fast to Adopt',
      description: 'Intuitive interface familiar to teams coming from Excel, scaling smoothly from growing startups to multi-plant enterprises.',
    },
    {
      title: 'Global Community & Continuous Updates',
      description: 'Benefit from frequent security hardening, statutory enhancements, and features shipped by a worldwide developer ecosystem.',
    },
    {
      title: 'Transparent, Secure & Auditable',
      description: 'Own your infrastructure and operational records with complete audit trails across cloud or on-premise deployments.',
    },
  ],
} as const;

export const SAP_B1_DATA = {
  headline: 'Integrated ERP built for small and mid-sized enterprises.',
  summary:
    'A unified two-tier client-server platform with a single database that eliminates duplication, speeds up decision-making, and provides real-time operational visibility across finance, sales, inventory, and production.',
  modules: [
    'Administration',
    'Financials & Chart of Accounts',
    'Opportunities & CRM',
    'Sales – Accounts Receivable (A/R)',
    'Purchasing – Accounts Payable (A/P)',
    'Business Partners Master Data',
    'Banking & Payments',
    'Inventory & Warehouse Tracking',
    'Resources (Machines & People)',
    'Production & Bill of Materials',
    'Project Management',
    'Material Requirements Planning (MRP)',
    'Service Contracts & Calls',
    'Human Resources',
  ],
  editions: [
    {
      title: 'SAP Business One 10.0',
      description: 'Modern browser-based access allowing decision makers to review live reports and approve workflows from any location.',
    },
    {
      title: 'SAP Business One HANA',
      description: 'In-memory database architecture delivering rapid transaction processing, embedded analytics, and responsive reporting.',
    },
    {
      title: 'SAP Business One Cloud',
      description: 'Hosted enterprise deployment removing hardware overhead while keeping business data accessible securely from anywhere.',
    },
    {
      title: 'Mobility Solutions',
      description: 'Companion mobile applications across Android, iOS, and Windows for field sales teams, approvals, and live stock checks.',
    },
    {
      title: 'Stage-Wise Implementation',
      description: 'Structured requirement analysis and phased rollout aligned tightly with your operational calendar and budget.',
    },
    {
      title: '24/7 Support & Custom Add-Ons',
      description: 'Industry-specific custom extensions paired with responsive round-the-clock application support.',
    },
  ],
} as const;

export const SAP_S4HANA_DATA = {
  headline: 'Modern cloud ERP engineered around your transformation path.',
  summary:
    'Choose between standardized public cloud agility and flexible private cloud continuity—built on SAP Fiori UX, real-time embedded analytics, AI/ML automation, and scalable global localization.',
  comparisonRows: [
    {
      aspect: 'Core Philosophy',
      grow: 'We will follow SAP’s standard process.',
      rise: 'We have complex processes and need flexibility while moving to the cloud.',
    },
    {
      aspect: 'Deployment Edition',
      grow: 'SAP S/4 HANA Cloud Public Edition',
      rise: 'SAP S/4 HANA Cloud Private Edition',
    },
    {
      aspect: 'Standardization vs. Customization',
      grow: 'Strong focus on standard SAP best practices; limited traditional ABAP modifications.',
      rise: 'Greater customization, extensibility, and control over the ERP environment.',
    },
    {
      aspect: 'Implementation Speed',
      grow: 'Faster, ready-to-run cloud deployment with minimal customization.',
      rise: 'Structured transition preserving continuity for existing SAP ECC environments.',
    },
    {
      aspect: 'Cloud Management',
      grow: 'SAP manages infrastructure and automatic regular updates.',
      rise: 'SAP manages cloud infrastructure while customer retains upgrade governance.',
    },
  ],
  correctionNote:
    'Important distinction: Do not view GROW simply as "small company" and RISE as "large company." The real choice comes down to deployment model, process standardization, customization flexibility, and transformation continuity.',
  strengths: [
    'Simplified data model and harmonized SAP Fiori user experience',
    'Out-of-the-box integration across multiple subsidiaries with lower rollout risk',
    'Real-time data visibility, embedded analytics, and AI/ML forecasting',
    'Deep localization covering legal, statutory compliance, and global operations',
  ],
} as const;

export const BRD_DATA = {
  steps: [
    { number: '01', label: 'Understand', detail: 'Map current departmental workflows and objectives' },
    { number: '02', label: 'Assess', detail: 'Evaluate bottlenecks, manual workarounds, and risks' },
    { number: '03', label: 'Analyze', detail: 'Identify functional gaps and reporting requirements' },
    { number: '04', label: 'Document', detail: 'Draft a structured, vendor-neutral BRD specification' },
    { number: '05', label: 'Compare', detail: 'Score candidate platforms against actual needs' },
    { number: '06', label: 'Recommend', detail: 'Present scope, architecture, and realistic cost guidance' },
  ],
  platformsEvaluated: [
    'SAP S/4 HANA',
    'SAP Business One',
    'ERPNext',
    'TCS iON',
    'Oracle',
    'Infor',
    'Microsoft Dynamics',
    'Other ERP Solutions',
  ],
  deliverables: [
    'ERP Evaluation & Vendor Comparison',
    'Business Process & Gap Analysis',
    'Functional & Industry-Specific Requirements',
    'Management Reporting & Integration Needs',
    'Implementation Scope & Realistic Cost Considerations',
  ],
  beneficiaries: [
    {
      title: 'Implementing ERP for the First Time',
      description: 'Establish a disciplined operational foundation before committing software capital.',
    },
    {
      title: 'Replacing an Existing ERP',
      description: 'Document current limitations clearly and define non-negotiable criteria for your next system.',
    },
    {
      title: 'Evaluating Multiple ERP Solutions',
      description: 'Compare demos objectively against standardized requirements instead of sales pitches.',
    },
    {
      title: 'Experiencing Process or Reporting Gaps',
      description: 'Diagnose root-cause workflow friction before selecting or upgrading technology.',
    },
    {
      title: 'Planning Growth or Digital Transformation',
      description: 'Align future multi-entity expansion, compliance, and automation targets with the right platform.',
    },
  ],
} as const;

export const TRAINING_DATA = {
  steps: [
    { step: '1', title: 'Live SAP / Oracle Training', detail: 'Instructor-led weekday & weekend batches' },
    { step: '2', title: 'Global Certification Guidance', detail: 'Hands-on labs with 5 months server access' },
    { step: '3', title: '100% Job Placement Assistance', detail: 'Resume preparation, mock interviews & placement drives' },
  ],
  sapModules: [
    'ABAP',
    'BASIS',
    'FI (Finance)',
    'CO (Controlling)',
    'SD (Sales & Distribution)',
    'MM (Materials Mgmt)',
    'PP (Production Planning)',
    'PM (Plant Maintenance)',
    'PS (Project Systems)',
    'EWM (Extended Warehouse)',
    'HRMS',
    'SCM (Supply Chain)',
    'PLM (Product Lifecycle)',
    'SuccessFactors',
    'Fiori',
    'ARIBA',
  ],
  oracleModules: [
    'Oracle Financials (Finance & Accounting)',
    'SCM (Supply Chain Management)',
    'Procurement',
    'Inventory Management',
    'Manufacturing',
    'Order Management',
    'HCM (Human Capital Management)',
    'Oracle Technical & Development',
    'Oracle DBA & Administration',
    'Project Management',
  ],
  journey: [
    'Registration',
    'Live Training',
    'Daily Assignments',
    'Server Practice',
    'Mini Project',
    'Resume Building',
    'Mock Interviews',
    'Placement Assistance',
  ],
  features: [
    '5 months dedicated SAP S/4 HANA & Oracle server access',
    '50+ experienced corporate trainers with real project backgrounds',
    'Live online sessions paired with full recorded archives',
    'Daily practice assignments & dedicated doubt-solving clinics',
    'Free course completion certificate & global certification guidance',
    'Flexible weekday and weekend batches for working professionals',
  ],
} as const;

export const STAFFING_DATA = {
  benefits: [
    {
      title: 'Project-Aligned Flexibility',
      description: 'Scale contractual specialists up or down with project timelines, backed by full contract-duration replacement guarantees.',
    },
    {
      title: 'Faster Efficiency & Lower Overhead',
      description: 'Offload administrative payroll processing, software upkeep, and employee query handling to dedicated payroll experts.',
    },
    {
      title: 'Digital Payroll & Compliance',
      description: 'Unify digital onboarding, contracts, and remote payroll interpretation inside modern HR and compliance ecosystems.',
    },
  ],
  coPlacing: [
    'CXOs & Executive Leadership',
    'Senior & Middle Level Executives',
    'Women Talent Initiatives',
    'Functional ERP Talent',
    'Captive Centre Talent',
    'Research & Engineering Talent',
  ],
  services: [
    'Strategic Consulting',
    'Talent Placement',
    'Executive Search',
    'Headhunting',
    'Contract Staffing',
    'Market Intelligence',
    'L1, L2, L3 Application Support',
    'Recruitment Process Outsourcing (RPO)',
  ],
  segments: [
    'Information Technology (IT)',
    'Banking & Finance',
    'Automobiles & Ancillaries',
    'Engineering & Manufacturing',
    'Electrical & Telecom',
    'Retail',
    'Pharmaceutical',
  ],
} as const;

export const CLIENTS = [
  { name: 'PI Green Innovations Pvt. Ltd.', logo: '/assets/clients/pi-green.png' },
  { name: 'Movetech Conveyors Pvt. Ltd.', logo: '/assets/clients/movetech.png' },
  { name: 'Gartech Engineering Poultry', logo: '/assets/clients/gartech.png' },
  { name: 'Proto D', logo: '/assets/clients/proto-d.png' },
  { name: 'Sakshi Enterprises', logo: '/assets/clients/sakshi.png' },
  { name: 'Evergreen', logo: '/assets/clients/evergreen.png' },
  { name: 'Econovus', logo: '/assets/clients/econovus.png' },
  { name: 'Dyna Biotech', logo: '/assets/clients/dyna-biotech.png' },
  { name: 'RR Group', logo: '/assets/clients/rr-group.png' },
  { name: 'Euroshine Jewellery Works', logo: '/assets/clients/euroshine.png' },
  { name: 'Dai-Ichi Specialty Chemicals', logo: '/assets/clients/dai-ichi.png' },
  { name: 'Electro Fab', logo: '/assets/clients/electro-fab.png' },
  { name: 'Kuber Impex Ltd.', logo: '/assets/clients/kuber-impex.png' },
  { name: 'MotoTech', logo: '/assets/clients/mototech.png' },
  { name: 'Gledhow Sugar Company', logo: '/assets/clients/gledhow.png' },
  { name: 'Brotomoti', logo: '/assets/clients/brotomoti.png' },
  { name: 'TerraVista Solutions P. Ltd.', logo: '/assets/clients/terravista.png' },
  { name: 'Rays of Desires', logo: '/assets/clients/rays-of-desires.png' },
  { name: 'Dipesh Engineering Works', logo: '/assets/clients/dipesh.png' },
  { name: 'eRPMechSoft', logo: '/assets/clients/erpmechsoft.png' },
] as const;

export interface Testimonial {
  name: string;
  city: string;
  quote: string;
  translation?: string;
  language?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Nitu Kadam',
    city: 'Pune',
    quote:
      'Amazing experience completing training with Star IT Consultancy. The online format made advancing my professional life simple, cost-effective, and convenient. Special thanks to Dhirenjeet sir for the constant support.',
  },
  {
    name: 'Rubi Verma',
    city: 'Bangalore',
    quote:
      'Thanks to Star IT Consultancy Services for providing practical online training designed around real-time experience. The team is supportive and the learning initiative stands out.',
  },
  {
    name: 'Mayuri Gaikwad',
    city: 'Kolhapur',
    language: 'Marathi',
    quote:
      'स्टार आयटी कन्सल्टन्सीने हे इतके सोपे केले आहे. माझ्या व्यावसायिक जीवनात बदल करण्यासाठी प्रशिक्षणासाठी मी फक्त स्टार आयटी सल्लागार निवडते.',
    translation:
      'Star IT Consultancy made everything so approachable and easy to work through. For transforming my professional career through ERP training, I trust only Star IT Consultancy.',
  },
  {
    name: 'Raj Pratap',
    city: 'Delhi',
    quote:
      'Star IT Consultancy is genuinely strengthening the online SAP & Oracle training ecosystem in India. Thank you to Dhirenjeet sir for the guidance and motivation throughout the program.',
  },
  {
    name: 'M Keshva Reddy',
    city: 'Telangana',
    language: 'Telugu',
    quote:
      'స్టార్ ఐటి కన్సల్టెన్సీ సేవలు చాలా బాగా పనిచేస్తున్నాయని చెప్పాలనుకుంటున్నాను. నేను మీతో శిక్షణ పొందాలని నిర్ణయించుకున్నాను; ఆన్‌లైన్ ట్యుటోరియల్‌లను నేర్చుకోవడం మరియు నిర్వహించడం చాలా సులభం.',
    translation:
      'Star IT Consultancy’s training services work remarkably well. Choosing to train here made following and managing online tutorials straightforward without technical hurdles.',
  },
  {
    name: 'Jahangir D',
    city: 'Hyderabad',
    quote:
      'Star IT Consultancy Services bridges the gap between structured learning and genuine career mentorship. Dhirenjeet sir brings deep knowledge, motivation, and dedication to every student.',
  },
  {
    name: 'Kunal Gore',
    city: 'Manchar',
    quote:
      'Star IT Consultancy Services and Dhirenjeet sir combine strong technical talent, practical skills, and the right attitude that translates directly into career growth for every learner.',
  },
];

export interface Leader {
  name: string;
  role: string;
  initials: string;
  experienceBadge: string;
  focus: string;
  bio: string[];
  footprint?: string;
}

export const LEADERS: Leader[] = [
  {
    name: 'Dhirenjeet Kr. Saha',
    role: 'Founder & Director',
    initials: 'DS',
    experienceBadge: '20+ Years Experience',
    focus: 'SAP, ERP Transformation & International Growth',
    bio: [
      'Leads strategic direction, client relationships, and international business development across SAP S/4 HANA, SAP Business One, ERPNext, and enterprise technology platforms.',
      'Brings extensive hands-on exposure to full-cycle implementation, re-implementation, migration, support, and measurable business transformation initiatives.',
    ],
  },
  {
    name: 'Swati Saha',
    role: 'Founder & Director',
    initials: 'SS',
    experienceBadge: 'Operations & Strategy',
    focus: 'Disciplined Execution & Organizational Development',
    bio: [
      'Plays a pivotal role in strategic and operational governance, championing data-driven decision-making and a high-accountability organizational culture.',
      'Strengthens delivery operations, team development, and sustainable practices that ensure consistent long-term value for customers and partners.',
    ],
  },
  {
    name: 'Ramesh Chinchanikar',
    role: 'Director',
    initials: 'RC',
    experienceBadge: '30+ Years Experience',
    focus: 'Global SAP Delivery (SD, MM & Program Mgmt)',
    bio: [
      'Senior SAP leader specializing in SAP R/3, Sales & Distribution (SD), and Materials Management (MM) across Program Management, Project Leadership, and Global Team Lead roles.',
      'Delivered complex engagements across Electronics, Engineering, Chemicals, Pharmaceuticals, Food, and FMCG sectors.',
    ],
    footprint: 'USA · Canada · UK · Belgium · Netherlands · Poland · China · Australia · India',
  },
];

export const INQUIRY_TOPICS = [
  'ERPNext Implementation',
  'SAP Business One',
  'SAP S/4 HANA Cloud (GROW / RISE)',
  'BRD Preparation & ERP Advisory',
  'SAP S/4 HANA / Oracle Training',
  'Staffing & Outsourced Payroll',
  'General Consultation',
] as const;
