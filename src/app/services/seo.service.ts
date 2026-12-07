import { Injectable, Inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SUPPORTED_LOCALES, X_DEFAULT_LOCALE, LocaleConfig } from '../data/locales.config';
import { CONTACT_CONFIG } from '../data/contact.config';

export interface LocalizedSeoConfig {
  title: string;
  description: string;
  keywords?: string;
  localeCode: string;
  pathWithoutLocale?: string; // e.g. '', 'services/erp-software', 'it-software-company-kanpur'

  ogImage?: string;
  ogType?: string;
  robots?: string;
  jsonLdSchemas?: object[];
}

export interface CanonicalSeoConfig {
  title: string;
  description: string;
  canonicalUrl: string; // e.g. 'https://yogteck.com/services/website-development'
  ogImage?: string;
  ogType?: string;
  robots?: string;
  jsonLdSchemas?: object[];
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  public readonly defaultDomain = 'https://yogteck.com';
  public readonly localBusinessId = 'https://yogteck.com/#localbusiness';
  public readonly websiteId = 'https://yogteck.com/#website';
  private readonly defaultOgImage = 'https://yogteck.com/assets/images/hero-bg.jpg';
  private readonly defaultLogo = 'https://yogteck.com/assets/logo/yogteck-logo.webp';
  private readonly defaultSiteName = 'Yogteck Business Solutions';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(DOCUMENT) private doc: Document
  ) {
    if (this.doc && this.doc.documentElement) {
      this.doc.documentElement.setAttribute('lang', 'en-IN');
    }
  }

  /**
   * Sets top-level canonical SEO with self-referencing URL, OpenGraph, Twitter, and JSON-LD
   */
  public setCanonicalPageSeo(config: CanonicalSeoConfig): void {
    if (this.doc && this.doc.documentElement) {
      this.doc.documentElement.setAttribute('lang', 'en-IN');
    }

    this.titleService.setTitle(config.title);
    this.metaService.updateTag({ name: 'description', content: config.description });
    this.metaService.updateTag({
      name: 'robots',
      content: config.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    });
    this.metaService.updateTag({ name: 'author', content: 'Yogteck Business Solution' });

    // Open Graph
    this.metaService.updateTag({ property: 'og:title', content: config.title });
    this.metaService.updateTag({ property: 'og:description', content: config.description });
    this.metaService.updateTag({ property: 'og:url', content: config.canonicalUrl });
    this.metaService.updateTag({ property: 'og:type', content: config.ogType || 'website' });
    this.metaService.updateTag({ property: 'og:site_name', content: this.defaultSiteName });
    this.metaService.updateTag({ property: 'og:locale', content: 'en_IN' });
    this.metaService.updateTag({ property: 'og:image', content: config.ogImage || this.defaultOgImage });
    this.metaService.updateTag({ property: 'og:image:width', content: '1200' });
    this.metaService.updateTag({ property: 'og:image:height', content: '630' });

    // Twitter
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: config.title });
    this.metaService.updateTag({ name: 'twitter:description', content: config.description });
    this.metaService.updateTag({ name: 'twitter:image', content: config.ogImage || this.defaultOgImage });

    // Self-referencing Canonical URL
    this.updateCanonicalUrl(config.canonicalUrl);

    // Remove any untranslated alternate hreflang tags
    this.updateHreflangTags('');

    // Injected JSON-LD (always replace/clear dynamic scripts so stale route schemas do not persist)
    if (config.jsonLdSchemas !== undefined) {
      this.injectJsonLd(config.jsonLdSchemas);
    }
  }

  /**
   * Sets locale-prefixed page SEO:
   * Keep functional for users, but marks with noindex, follow and canonical pointing to the matching non-prefixed URL
   */
  public setLocalizedPageSeo(config: LocalizedSeoConfig): void {
    if (this.doc && this.doc.documentElement) {
      this.doc.documentElement.setAttribute('lang', 'en-IN');
    }

    const currentLocale = SUPPORTED_LOCALES.find(l => l.code === config.localeCode) || SUPPORTED_LOCALES[0];
    const subpath = (config.pathWithoutLocale || '').replace(/^\//, '').replace(/\/$/, '');
    // Matching non-prefixed canonical URL (Task 1 requirement)
    const matchingNonPrefixedCanonical = subpath ? `${this.defaultDomain}/${subpath}` : `${this.defaultDomain}/`;

    // 1. Title & Meta Description
    this.titleService.setTitle(config.title);
    this.metaService.updateTag({ name: 'description', content: config.description });
    // Locale-prefixed pages MUST be noindex, follow
    this.metaService.updateTag({
      name: 'robots',
      content: 'noindex, follow'
    });
    this.metaService.updateTag({ name: 'author', content: 'Yogteck Business Solution' });

    // 2. Open Graph & Twitter Tags
    this.metaService.updateTag({ property: 'og:title', content: config.title });
    this.metaService.updateTag({ property: 'og:description', content: config.description });
    this.metaService.updateTag({ property: 'og:url', content: matchingNonPrefixedCanonical });
    this.metaService.updateTag({ property: 'og:type', content: config.ogType || 'website' });
    this.metaService.updateTag({ property: 'og:site_name', content: this.defaultSiteName });
    this.metaService.updateTag({ property: 'og:locale', content: currentLocale.htmlLang.replace('-', '_') });
    this.metaService.updateTag({ property: 'og:image', content: config.ogImage || this.defaultOgImage });
    this.metaService.updateTag({ property: 'og:image:width', content: '1200' });
    this.metaService.updateTag({ property: 'og:image:height', content: '630' });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: config.title });
    this.metaService.updateTag({ name: 'twitter:description', content: config.description });
    this.metaService.updateTag({ name: 'twitter:image', content: config.ogImage || this.defaultOgImage });

    // 3. Canonical URL points to matching non-prefixed URL
    this.updateCanonicalUrl(matchingNonPrefixedCanonical);

    // 4. Remove all hreflang tags (no untranslated hreflangs)
    this.updateHreflangTags('');

    // 5. Injected JSON-LD Structured Data
    if (config.jsonLdSchemas !== undefined) {
      this.injectJsonLd(config.jsonLdSchemas);
    }
  }

  /**
   * Backward-compatible page SEO setter that infers the active locale and canonical subpath
   */
  public setPageSeo(options: {
    title: string;
    description: string;
    keywords?: string;
    canonicalPath?: string;
    jsonLdSchemas?: object[];
    ogImage?: string;
    ogType?: string;
  }): void {
    let localeCode = X_DEFAULT_LOCALE;
    if (this.doc && this.doc.documentElement) {
      const docLocale = this.doc.documentElement.getAttribute('data-locale');
      if (docLocale) {
        localeCode = docLocale;
      }
    }

    let pathWithoutLocale = '';
    if (options.canonicalPath) {
      const clean = options.canonicalPath.replace(/^\//, '').replace(/\/$/, '');
      const segments = clean.split('/').filter(Boolean);
      if (segments.length > 0 && SUPPORTED_LOCALES.some(l => l.code === segments[0].toLowerCase())) {
        segments.shift();
      }
      pathWithoutLocale = segments.join('/');
    }

    this.setLocalizedPageSeo({
      title: options.title,
      description: options.description,
      keywords: options.keywords,
      localeCode: localeCode,
      pathWithoutLocale: pathWithoutLocale,
      ogImage: options.ogImage,
      ogType: options.ogType,
      jsonLdSchemas: options.jsonLdSchemas
    });
  }

  /**
   * Sets self-referencing canonical URL link tag
   */
  public updateCanonicalUrl(absoluteUrl?: string): void {
    const url = absoluteUrl || this.getAbsoluteCurrentUrl();

    const existingCanonicalLinks = this.doc.head.querySelectorAll('link[rel="canonical"]');
    existingCanonicalLinks.forEach(element => element.remove());

    const link: HTMLLinkElement = this.doc.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);
    this.doc.head.appendChild(link);
  }

  /**
   * Cleans up hreflang tags since no real translated multi-language content exists.
   * As approved in Phase 4 Task 1, no hreflang links are output until genuine translations exist.
   */
  public updateHreflangTags(cleanSubpath?: string): void {
    // Remove existing hreflang link tags
    const existingHreflangs = this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]');
    existingHreflangs.forEach(el => el.remove());
  }

  /**
   * Returns canonical WebSite node (India-focused, no unimplemented SearchAction)
   */
  public getWebsiteNode(): Record<string, any> {
    return {
      '@type': 'WebSite',
      '@id': this.websiteId,
      url: `${this.defaultDomain}/`,
      name: 'Yogteck Business Solutions',
      alternateName: [
        'Yogteck',
        'YogTeck',
        'Yogteck Business Solution',
        'yogteck.com',
        'Eogtech'
      ],
      description:
        'Yogteck Business Solutions builds custom websites, ASP.NET Core, Angular and Node.js applications, Flutter mobile apps, REST APIs, cloud/VPS deployments, and SEO & digital marketing solutions across India.',
      inLanguage: 'en-IN',
      publisher: {
        '@id': this.localBusinessId
      }
    };
  }

  /**
   * Returns canonical multi-typed Organization + ProfessionalService node (#localbusiness)
   */
  public getLocalBusinessNode(): Record<string, any> {
    return {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': this.localBusinessId,
      name: 'Yogteck Business Solutions',
      alternateName: [
        'Yogteck',
        'YogTeck',
        'Yogteck Business Solution',
        'yogteck.com',
        'Eogtech'
      ],
      url: `${this.defaultDomain}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${this.defaultDomain}/#logo`,
        url: this.defaultLogo,
        contentUrl: this.defaultLogo,
        caption: 'Yogteck Business Solutions'
      },
      image: this.defaultOgImage,
      description:
        'Practical, business-focused web development, Flutter mobile app engineering, custom software, Cloud ERP, SEO, Meta Ads lead generation, and e-commerce marketplace onboarding agency headquartered in Kanpur Nagar, Uttar Pradesh, serving clients across India.',
      telephone: '+91-8299209905',
      email: 'official@yogteck.com',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '302/2, Mangla Vihar 2, New PAC Line',
        addressLocality: 'Kanpur Nagar',
        addressRegion: 'Uttar Pradesh',
        postalCode: '208015',
        addressCountry: 'IN'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 26.4499,
        longitude: 80.3319
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:30',
          closes: '19:00'
        }
      ],
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'State', name: 'Uttar Pradesh' },
        { '@type': 'City', name: 'Kanpur' },
        { '@type': 'City', name: 'Lucknow' },
        { '@type': 'City', name: 'Raebareli' }
      ],
      knowsAbout: [
        'ASP.NET Core',
        'Angular',
        'Node.js',
        'WordPress',
        'REST APIs',
        'PostgreSQL',
        'MySQL',
        'Cloud and VPS Deployments',
        'Flutter Android App Development',
        'Search Engine Optimization (SEO)',
        'Digital Marketing',
        'Meta Ads Lead Generation',
        'E-Commerce Development',
        'E-Commerce Seller Onboarding and Catalog Support',
        'Custom ERP and GST Billing Software'
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-8299209905',
          email: 'official@yogteck.com',
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi']
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-8299209905',
          email: 'yogteck@gmail.com',
          contactType: 'technical support',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi']
        }
      ],
      sameAs: Object.values(CONTACT_CONFIG.socialLinks || {}).filter(Boolean)
    };
  }

  /**
   * Core Agency Service + OfferCatalog node
   */
  public getCoreServicesNode(): Record<string, any> {
    return {
      '@type': 'Service',
      '@id': `${this.defaultDomain}/#services`,
      name: 'Custom Web Development, Mobile Apps & Digital Marketing Services',
      alternateName: [
        'Yogteck Software & Digital Solutions',
        'Eogtech Web & App Development'
      ],
      serviceType: 'Custom Web Development, Mobile App Development, Software Engineering & Digital Growth',
      url: `${this.defaultDomain}/services/website-development`,
      description:
        'End-to-end custom web development (ASP.NET Core, Angular, Node.js, WordPress, REST APIs, databases, cloud/VPS deployments), Flutter Android mobile apps, and digital marketing (SEO, Meta Ads lead generation, and e-commerce seller onboarding/catalog support) across India.',
      provider: {
        '@id': this.localBusinessId
      },
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'State', name: 'Uttar Pradesh' },
        { '@type': 'City', name: 'Kanpur' },
        { '@type': 'City', name: 'Lucknow' },
        { '@type': 'City', name: 'Raebareli' }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        '@id': `${this.defaultDomain}/#offer-catalog`,
        name: 'Yogteck Business Solutions Service Catalog',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Web Development',
              alternateName: [
                'Website Designing & Redesign',
                'ASP.NET Core, Angular & Node.js Web Applications',
                'WordPress, REST API & Cloud/VPS Deployment'
              ],
              serviceType: 'Custom Web Development',
              url: `${this.defaultDomain}/services/website-development`,
              description:
                'Responsive business websites and full-stack web applications built with ASP.NET Core, Angular, Node.js, WordPress, REST APIs, PostgreSQL/MySQL databases, and secure cloud or VPS deployments.'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Software, ERP & Billing Systems',
              alternateName: [
                'Custom Software Development',
                'Cloud ERP & Inventory Management',
                'GST Billing & Business Management Software'
              ],
              serviceType: 'Custom Software & ERP Engineering',
              url: `${this.defaultDomain}/services/custom-software-development`,
              description:
                'Tailored cloud business software, REST APIs, database backends, Cloud ERP (/services/erp-software), GST billing & POS (/services/billing-software), and CRM workflow systems (/services/business-software).'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App Development',
              alternateName: [
                'Flutter Android App Development',
                'Android & Cross-Platform Mobile Applications'
              ],
              serviceType: 'Mobile App Development',
              url: `${this.defaultDomain}/services/mobile-app-development`,
              description:
                'Business-focused Android and cross-platform mobile apps engineered with Flutter and React Native, featuring REST API synchronization, UPI payment integrations, push notifications, and offline-first workflows.'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Digital Marketing, SEO & Meta Ads Lead Generation',
              alternateName: [
                'SEO & Digital Growth Services',
                'Local & National SEO Optimization',
                'Meta Ads Lead Generation'
              ],
              serviceType: 'SEO & Digital Marketing',
              url: `${this.defaultDomain}/services/seo-digital-growth`,
              description:
                'Search engine optimization (SEO), Google Business Profile ranking, digital marketing strategy, and Meta Ads lead generation campaigns for local, regional, and pan-India businesses.'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'E-Commerce Development, Seller Onboarding & Catalog Support',
              alternateName: [
                'E-Commerce Storefronts & Catalog Management',
                'Marketplace Seller Onboarding & Product Catalog Support'
              ],
              serviceType: 'E-Commerce Development & Seller Support',
              url: `${this.defaultDomain}/services/ecommerce-development`,
              description:
                'Custom e-commerce storefronts with UPI/Razorpay checkout and shipping sync alongside practical marketplace seller onboarding, SKU/catalog structuring, and product listing optimization.'
            }
          }
        ]
      }
    };
  }

  /**
   * Injects ONE unified @graph JSON-LD block (data-dynamic-seo="true"),
   * guaranteeing #website and #localbusiness persist across every hydrated route with zero duplicates.
   */
  public injectJsonLd(schemas: object[]): void {
    const existingDynamicScripts = this.doc.head.querySelectorAll('script[data-dynamic-seo="true"]');
    existingDynamicScripts.forEach(el => el.remove());

    const rawNodes: Record<string, any>[] = [];
    for (const item of schemas) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, any>;
      if (Array.isArray(obj['@graph'])) {
        rawNodes.push(...obj['@graph']);
      } else {
        rawNodes.push(obj);
      }
    }

    const graph: Record<string, any>[] = [
      this.getWebsiteNode(),
      this.getLocalBusinessNode()
    ];
    const seenIds = new Set<string>([this.websiteId, this.localBusinessId]);

    for (const rawNode of rawNodes) {
      const cleaned: Record<string, any> = { ...rawNode };
      delete cleaned['@context'];

      const nodeId = cleaned['@id'] as string | undefined;
      const nodeType = cleaned['@type'];

      // Skip standalone redundant WebSite / Organization / LocalBusiness / ProfessionalService stubs
      if (
        nodeType === 'WebSite' ||
        nodeType === 'Organization' ||
        nodeType === 'LocalBusiness' ||
        nodeType === 'ProfessionalService' ||
        (Array.isArray(nodeType) && nodeType.includes('Organization'))
      ) {
        continue;
      }

      if (nodeId && seenIds.has(nodeId)) {
        continue;
      }
      if (nodeId) {
        seenIds.add(nodeId);
      }

      graph.push(cleaned);
    }

    const unifiedGraph = {
      '@context': 'https://schema.org',
      '@graph': graph
    };

    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-dynamic-seo', 'true');
    script.textContent = JSON.stringify(unifiedGraph, null, 2);
    this.doc.head.appendChild(script);
  }

  /**
   * Builds the canonical Agency @graph JSON-LD (WebSite, Organization+ProfessionalService, Service + OfferCatalog)
   */
  public buildAgencyGraphSchema(): object {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        this.getWebsiteNode(),
        this.getLocalBusinessNode(),
        this.getCoreServicesNode()
      ]
    };
  }

  /**
   * Build complete standard schemas for a localized page (noindex, India-aligned)
   */
  public buildStandardSchemas(options: {
    localeConfig: LocaleConfig;
    canonicalPath: string;
    pageTitle: string;
    pageDescription: string;
    faqs?: Array<{ question: string; answer: string }>;
    breadcrumbs?: Array<{ name: string; path: string }>;
  }): object[] {
    const { localeConfig, canonicalPath, faqs, breadcrumbs } = options;
    const schemas: object[] = [
      this.getWebsiteNode(),
      this.getLocalBusinessNode()
    ];

    if (faqs && faqs.length > 0) {
      schemas.push({
        '@type': 'FAQPage',
        inLanguage: localeConfig.htmlLang,
        mainEntity: faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${this.defaultDomain}/${localeConfig.code}${b.path.startsWith('/') ? b.path : '/' + b.path}`
        }))
      });
    }

    return schemas;
  }

  private getAbsoluteCurrentUrl(): string {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return `${this.defaultDomain}/`;
  }
}
