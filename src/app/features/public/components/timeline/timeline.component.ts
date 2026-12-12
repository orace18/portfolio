import { Component, inject } from '@angular/core';
import { TIMELINE } from '../../../../core/data/timeline.data';
import { DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { LanguageService } from '../../../../core/services/language.service';
import { GsapRevealDirective } from '../../../../shared/directives/gsap-reveal.directive';
import { UiIconComponent } from '../../../../shared/components/ui-icon/ui-icon.component';

@Component({
  selector: 'app-timeline',
  imports: [DsSectionTitleComponent, GsapRevealDirective, UiIconComponent],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
})
export class TimelineComponent {
  readonly language = inject(LanguageService);
  readonly items = TIMELINE;
}
