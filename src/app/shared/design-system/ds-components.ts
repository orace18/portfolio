import { Component, Input } from '@angular/core';
import { UiIconComponent } from '../components/ui-icon/ui-icon.component';

@Component({
  selector: 'ds-button',
  standalone: true,
  template: '<button type="button" class="ds-button" [class.ds-button--secondary]="variant === \'secondary\'" [class.ds-button--yellow]="variant === \'yellow\'" [class.ds-button--cyan]="variant === \'cyan\'" [class.ds-button--light]="variant === \'light\'"><ng-content /></button>',
})
export class DsButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'yellow' | 'cyan' | 'light' = 'primary';
}

@Component({
  selector: 'ds-card',
  standalone: true,
  template: '<article class="ds-card" [class.ds-card--blue]="variant === \'blue\'"><ng-content /></article>',
})
export class DsCardComponent {
  @Input() variant: 'default' | 'blue' = 'default';
}

@Component({ selector: 'ds-pill', standalone: true, template: '<span class="ds-pill"><span class="ds-pill__dot" aria-hidden="true"></span><ng-content /></span>' })
export class DsPillComponent {}

@Component({
  selector: 'ds-section-title',
  standalone: true,
  imports: [UiIconComponent],
  template: '<header class="ds-section-heading" [class.ds-section-heading--light]="variant === \'light\'"><span class="ds-section-heading__number">{{ number }}</span><div><span class="ds-eyebrow">{{ eyebrow }}</span><h2>{{ title }}</h2><p>{{ description }}</p></div>@if (icon) { <span class="ds-section-heading__icon"><app-ui-icon [name]="icon" [size]="23" /></span> }</header>',
})
export class DsSectionTitleComponent {
  @Input() number = '';
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() description = '';
  @Input() variant: 'default' | 'light' = 'default';
  @Input() icon = '';
}

@Component({
  selector: 'ds-header',
  standalone: true,
  imports: [UiIconComponent],
  template: `<header class="ds-header"><a class="ds-brand" href="#top" aria-label="Orace EDJO, accueil"><span class="ds-brand__mark">OE</span><span class="ds-brand__name">ORACE <b>EDJO</b><small>FULL STACK DEVELOPER</small></span></a><nav aria-label="Navigation principale"><a href="#specialites">Expertise</a><a href="#competences">Compétences</a><a href="#projets">Projets</a><a href="#contact">Contact</a></nav><a class="ds-header__cta" href="#contact">Parlons de votre projet <app-ui-icon name="arrow-up-right" [size]="16" /></a></header>`,
})
export class DsHeaderComponent {}

@Component({
  selector: 'ds-footer',
  standalone: true,
  imports: [UiIconComponent],
  template: `<footer class="ds-footer"><div class="ds-footer__top"><a class="ds-brand ds-brand--footer" href="#top"><span class="ds-brand__mark">OE</span><span class="ds-brand__name">ORACE <b>EDJO</b><small>FULL STACK DEVELOPER</small></span></a><p>Des produits numériques utiles,<br>construits pour durer.</p><a class="ds-footer__back" href="#top">Retour en haut <app-ui-icon name="arrow-up" [size]="15" /></a></div><div class="ds-footer__bottom"><span>© 2026 Orace EDJO. Tous droits réservés.</span><span>Bénin · Afrique de l’Ouest</span></div></footer>`,
})
export class DsFooterComponent {}
