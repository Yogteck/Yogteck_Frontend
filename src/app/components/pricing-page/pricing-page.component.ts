import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { QuoteModalComponent } from '../quote-modal/quote-modal.component';
import { PRICING_DATA } from '../../data/pricing.data';
import { CONTACT_CONFIG } from '../../data/contact.config';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FooterComponent,
    QuoteModalComponent
  ],
  templateUrl: './pricing-page.component.html',
  styleUrl: './pricing-page.component.css'
})
export class PricingPageComponent implements OnInit {
  private seoService = inject(SeoService);

  pricingData = PRICING_DATA;
  contact = CONTACT_CONFIG;

  isQuoteModalOpen = false;
  selectedPlanName = 'Starter Website';

  ngOnInit(): void {
    const canonicalUrl = 'https://yogteck.com/pricing';

    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://yogteck.com/' },
        { '@type': 'ListItem', position: 2, name: 'Pricing & Plans', item: canonicalUrl }
      ]
    };

    const offerCatalogSchema = {
      '@type': 'OfferCatalog',
      '@id': `${canonicalUrl}#offer-catalog`,
      name: 'Yogteck Business Solutions Pricing & Plans (INR)',
      url: canonicalUrl,
      itemListElement: this.pricingData.plans.map(plan => ({
        '@type': 'Offer',
        name: plan.name,
        description: plan.description,
        price: plan.price.replace(/[^0-9]/g, ''),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
        seller: { '@id': 'https://yogteck.com/#localbusiness' },
        itemOffered: {
          '@type': 'Service',
          name: plan.name,
          description: `${plan.description}. Includes: ${plan.features.join(', ')}.`,
          provider: { '@id': 'https://yogteck.com/#localbusiness' }
        }
      }))
    };

    this.seoService.setCanonicalPageSeo({
      title: 'Pricing & Plans - Yogteck',
      description:
        'Choose the plan that fits your business. Every Yogteck plan includes a free domain and free web hosting with clear, one-time pricing.',
      canonicalUrl,
      jsonLdSchemas: [breadcrumbSchema, offerCatalogSchema]
    });
  }

  openQuoteModal(planName?: string): void {
    if (planName) {
      this.selectedPlanName = planName;
    }
    this.isQuoteModalOpen = true;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeQuoteModal(): void {
    this.isQuoteModalOpen = false;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}
