import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';
import { UiIconComponent } from '../../../../shared/components/ui-icon/ui-icon.component';

@Component({
  selector: 'app-footer',
  imports: [UiIconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly language = inject(LanguageService);
}
