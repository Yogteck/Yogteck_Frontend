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
    title: 'Yogcart Omnichannel E-Commerce & Mobile App',
    client: 'Yogcart Storefront',
    domain: 'yogcart.com',
    websiteUrl: 'https://yogcart.com',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Platform',
    screenshot: '/assets/images/projects/yogkart-healthcare.png',
    badge: 'Live & Active',
    metrics: 'Multi-Warehouse Inventory & Real-Time Sync',
    summary: 'High-speed consumer e-commerce storefront & mobile app featuring multi-warehouse inventory, real-time cart sync, Razorpay/UPI checkout, automated tax invoicing, and live WhatsApp delivery alerts.',
    deliverables: [
      'Omnichannel E-Commerce Storefront',
      'Mobile App API & Synchronous Cart',
      'Integrated Razorpay & UPI Payment Gateway',
      'Automated GST Invoicing & WhatsApp Notifications',
      'High-Speed CDN Asset Delivery'
    ],
    techStack: ['Angular 18', 'Node.js', 'PostgreSQL', 'Razorpay API', 'WhatsApp Cloud API', 'Redis'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #2E3830 100%)',
    accentColor: '#B4654A'
  },
  {
    id: 'mmr-constructions',
    title: 'MMR Corporate & Infrastructure Portal',
    client: 'MMR Constructions & Developer Private Limited',
    domain: 'mmrconstructions.in',
    websiteUrl: 'https://mmrconstructions.in',
    category: 'real-estate',
    categoryLabel: 'Real Estate & Infrastructure',
    screenshot: '/assets/images/projects/mmr-constructions.png',
    badge: 'Live & Active',
    metrics: 'Township Plot Showcase & Lead Generation',
    summary: 'Enterprise web portal showcasing premier residential townships, commercial complexes, plotting layouts, 3D project walkthroughs, and automated investor enquiry routing.',
    deliverables: [
      'Interactive Plotting Master Layout Visualizer',
      'Project Gallery with 3D Architectural Renders',
      'Automated Instant Lead Routing via WhatsApp & Email',
      'High-Converting Mobile First Design',
      'Local Real Estate SEO Architecture'
    ],
    techStack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Leaflet Maps', 'Lead Generation Engine'],
    gradient: 'linear-gradient(135deg, #111827 0%, #1F2922 100%)',
    accentColor: '#96A896'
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
    id: 'techashvik',
    title: 'techAshvik WhatsApp Marketing & OTP Automation Tool',
    client: 'techAshvik',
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
    id: 'akash-racks',
    title: 'Akash Racks Store Display & Storage Solutions',
    client: 'Akash Racks',
    domain: 'racks.yogteck.com',
    websiteUrl: 'https://racks.yogteck.com/',
    category: 'real-estate',
    categoryLabel: 'Commercial & Mall Racks Installation',
    screenshot: '/assets/images/projects/akash-racks.svg',
    badge: 'Live & Active',
    metrics: 'Store & Mall Racking Quotation Portal',
    summary: 'Complete digital catalog & quotation portal for shopping mall display racks, supermarket / grocery store racks, departmental store shelving, and heavy-duty commercial warehouse racking systems.',
    deliverables: [
      'Supermarket & Mall Display Shelving Catalog',
      'Interactive Custom Dimension & RFQ Quote Generator',
      'Direct WhatsApp Inquiry & Instant Brochure Download',
      'Industrial Load Capacity Spec Sheets',
      'SEO Engineered for Retail & Warehouse Storage Queries'
    ],
    techStack: ['Angular', 'Responsive Modern UI', 'Instant RFQ System', 'WhatsApp Integration', 'Dynamic Catalog'],
    gradient: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
    accentColor: '#047857'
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
