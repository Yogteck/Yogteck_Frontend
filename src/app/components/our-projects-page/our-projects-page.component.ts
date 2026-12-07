import { Component, OnInit, OnDestroy, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { QuoteModalComponent } from '../quote-modal/quote-modal.component';
import { BreadcrumbsComponent, BreadcrumbItem } from '../breadcrumbs/breadcrumbs.component';
import { OUR_PROJECTS_DATA, OurProjectItem } from '../../data/our-projects.data';
import { CONTACT_CONFIG } from '../../data/contact.config';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-our-projects-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FooterComponent,
    QuoteModalComponent,
    BreadcrumbsComponent
  ],
  templateUrl: './our-projects-page.component.html',
  styleUrl: './our-projects-page.component.css'
})
export class OurProjectsPageComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seoService = inject(SeoService);

  contact = CONTACT_CONFIG;
  projects: OurProjectItem[] = OUR_PROJECTS_DATA;

  selectedCategory: 'all' | 'ecommerce' | 'real-estate' | 'marketing' | 'erp' = 'all';

  // Lightbox modal state
  isLightboxOpen = false;
  activeLightboxProject: OurProjectItem | null = null;

  // Quote modal state
  isQuoteModalOpen = false;

  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', url: '/' },
    { label: 'Our Projects', url: '/our-projects' }
  ];

  private querySub?: Subscription;

  ngOnInit(): void {
    this.setupSeo();

    // Support query param filter from navbar or external links (?category=ecommerce)
    this.querySub = this.route.queryParams.subscribe(params => {
      const cat = params['category'] || params['cat'];
      if (cat && ['ecommerce', 'real-estate', 'marketing', 'erp'].includes(cat)) {
        this.selectedCategory = cat as any;
      } else {
        this.selectedCategory = 'all';
      }
    });
  }

  ngOnDestroy(): void {
    if (this.querySub) {
      this.querySub.unsubscribe();
    }
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  private setupSeo(): void {
    const canonicalUrl = 'https://yogteck.com/our-projects';

    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://yogteck.com/' },
        { '@type': 'ListItem', position: 2, name: 'Our Projects', item: canonicalUrl }
      ]
    };

    const collectionSchema = {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      url: canonicalUrl,
      name: 'Our Projects & Client Portfolio Gallery | Yogteck',
      description:
        'Live web, e-commerce, real estate, and cloud ERP projects engineered by Yogteck Business Solutions across India.',
      inLanguage: 'en-IN',
      about: { '@id': 'https://yogteck.com/#localbusiness' },
      isPartOf: { '@id': 'https://yogteck.com/#website' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: this.projects.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title,
            url: p.websiteUrl,
            description: p.summary,
            creator: { '@id': 'https://yogteck.com/#localbusiness' }
          }
        }))
      }
    };

    this.seoService.setCanonicalPageSeo({
      title: 'Our Projects & Client Portfolio Gallery | Yogteck',
      description:
        'Explore live web, e-commerce, real estate, and cloud ERP projects by Yogteck India including YogKart, MMR Constructions, Akash Racks, and techAshvik.',
      canonicalUrl,
      jsonLdSchemas: [breadcrumbSchema, collectionSchema]
    });
  }

  get filteredProjects(): OurProjectItem[] {
    if (this.selectedCategory === 'all') {
      return this.projects;
    }
    return this.projects.filter(p => p.category === this.selectedCategory);
  }

  get countAll(): number {
    return this.projects.length;
  }

  get countEcommerce(): number {
    return this.projects.filter(p => p.category === 'ecommerce').length;
  }

  get countRealEstate(): number {
    return this.projects.filter(p => p.category === 'real-estate').length;
  }

  get countMarketing(): number {
    return this.projects.filter(p => p.category === 'marketing').length;
  }

  get countErp(): number {
    return this.projects.filter(p => p.category === 'erp').length;
  }

  setCategory(category: 'all' | 'ecommerce' | 'real-estate' | 'marketing' | 'erp'): void {
    this.selectedCategory = category;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: category === 'all' ? {} : { category },
      queryParamsHandling: 'replace'
    });
  }

  openLightbox(project: OurProjectItem, event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.activeLightboxProject = project;
    this.isLightboxOpen = true;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeLightbox(): void {
    this.isLightboxOpen = false;
    this.activeLightboxProject = null;
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown.escape')
  onEscapePressed(): void {
    if (this.isLightboxOpen) {
      this.closeLightbox();
    }
    if (this.isQuoteModalOpen) {
      this.closeQuoteModal();
    }
  }

  openQuoteModal(): void {
    this.isQuoteModalOpen = true;
  }

  closeQuoteModal(): void {
    this.isQuoteModalOpen = false;
  }
}
