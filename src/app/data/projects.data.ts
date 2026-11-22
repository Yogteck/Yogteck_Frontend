export interface ProjectItem {
  id: string;
  title: string;
  category: 'web' | 'ecommerce' | 'erp' | 'marketing';
  categoryLabel: string;
  client: string;
  website?: string;
  summary: string;
  metrics: string;
  tags: string[];
  gradient: string;
  icon: string;
  image?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-yogcart',
    title: 'YogKart Natural Wellness & E-Commerce Storefront',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce Platform',
    client: 'YogKart (yogkart.com)',
    website: 'https://yogkart.com',
    summary: 'High-speed consumer e-commerce storefront & mobile app featuring multi-warehouse inventory, real-time cart sync, Razorpay/UPI checkout, automated tax invoicing, and live WhatsApp delivery alerts.',
    metrics: 'Multi-Warehouse Inventory & Instant Checkout',
    tags: ['yogkart.com', 'Mobile App', 'Payment Gateway', 'Live Tracking'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #35473B 100%)',
    icon: 'cart',
    image: '/assets/images/projects/yogkart-storefront.jpg'
  },
  {
    id: 'proj-mmr-portal',
    title: 'MMR Constructions & Developers Real Estate Portal',
    category: 'web',
    categoryLabel: 'Real Estate & Infrastructure',
    client: 'M.M.R. Construction & Developers Pvt. Ltd. (mmrconstructions.in)',
    website: 'https://mmrconstructions.in',
    summary: 'Enterprise web portal showcasing premier residential townships (Unnao Site), commercial complexes, plotting layouts, 3D project walkthroughs, and automated investor enquiry routing.',
    metrics: 'Township Plot Showcase & Lead Generation',
    tags: ['mmrconstructions.in', 'Real Estate', 'Plotting Maps', 'Lead Generation'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #2E3830 100%)',
    icon: 'globe',
    image: '/assets/images/projects/mmr-constructions-site.png'
  },
  {
    id: 'proj-akash-racks',
    title: 'Smart Rack Solutions — Retail & Warehouse Racks',
    category: 'web',
    categoryLabel: 'Mall & Store Racks Installation',
    client: 'Smart Rack Solutions (racks.yogteck.com)',
    website: 'https://racks.yogteck.com/',
    summary: 'Complete digital catalog & quotation portal for shopping mall display racks, supermarket / grocery store racks, departmental store shelving, and heavy-duty commercial warehouse racking systems.',
    metrics: 'Store & Mall Racking Quotation Portal',
    tags: ['racks.yogteck.com', 'Supermarket Racks', 'Mall Displays', 'Heavy Storage'],
    gradient: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
    icon: 'gear',
    image: '/assets/images/projects/akash-racks.jpg'
  },
  {
    id: 'proj-loomlead-saas',
    title: 'LoomLead Real Estate CRM & Lead Generation SaaS',
    category: 'erp',
    categoryLabel: 'Real Estate CRM & SaaS Platform',
    client: 'LoomLead SaaS (loomlead.com)',
    website: 'https://yogteck.com/products/saas-platform',
    summary: 'Executive sales CRM and commercial revenue analytics dashboard engineered for high-volume lead pipelines, Google Maps lead extraction, automated telephonic/WhatsApp follow-ups, and AI Copilot.',
    metrics: '₹3.85 Cr Pipeline Revenue & AI Follow-Up Queue',
    tags: ['loomlead.com', 'Real Estate CRM', 'Google Maps Leads', 'AI Copilot', 'SaaS Platform'],
    gradient: 'linear-gradient(135deg, #0A192F 0%, #172A45 100%)',
    icon: 'gear',
    image: '/assets/images/projects/loomlead-saas.jpg'
  },
  {
    id: 'proj-yogteck-corporate',
    title: 'YogTeck Kanpur IT & Digital Software Excellence Portal',
    category: 'web',
    categoryLabel: 'IT & Enterprise Web Platform',
    client: 'YogTeck Business Solution (yogteck.com)',
    website: 'https://yogteck.com',
    summary: 'High-converting digital company web platform engineering scalable web design, custom cloud software, mobile applications, and growth-focused digital services.',
    metrics: 'Enterprise Web Architecture & Lead Engine',
    tags: ['yogteck.com', 'Web Architecture', 'Custom Software', 'Mobile Apps', 'Kanpur IT Hub'],
    gradient: 'linear-gradient(135deg, #18221B 0%, #2A362D 100%)',
    icon: 'globe',
    image: '/assets/images/projects/yogteck-corporate.png'
  },
  {
    id: 'proj-techashvik',
    title: 'techAshvik Custom IT Solutions & WhatsApp Automation',
    category: 'marketing',
    categoryLabel: 'Custom IT & WhatsApp Platform',
    client: 'techAshvik (techashvik.com)',
    website: 'https://techashvik.com',
    summary: 'Cloud-based custom IT and WhatsApp marketing tool engineered for high-throughput bulk campaigns, verified transactional WhatsApp OTP delivery APIs, automated customer engagement flows, and real-time delivery reporting.',
    metrics: 'Tailored IT Solutions & High-Speed WhatsApp API',
    tags: ['techashvik.com', 'Custom IT', 'WhatsApp Marketing', 'WhatsApp OTP', 'API Gateway'],
    gradient: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
    icon: 'chat',
    image: '/assets/images/projects/techashvik.png'
  },
  {
    id: 'proj-healthandyoga',
    title: 'HealthAndYoga Global Wellness Portal',
    category: 'ecommerce',
    categoryLabel: 'International E-Commerce',
    client: 'HealthAndYoga (healthandyoga.com)',
    website: 'https://healthandyoga.com',
    summary: 'Worldwide holistic healthcare, yoga wellness supplies & ayurvedic e-commerce portal with multi-currency payment processing, automated international freight calculations, and auto AWB dispatch.',
    metrics: '24+ Years Journey & 2.5M+ Products Sold',
    tags: ['healthandyoga.com', 'Global Commerce', 'Multi-Currency', 'Automated Logistics'],
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
    icon: 'cart',
    image: '/assets/images/projects/healthandyoga-storefront.jpg'
  },
  {
    id: 'proj-soulgenie',
    title: 'SoulGenie Medical & Wellness Export Store',
    category: 'ecommerce',
    categoryLabel: 'Export E-Commerce Portal',
    client: 'SoulGenie (soulgenie.com)',
    website: 'https://soulgenie.com',
    summary: 'Worldwide physical wellness, medical equipment & health supplies export e-commerce architecture engineered for tiered B2B wholesale pricing, international compliance, and secure cross-border payments.',
    metrics: 'Serving 2000+ Wellness Centers Worldwide',
    tags: ['soulgenie.com', 'Cross-Border Commerce', 'Tiered Wholesale', 'Customs Docs'],
    gradient: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)',
    icon: 'cart',
    image: '/assets/images/projects/soulgenie-storefront.jpg'
  }
];
