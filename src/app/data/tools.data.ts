export interface YogteckTool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: 'active' | 'coming-soon';
  badge: string;
  icon: string;
  description: string;
  features: string[];
  tags: string[];
  metaTitle: string;
  metaDescription: string;
}

export const YOGTECK_TOOLS: YogteckTool[] = [
  {
    id: 'image-cleanup',
    slug: 'image-cleanup',
    name: 'AI Image Cleanup',
    tagline: 'Remove unwanted objects & reconstruct natural backgrounds seamlessly',
    category: 'AI Image Processing',
    status: 'active',
    badge: 'Ready to Use',
    icon: '🪄',
    description: 'Smart AI-powered cleanup tool that erases unwanted objects, decorative clutter, and photo blemishes with natural background reconstruction while preserving your product packaging, branding, and text intact.',
    features: [
      'Drag-and-drop JPG, JPEG, PNG, WEBP upload',
      'Smart Auto-Detect for Gemini sparkle watermarks & clutter',
      'Manual precision brush with custom size & eraser',
      'Natural AI background reconstruction & texture matching',
      'Preserves original product packaging, logos, typography & faces',
      'Real-time interactive before/after split slider & side-by-side view',
      'Preserves original dimensions with custom resizing presets',
      'Lossless PNG & high-quality JPG downloads'
    ],
    tags: ['AI Retouch', 'Object Removal', 'E-commerce Photos', 'Texture Rebuild'],
    metaTitle: 'AI Image Cleanup Tool | Smart Object Removal & Retouch | YogTeck',
    metaDescription: 'Free AI-powered image cleanup tool by YogTeck. Remove unwanted objects, distractions, and background clutter with natural reconstruction while preserving product details.'
  },
  {
    id: 'bg-remover',
    slug: 'bg-remover',
    name: 'AI Background Remover',
    tagline: 'Instant transparent cutout for e-commerce products & studio portraits',
    category: 'AI Image Processing',
    status: 'coming-soon',
    badge: 'Coming Soon',
    icon: '✂️',
    description: 'Automatically isolate products, fashion models, and retail objects with hair-level edge precision and export crisp transparent PNGs in seconds.',
    features: [
      'Sub-pixel edge boundary detection',
      'Transparent PNG and custom solid background fills',
      'Bulk processing for retail catalogs',
      'Optimized for Shopify and Amazon listings'
    ],
    tags: ['Cutout', 'Transparent PNG', 'Product Studio'],
    metaTitle: 'AI Background Remover | One-Click Product Cutouts | YogTeck',
    metaDescription: 'AI Background Remover by YogTeck automatically separates products and portraits with precision edges for e-commerce storefronts.'
  },
  {
    id: 'image-upscaler',
    slug: 'image-upscaler',
    name: 'AI Super-Resolution Upscaler',
    tagline: 'Enlarge low-resolution product photos up to 4x without pixelation',
    category: 'AI Enhancement',
    status: 'coming-soon',
    badge: 'Coming Soon',
    icon: '🔍',
    description: 'Deep neural super-resolution that restores lost details, sharpens text, and enhances compressed images for ultra-sharp high-DPI displays and print.',
    features: [
      '2x and 4x neural upscaling',
      'Noise reduction and artifact suppression',
      'Texture sharpening without edge ringing',
      'Preserves color fidelity and dynamic range'
    ],
    tags: ['Upscale', 'Super Resolution', '4K Restore'],
    metaTitle: 'AI Image Upscaler | 4x Super Resolution | YogTeck',
    metaDescription: 'AI Image Upscaler by YogTeck enhances low-resolution images up to 4K with deep learning edge restoration.'
  },
  {
    id: 'watermark-tool',
    slug: 'watermark-tool',
    name: 'Smart Watermark & Asset Shield',
    tagline: 'Batch watermark, brand stamp, and provenance metadata protection',
    category: 'Brand Security',
    status: 'coming-soon',
    badge: 'Coming Soon',
    icon: '🛡️',
    description: 'Add custom brand watermarks, copyright stamps, and invisible cryptographic provenance metadata to protect your commercial photos from unauthorized scrapers.',
    features: [
      'Custom opacity and angle watermark tiling',
      'Logo stamp and typography watermark presets',
      'EXIF copyright & creator metadata stamping',
      'Batch export for product catalogs'
    ],
    tags: ['Brand Shield', 'Watermark', 'Asset Protection'],
    metaTitle: 'Brand Watermark & Asset Shield | YogTeck Tools',
    metaDescription: 'Protect commercial assets with batch watermark stamping and cryptographic copyright preservation by YogTeck.'
  }
];

// Backward-compatible software tools registry to preserve existing routes and sitemaps
export interface LegacyToolItem {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge: string;
  summary: string;
  features: string[];
  productSlug: string;
}

export const LEGACY_TOOLS_LIST: LegacyToolItem[] = [
  {
    id: 'whatsapp-marketing-tool',
    slug: 'whatsapp-marketing-tool',
    title: 'WhatsApp Marketing Tool',
    metaTitle: 'WhatsApp Marketing Tool | YogTeck Business Solution',
    metaDescription: 'YogTeck WhatsApp Marketing Tool automates customer messaging, lead capture, brochure dispatch, payment reminders, and PDF invoicing on monthly subscription plans.',
    h1: 'WhatsApp Marketing & Business Automation Tool',
    badge: 'Monthly Subscription',
    summary: 'Automate customer lead capture from web forms and advertisements, send instant greeting brochures, schedule payment dues reminders, and deliver digital invoice PDFs.',
    features: ['Webhook Lead Capture', 'WhatsApp PDF Receipts', 'Scheduled Payment Reminders', 'Multi-Agent Shared Inbox'],
    productSlug: 'whatsapp-marketing-tool'
  },
  {
    id: 'gst-billing-software',
    slug: 'gst-billing-software',
    title: 'GST Billing & Invoicing Software',
    metaTitle: 'Billing Software | YogTeck Business Solution',
    metaDescription: 'YogTeck provides high-speed GST billing & retail POS software with 10-second invoicing, barcode scanning, thermal printing, and instant WhatsApp PDF receipts.',
    h1: 'GST Billing & POS Invoicing Software',
    badge: 'High Speed POS',
    summary: 'Lightning-fast retail POS and wholesale billing software with barcode scanning, custom barcode label printing, thermal receipts, and automated customer Udhar credit ledgers.',
    features: ['10-Second GST Invoices', 'WhatsApp PDF Receipts', 'Barcode Scanning & Printing', 'Thermal POS Support'],
    productSlug: 'billing-software'
  },
  {
    id: 'cloud-erp',
    slug: 'cloud-erp',
    title: 'Cloud ERP Software Platform',
    metaTitle: 'ERP Software | YogTeck Business Solution',
    metaDescription: 'YogTeck Cloud ERP unifies inventory management, multi-warehouse stock, GST-ready invoicing, production BOM, and staff payroll into one secure real-time web platform.',
    h1: 'Cloud ERP Software Platform',
    badge: 'Enterprise Platform',
    summary: 'Centralized enterprise resource planning software unifying real-time multi-warehouse stock, production Bill of Materials (BOM), GST-compliant invoicing, and payroll.',
    features: ['Multi-Warehouse Inventory', 'Production & Bill of Materials', 'GST-Compliant Commercial Invoicing', 'HR & Biometric Payroll'],
    productSlug: 'erp-software'
  }
];
