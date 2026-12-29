import { Component, inject } from '@angular/core';
import { DsCardComponent, DsPillComponent, DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { UiIconComponent } from '../../../../shared/components/ui-icon/ui-icon.component';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-cybersecurity',
  imports: [DsCardComponent, DsPillComponent, DsSectionTitleComponent, UiIconComponent],
  templateUrl: './cybersecurity.component.html',
  styleUrl: './cybersecurity.component.scss',
})
export class CybersecurityComponent {
  readonly language = inject(LanguageService);
}
