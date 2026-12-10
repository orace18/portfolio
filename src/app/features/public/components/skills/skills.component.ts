import { Component, inject } from '@angular/core';
import { SKILLS } from '../../../../core/data/skills.data';
import { TechBadgeComponent } from '../../../../shared/components/tech-badge/tech-badge.component';
import { DsCardComponent, DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { LanguageService } from '../../../../core/services/language.service';
import { GsapRevealDirective } from '../../../../shared/directives/gsap-reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [TechBadgeComponent, DsCardComponent, DsSectionTitleComponent, GsapRevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly language = inject(LanguageService);
  readonly skillGroups = SKILLS;
}
