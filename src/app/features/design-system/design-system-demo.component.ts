import { Component, ViewEncapsulation } from '@angular/core';
import {
  DsButtonComponent,
  DsCardComponent,
  DsFooterComponent,
  DsHeaderComponent,
  DsPillComponent,
  DsSectionTitleComponent,
} from '../../shared/design-system/ds-components';

@Component({
  selector: 'app-design-system-demo',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [DsButtonComponent, DsCardComponent, DsFooterComponent, DsHeaderComponent, DsPillComponent, DsSectionTitleComponent],
  template: `
    <div class="ds-demo" id="top">
      <ds-header />
      <main>
        <section class="ds-hero" aria-labelledby="demo-title">
          <div class="ds-hero__copy">
            <ds-pill>Disponible immédiatement</ds-pill>
            <h1 id="demo-title">Orace <span>EDJO</span></h1>
            <p class="ds-hero__role">Développeur Full Stack <i>/</i> Backend</p>
            <p class="ds-hero__intro">Je conçois des APIs robustes et des applications mobiles, avec une expertise du paiement mobile en Afrique de l’Ouest.</p>
            <div class="ds-hero__actions"><a class="ds-button ds-button--yellow" href="#contact">Me contacter <span>↗</span></a><a class="ds-button ds-button--cyan" href="#projets">Voir mes projets <span>↓</span></a></div>
            <div class="ds-hero__meta"><span>01° 53′ N</span><span>Cotonou, Bénin</span><span>Mobile · Backend · Paiement</span></div>
          </div>
          <div class="ds-hero__visual" aria-hidden="true"><div class="ds-visual-orbit ds-visual-orbit--one"></div><div class="ds-visual-orbit ds-visual-orbit--two"></div><div class="ds-visual-monogram">OE<span>.</span></div><div class="ds-visual-chip ds-visual-chip--top">PAYMENTS <b>↗</b></div><div class="ds-visual-chip ds-visual-chip--bottom"><span>API</span> BUILDER<br><small>WEST AFRICA</small></div><span class="ds-visual-index">BKO / 06</span></div>
        </section>

        <section class="ds-demo-section" id="specialites">
          <ds-section-title number="01" eyebrow="Ce que je fais" title="Spécialités" description="Du premier endpoint à l’expérience mobile complète, je transforme les besoins en produits fiables." />
          <div class="ds-specialties">
            <ds-card><span class="ds-card__eyebrow">01 · ARCHITECTURE</span><span class="ds-card__icon">⌘</span><h3>Backend<br>et API</h3><p>Des services solides, documentés et conçus pour évoluer avec votre produit.</p><a href="#projets">Découvrir <span>↗</span></a></ds-card>
            <ds-card variant="blue"><span class="ds-card__eyebrow">02 · FINTECH</span><span class="ds-card__icon">₿</span><h3>Paiements<br>Mobile Money</h3><p>Des intégrations de paiement adaptées aux usages en Afrique de l’Ouest.</p><a href="#projets">Découvrir <span>↗</span></a></ds-card>
            <ds-card><span class="ds-card__eyebrow">03 · MOBILE</span><span class="ds-card__icon">▣</span><h3>Applications<br>Flutter</h3><p>Des applications performantes, simples à utiliser et prêtes pour la production.</p><a href="#projets">Découvrir <span>↗</span></a></ds-card>
          </div>
        </section>

        <section class="ds-demo-section ds-component-section">
          <ds-section-title number="02" eyebrow="Fondations visuelles" title="Le système, en bref" description="Une palette nette et une typographie Montserrat pour une interface accessible et reconnaissable." />
          <div class="ds-components-grid">
            <ds-card><span class="ds-sample-label">COULEURS</span><div class="ds-swatches"><div><i class="ds-swatch ds-swatch--blue"></i><span>Bleu profond<small>#2C4E8F</small></span></div><div><i class="ds-swatch ds-swatch--cyan"></i><span>Cyan<small>#2BB8D3</small></span></div><div><i class="ds-swatch ds-swatch--yellow"></i><span>Jaune<small>#FFC914</small></span></div><div><i class="ds-swatch ds-swatch--ink"></i><span>Encre<small>#152440</small></span></div></div></ds-card>
            <ds-card><span class="ds-sample-label">TYPOGRAPHIE · MONTSERRAT</span><h3 class="ds-type-sample">Clair, direct,<br><em>essentiel.</em></h3><p>Une hiérarchie forte, des titres compacts et des paragraphes confortables.</p></ds-card>
            <ds-card><span class="ds-sample-label">COMPOSANTS</span><div class="ds-sample-buttons"><ds-button variant="yellow">Me contacter <span>↗</span></ds-button><ds-button>Voir mes projets <span>→</span></ds-button><ds-button variant="secondary">En savoir plus</ds-button></div><ds-pill>Disponible immédiatement</ds-pill></ds-card>
          </div>
        </section>
        <section class="ds-demo-end" id="contact"><span>À PROPOS DU DESIGN SYSTEM</span><p>Les composants ci-dessus formeront la base visuelle des sections du portfolio.</p></section>
      </main>
      <ds-footer />
      <span class="ds-demo-badge">PAGE DE DÉMO <b>·</b> /design-system</span>
    </div>
  `,
  styleUrl: './design-system-demo.component.scss',
})
export class DesignSystemDemoComponent {}
