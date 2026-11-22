export interface OurProjectItem {
  id: string;
  title: string;
  client: string;
  domain: string;
  websiteUrl: string;
  category: 'ecommerce' | 'real-estate' | 'marketing' | 'erp';
  categoryLabel: string;
  screenshot: string;
  badge: string;
  metrics: string;
  summary: string;
  deliverables: string[];
  techStack: string[];
  gradient: string;
  accentColor: string;
}

export const OUR_PROJECTS_DATA: OurProjectItem[] = [
  {
    id: 'yogcart',
    title: 'YogKart Natural Wellness & E-Commerce Storefront',
    client: 'YogKart Healthcare Private Limited',
    domain: 'yogcart.com',
    websiteUrl: 'https://yogcart.com',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Platform',
    screenshot: '/assets/images/projects/yogkart-storefront.jpg',
    badge: 'Live & Active',
    metrics: 'Multi-Warehouse Inventory & Real-Time Sync',
    summary: 'Full-featured consumer e-commerce storefront showcasing natural personal care and neem wood wellness products with real-time cart sync, automated GST invoices, Cash on Delivery, and instant online checkout.',
    deliverables: [
      'High-Speed Organic E-Commerce Storefront',
      'Synchronous Cart & Multi-Warehouse Stock Engine',
      'Integrated Razorpay, UPI & Cash on Delivery (COD)',
      'Automated GST Invoicing & WhatsApp Delivery Alerts',
      'Mobile-First Responsive UX with Fast Checkout'
    ],
    techStack: ['Angular 18', 'Node.js', 'PostgreSQL', 'Razorpay API', 'WhatsApp Cloud API', 'Redis'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #2E3830 100%)',
    accentColor: '#B4654A'
  },
  {
    id: 'mmr-constructions',
    title: 'MMR Constructions & Developers Real Estate Portal',
    client: 'M.M.R. Construction & Developers Pvt. Ltd.',
    domain: 'mmrconstructions.in',
    websiteUrl: 'https://mmrconstructions.in',
    category: 'real-estate',
    categoryLabel: 'Real Estate & Infrastructure',
    screenshot: '/assets/images/projects/mmr-constructions-site.png',
    badge: 'Live & Active',
    metrics: 'Township Plot Showcase & Lead Generation',
    summary: 'Enterprise real estate & infrastructure portal showcasing premier residential townships (such as Unnao Site), commercial plotting layouts, clear title bank-financed plots, and instant inquiry routing.',
    deliverables: [
      'Interactive Plotting Master Layout Visualizer',
      'Project Showcase with Real Estate Site Walkthroughs',
      'Automated Lead Routing via WhatsApp & Direct Line',
      'Government Registered & Bank-Financed Clear Title Data',
      'Local Real Estate High-Conversion SEO Architecture'
    ],
    techStack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Leaflet Maps', 'Lead Generation Engine'],
    gradient: 'linear-gradient(135deg, #111827 0%, #1F2922 100%)',
    accentColor: '#96A896'
  },
  {
    id: 'akash-racks',
    title: 'Smart Rack Solutions — Retail & Warehouse Display Racks',
    client: 'YogTeck Smart Rack Solutions (Yogkart Healthcare Pvt. Ltd.)',
    domain: 'racks.yogteck.com',
    websiteUrl: 'https://racks.yogteck.com/',
    category: 'real-estate',
    categoryLabel: 'Commercial & Mall Racks Installation',
    screenshot: '/assets/images/projects/akash-racks.jpg',
    badge: 'Live & Active',
    metrics: 'Store & Mall Racking Quotation Portal',
    summary: 'Premier rack manufacturer & supplier web portal in Kanpur Nagar engineered for wall racks, supermarket display racks, garment & grocery store fixtures, and heavy-duty commercial storage racking.',
    deliverables: [
      'Supermarket & Modern Retail Display Shelving Catalog',
      'Commercial Heavy-Duty Storage Rack Spec Sheets',
      'Interactive Custom Dimensions & RFQ Quote Form',
      'Instant WhatsApp Inquiry & Product Catalog Download',
      'SEO Engineered for Retail Display & Warehouse Racks'
    ],
    techStack: ['Angular', 'Responsive Modern UI', 'Instant RFQ System', 'WhatsApp Integration', 'Dynamic Catalog'],
    gradient: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
    accentColor: '#047857'
  },
  {
    id: 'loomlead-saas',
    title: 'LoomLead Real Estate CRM & Lead Generation SaaS',
    client: 'LoomLead SaaS (Apex Realty Group)',
    domain: 'loomlead.com',
    websiteUrl: 'https://yogteck.com/products/saas-platform',
    category: 'erp',
    categoryLabel: 'Real Estate CRM & SaaS Platform',
    screenshot: '/assets/images/projects/loomlead-saas.jpg',
    badge: 'Enterprise SaaS',
    metrics: '₹3.85 Cr Pipeline Revenue & AI Follow-Up Queue',
    summary: 'Executive sales CRM and commercial revenue analytics dashboard engineered for high-volume lead pipelines, Google Maps lead extraction, automated telephonic/WhatsApp follow-ups, and AI Copilot sales scripts.',
    deliverables: [
      'Executive Sales & Monthly Revenue Trend Analytics',
      'Automated Google Maps Business Lead Extraction',
      'Smart Prioritized Follow-Up Queue with AI Copilot',
      'Commercial Plan Billing & Super Admin RBAC Management',
      'Live Call Logging & Multi-Channel Acquisition Analytics'
    ],
    techStack: ['Angular 18', 'Node.js', 'PostgreSQL', 'Google Maps API', 'AI Copilot', 'Stripe Billing'],
    gradient: 'linear-gradient(135deg, #0A192F 0%, #172A45 100%)',
    accentColor: '#2563EB'
  },
  {
    id: 'yogteck-corporate',
    title: 'YogTeck Kanpur IT & Digital Software Excellence Portal',
    client: 'YogTeck Business Solution',
    domain: 'yogteck.com',
    websiteUrl: 'https://yogteck.com',
    category: 'erp',
    categoryLabel: 'IT & Enterprise Web Platform',
    screenshot: '/assets/images/projects/yogteck-corporate.png',
    badge: 'Live & Active',
    metrics: 'Enterprise Web Architecture & Lead Engine',
    summary: 'High-converting digital company web platform engineering scalable web design, custom cloud software, mobile applications, and growth-focused digital services with instant estimation and WhatsApp integration.',
    deliverables: [
      'Scalable Web Design & Cloud Application Architecture',
      'Interactive Fast Project Estimation & Quote Engine',
      'Earthy Premium Theme with High Readability Contrast',
      'Integrated Mega Menus, Live Portfolio & Course Tracks',
      'Full Static Prerendering & Sub-Second PageSpeeds'
    ],
    techStack: ['Angular 18', 'TypeScript', 'Node.js', 'Express', 'SSR / Prerender', 'Responsive CSS'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #2A362D 100%)',
    accentColor: '#B4654A'
  },
  {
    id: 'techashvik',
    title: 'techAshvik WhatsApp Marketing & OTP Automation Tool',
    client: 'techAshvik Platform',
    domain: 'techashvik.com',
    websiteUrl: 'https://techashvik.com',
    category: 'marketing',
    categoryLabel: 'WhatsApp Marketing & OTP Platform',
    screenshot: '/assets/images/projects/techashvik.svg',
    badge: 'Live & Active',
    metrics: 'High-Speed WhatsApp Marketing & OTP API',
    summary: 'Cloud-based WhatsApp marketing tool engineered for high-throughput bulk campaigns, verified transactional WhatsApp OTP delivery APIs, automated customer engagement flows, and real-time delivery reporting.',
    deliverables: [
      'High-Throughput Bulk WhatsApp Campaign Manager',
      'Sub-Second Transactional WhatsApp OTP Delivery API',
      'Visual Chatbot & Customer Journey Automation',
      'Real-Time Webhook Analytics & Read-Receipt Tracking',
      'Developer API Playground with SDK Documentation'
    ],
    techStack: ['Node.js Microservices', 'WhatsApp Business API', 'RabbitMQ Queue', 'Redis', 'PostgreSQL', 'AWS Lambda'],
    gradient: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
    accentColor: '#059669'
  },
  {
    id: 'healthandyoga',
    title: 'HealthAndYoga Global Wellness Portal',
    client: 'HealthAndYoga',
    domain: 'healthandyoga.com',
    websiteUrl: 'https://healthandyoga.com',
    category: 'ecommerce',
    categoryLabel: 'International E-Commerce',
    screenshot: '/assets/images/projects/healthandyoga.svg',
    badge: 'Live & Active',
    metrics: 'Global Multi-Currency Checkout & Shipping',
    summary: 'Worldwide holistic healthcare, yoga wellness supplies & ayurvedic e-commerce portal with multi-currency payment processing, automated international freight calculations, and auto AWB dispatch.',
    deliverables: [
      'Worldwide Multi-Currency Storefront (USD, EUR, GBP, INR)',
      'Automated International Freight Calculation Engine',
      'Customs & Compliance Documentation Workflow',
      'International Payment Gateways (Stripe & PayPal)',
      'High-Performance SEO for Global Search Visibility'
    ],
    techStack: ['E-Commerce Core', 'Multi-Currency Engine', 'Stripe API', 'Customs Doc Automation', 'PostgreSQL'],
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
    accentColor: '#2563EB'
  },
  {
    id: 'soulgenie',
    title: 'SoulGenie Medical & Wellness Export Store',
    client: 'SoulGenie',
    domain: 'soulgenie.com',
    websiteUrl: 'https://soulgenie.com',
    category: 'ecommerce',
    categoryLabel: 'Export E-Commerce Portal',
    screenshot: '/assets/images/projects/soulgenie.svg',
    badge: 'Live & Active',
    metrics: 'Worldwide B2B & D2C Export Sales',
    summary: 'Worldwide physical wellness, medical equipment & health supplies export e-commerce architecture engineered for tiered B2B wholesale pricing, international compliance, and secure cross-border payments.',
    deliverables: [
      'Tiered Wholesale & B2B Volume Pricing Engine',
      'Cross-Border Currency & Tax Management',
      'Medical Supplies Catalog with Bulk Inquiries',
      'Secure Cross-Border Commercial Settlement',
      'Automated Export Invoicing & Commercial Documents'
    ],
    techStack: ['B2B & B2C Engine', 'Tiered Wholesale Logic', 'Global Shipping API', 'PostgreSQL', 'Cloud Infrastructure'],
    gradient: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)',
    accentColor: '#7C3AED'
  },
  {
    id: 'yogteck-erp',
    title: 'YogTeck Cloud ERP, GST Billing & Inventory Suite',
    client: 'YogTeck Enterprise Suite',
    domain: 'yogteck.com',
    websiteUrl: 'https://yogteck.com/services/erp-software',
    category: 'erp',
    categoryLabel: 'Cloud ERP & Billing Platform',
    screenshot: '/assets/images/projects/omnichannel-erp.png',
    badge: 'Enterprise Live',
    metrics: 'Real-Time Stock, GST Invoicing & Accounting',
    summary: 'End-to-end multi-tenant business management software integrating automated GST invoicing, barcode scanning, real-time stock levels, multi-branch bookkeeping, and direct WhatsApp payment reminders.',
    deliverables: [
      'Automated GST Invoicing & GSTR Report Generator',
      'Multi-Branch Live Inventory & Barcode Integration',
      'Double-Entry Accounting & Ledger Reconciliation',
      'Role-Based Staff Access Control (RBAC)',
      'Automated WhatsApp Invoicing & Payment Reminder Links'
    ],
    techStack: ['ASP.NET Core', 'Angular 18', 'PostgreSQL', 'Crystal/HTML2PDF Reporting', 'Docker'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #35473B 100%)',
    accentColor: '#B4654A'
  }
];
