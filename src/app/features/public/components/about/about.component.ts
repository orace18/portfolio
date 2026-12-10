import { Component, inject } from '@angular/core';
import { DsCardComponent, DsPillComponent, DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { LanguageService } from '../../../../core/services/language.service';
import { GsapRevealDirective } from '../../../../shared/directives/gsap-reveal.directive';

@Component({
  selector: 'app-about',
  imports: [DsCardComponent, DsPillComponent, DsSectionTitleComponent, GsapRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly language = inject(LanguageService);
  readonly specialties = [
    { number: '01', kicker: 'specialties.backend.kicker', title: 'specialties.backend.title', body: 'specialties.backend.body', icon: '⌘' },
    { number: '02', kicker: 'specialties.payments.kicker', title: 'specialties.payments.title', body: 'specialties.payments.body', icon: '↗', featured: true },
    { number: '03', kicker: 'specialties.mobile.kicker', title: 'specialties.mobile.title', body: 'specialties.mobile.body', icon: '▣' },
  ];

  readonly facts = ['specialties.years', 'specialties.benin', 'specialties.french', 'specialties.english', 'Flutter', 'Spring Boot', 'NestJS', 'FastAPI'];
}
