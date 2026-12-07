import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { BreadcrumbsComponent, BreadcrumbItem } from '../breadcrumbs/breadcrumbs.component';
import { CONTACT_CONFIG } from '../../data/contact.config';
import { NavbarComponent } from '../navbar/navbar.component';
import { MobileDrawerComponent } from '../mobile-drawer/mobile-drawer.component';
import { FooterComponent } from '../footer/footer.component';
import { MobileActionBarComponent } from '../mobile-action-bar/mobile-action-bar.component';
import { FloatingWhatsappComponent } from '../floating-whatsapp/floating-whatsapp.component';
import { QuoteModalComponent } from '../quote-modal/quote-modal.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    BreadcrumbsComponent,
    NavbarComponent,
    MobileDrawerComponent,
    FooterComponent,
    MobileActionBarComponent,
    FloatingWhatsappComponent,
    QuoteModalComponent
  ],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.css'
})
export class AboutPageComponent implements OnInit {
  contact = CONTACT_CONFIG;
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', url: '/' },
    { label: 'About Us' }
  ];
  isDrawerOpen = false;
  isQuoteModalOpen = false;

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    const canonicalUrl = 'https://yogteck.com/about';

    const breadcrumbSchema = {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yogteck.com/" },
        { "@type": "ListItem", "position": 2, "name": "About Us", "item": canonicalUrl }
      ]
    };

    const aboutPageSchema = {
      "@type": "AboutPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": "About Us | Yogteck Business Solutions",
      "description": "Learn about Yogteck Business Solutions, an IT & software engineering agency headquartered in Kanpur, Uttar Pradesh, serving businesses across India.",
      "inLanguage": "en-IN",
      "about": { "@id": "https://yogteck.com/#localbusiness" },
      "isPartOf": { "@id": "https://yogteck.com/#website" }
    };

    this.seoService.setCanonicalPageSeo({
      title: 'About Software Team & Firm | YogTeck Business Solution',
      description: 'Learn about YogTeck Business Solution, our software engineering team in Kanpur, core values, technical architecture, and customer-first software delivery.',
      canonicalUrl: canonicalUrl,
      jsonLdSchemas: [breadcrumbSchema, aboutPageSchema]
    });

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  openDrawer(): void {
    this.isDrawerOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeDrawer(): void {
    this.isDrawerOpen = false;
    document.body.style.overflow = '';
  }

  openQuoteModal(): void {
    this.isQuoteModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeQuoteModal(): void {
    this.isQuoteModalOpen = false;
    document.body.style.overflow = '';
  }
}
