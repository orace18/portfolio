import { Component, inject } from '@angular/core';
import { DsCardComponent, DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { LanguageService } from '../../../../core/services/language.service';
import { GsapRevealDirective } from '../../../../shared/directives/gsap-reveal.directive';

interface ContactLink {
  label: string;
  value: string;
  href: string;
}

@Component({
  selector: 'app-contact',
  imports: [GsapRevealDirective, DsCardComponent, DsSectionTitleComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly language = inject(LanguageService);
  readonly links: ContactLink[] = [
    { label: 'contact.email', value: 'oracejuscard@gmail.com', href: 'mailto:oracejuscard@gmail.com' },
    { label: 'contact.phone', value: '+229 01 56 32 48 68', href: 'tel:+2290156324868' },
    { label: 'contact.whatsapp', value: '+229 01 68 89 49 47', href: 'https://wa.me/2290168894947' },
    { label: 'contact.github', value: 'github.com/orace18', href: 'https://github.com/orace18' },
    { label: 'contact.linkedin', value: 'linkedin.com/in/oraceedjo', href: 'https://www.linkedin.com/in/oraceedjo' },
  ];
}
