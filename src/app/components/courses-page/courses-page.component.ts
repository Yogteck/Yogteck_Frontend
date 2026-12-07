import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { QuoteModalComponent } from '../quote-modal/quote-modal.component';
import { SeoService } from '../../services/seo.service';

import {
  TECH_STACK_ITEMS,
  TechStackItem,
  INTERNSHIP_PROGRAMS,
  InternshipProgram,
  TRAINING_CATEGORIES,
  TrainingCourseCategory,
  TRAINING_DURATION_PLANS,
  TrainingDurationPlan,
  PROJECT_WORKFLOW_STEPS,
  ProjectWorkflowStep,
  WHY_CHOOSE_ITEMS,
  WhyChooseItem
} from '../../data/courses.data';
import { CONTACT_CONFIG } from '../../data/contact.config';

export interface SanitizedTechItem extends TechStackItem {
  safeSvg: SafeHtml;
}

@Component({
  selector: 'app-courses-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FooterComponent,
    QuoteModalComponent
  ],
  templateUrl: './courses-page.component.html',
  styleUrl: './courses-page.component.css'
})
export class CoursesPageComponent implements OnInit {
  private seoService = inject(SeoService);
  private sanitizer = inject(DomSanitizer);

  contact = CONTACT_CONFIG;

  // Tech stack with sanitized SVGs
  techItems: SanitizedTechItem[] = [];

  // Page data
  internshipPrograms: InternshipProgram[] = INTERNSHIP_PROGRAMS;
  trainingCategories: TrainingCourseCategory[] = TRAINING_CATEGORIES;
  trainingPlans: TrainingDurationPlan[] = TRAINING_DURATION_PLANS;
  workflowSteps: ProjectWorkflowStep[] = PROJECT_WORKFLOW_STEPS;
  whyChooseItems: WhyChooseItem[] = WHY_CHOOSE_ITEMS;

  // Active Category Filter for Training
  activeCategoryId: string = 'all';

  // Modal State
  isQuoteModalOpen = false;
  selectedProgram = 'Internship & Training Program';

  ngOnInit(): void {
    const canonicalUrl = 'https://yogteck.com/courses';

    const breadcrumbSchema = {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://yogteck.com/' },
        { '@type': 'ListItem', position: 2, name: 'Internships & Training', item: canonicalUrl }
      ]
    };

    const courseItems = [
      {
        name: 'ASP.NET Core, C# & Node.js Backend Engineering',
        description:
          'Hands-on backend training in ASP.NET Core, C#, Node.js, Express REST APIs, JWT authentication, and clean server architecture.'
      },
      {
        name: 'Angular & TypeScript Frontend Development',
        description:
          'Component-driven Angular, TypeScript, HTML5, CSS3, Bootstrap, and responsive UI architecture for production web apps.'
      },
      {
        name: 'Flutter & Android Mobile App Development',
        description:
          'Cross-platform Flutter mobile development with REST API synchronization, local SQLite storage, and UPI/payment integration.'
      },
      {
        name: 'PostgreSQL, SQL & Database Design',
        description:
          'Relational schema design, 1NF–3NF normalization, complex SQL JOINs, indexing, and ACID transactions in PostgreSQL.'
      },
      {
        name: 'AWS, Linux VPS & Cloud Deployment',
        description:
          'Production application hosting, SSL configuration, reverse proxies, CI/CD, and cloud server administration.'
      },
      ...this.internshipPrograms.map(p => ({
        name: `${p.title} — Live Software Project Training`,
        description: p.description
      }))
    ];

    const coursesListSchema = {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#courses`,
      name: 'Yogteck Technical Training & Internship Courses',
      itemListElement: courseItems.map((course, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Course',
          name: course.name,
          description: course.description,
          inLanguage: 'en-IN',
          provider: { '@id': 'https://yogteck.com/#localbusiness' }
        }
      }))
    };

    this.seoService.setCanonicalPageSeo({
      title: 'Software Internships & Technical Training | Yogteck',
      description:
        'Hands-on 6 & 12-month software internships and training in ASP.NET Core, Angular, Node.js, Flutter, PostgreSQL, and Cloud/VPS at Yogteck India.',
      canonicalUrl,
      jsonLdSchemas: [breadcrumbSchema, coursesListSchema]
    });

    this.techItems = TECH_STACK_ITEMS.map(item => ({
      ...item,
      safeSvg: this.sanitizer.bypassSecurityTrustHtml(item.svg)
    }));
  }

  setCategory(catId: string): void {
    this.activeCategoryId = catId;
  }

  get filteredCategories(): TrainingCourseCategory[] {
    if (this.activeCategoryId === 'all') {
      return this.trainingCategories;
    }
    return this.trainingCategories.filter(cat => cat.id === this.activeCategoryId);
  }

  openQuoteModal(programTitle?: string): void {
    if (programTitle) {
      this.selectedProgram = programTitle;
    } else {
      this.selectedProgram = 'Internship & Training Program';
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

  getWhatsAppLink(subject: string): string {
    const text = encodeURIComponent(`Hello YogTech, I am interested in ${subject}. Please share complete details, syllabus, and enrollment process.`);
    return `https://wa.me/${this.contact.whatsappNumber}?text=${text}`;
  }

  scrollToSection(sectionId: string): void {
    if (typeof document !== 'undefined') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}
