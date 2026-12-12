import { Component, HostListener, inject, signal } from '@angular/core';
import { LanguageService, PortfolioLanguage } from '../../../../core/services/language.service';
import { UiIconComponent } from '../../../../shared/components/ui-icon/ui-icon.component';

interface NavLink {
  key: string;
  fragment: string;
}

@Component({
  selector: 'app-header',
  imports: [UiIconComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly language = inject(LanguageService);
  readonly menuOpen = signal(false);
  /** Header transparent sur le hero, plein dès qu'on défile. */
  readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  readonly navLinks: NavLink[] = [
    { key: 'nav.home', fragment: 'accueil' },
    { key: 'nav.specialties', fragment: 'specialites' },
    { key: 'nav.skills', fragment: 'competences' },
    { key: 'nav.projects', fragment: 'projets' },
    { key: 'nav.experience', fragment: 'parcours' },
    { key: 'nav.cybersecurity', fragment: 'cybersecurite' },
    { key: 'nav.contact', fragment: 'contact' },
  ];

  setLanguage(language: PortfolioLanguage): void {
    this.language.setLanguage(language);
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
