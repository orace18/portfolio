import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';
import { UiIconComponent } from '../../../../shared/components/ui-icon/ui-icon.component';

@Component({
  selector: 'app-hero',
  imports: [UiIconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly language = inject(LanguageService);
}
