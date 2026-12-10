import { Component, inject } from '@angular/core';
import { TIMELINE } from '../../../../core/data/timeline.data';
import { DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { LanguageService } from '../../../../core/services/language.service';
import { GsapRevealDirective } from '../../../../shared/directives/gsap-reveal.directive';

@Component({
  selector: 'app-timeline',
  imports: [DsSectionTitleComponent, GsapRevealDirective],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
})
export class TimelineComponent {
  readonly language = inject(LanguageService);
  readonly items = TIMELINE;
}
