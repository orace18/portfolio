import { Injectable, signal } from '@angular/core';

export type PortfolioLanguage = 'en' | 'fr';

const COPY: Record<string, Record<PortfolioLanguage, string>> = {
  'nav.home': { en: 'Home', fr: 'Accueil' },
  'nav.specialties': { en: 'Specialties', fr: 'Spécialités' },
  'nav.skills': { en: 'Skills', fr: 'Compétences' },
  'nav.projects': { en: 'Projects', fr: 'Projets' },
  'nav.experience': { en: 'Experience', fr: 'Parcours' },
  'nav.contact': { en: 'Contact', fr: 'Contact' },
  'nav.contactMe': { en: 'Get in touch', fr: 'Me contacter' },
  'nav.email': { en: 'Send me an email', fr: 'M’envoyer un email' },
  'nav.location': { en: 'Pahou, Benin', fr: 'Pahou, Bénin' },
  'hero.eyebrow': { en: 'FULL STACK DEVELOPER · BENIN · WEST AFRICA', fr: 'DÉVELOPPEUR FULL STACK · BÉNIN · AFRIQUE DE L’OUEST' },
  'hero.role': { en: 'Full Stack Developer / Backend', fr: 'Développeur Full Stack / Backend' },
  'hero.intro': { en: 'I build robust APIs and mobile applications, with a focus on mobile payments (MTN MoMo, Moov Money) for West Africa. From product idea to production.', fr: 'Je conçois des APIs robustes et des applications mobiles, avec une expertise du paiement mobile (MTN MoMo, Moov Money) pour l’Afrique de l’Ouest. De l’idée à la mise en production.' },
  'hero.contact': { en: 'Get in touch', fr: 'Me contacter' },
  'hero.projects': { en: 'View my projects', fr: 'Voir mes projets' },
  'hero.backend': { en: 'API & Backend', fr: 'API & Backend' },
  'hero.mobile': { en: 'Mobile', fr: 'Mobile' },
  'hero.fintech': { en: 'Fintech', fr: 'Fintech' },
  'specialties.eyebrow': { en: 'From requirements to production', fr: 'Du besoin à la production' },
  'specialties.title': { en: 'What I do', fr: 'Mes spécialités' },
  'specialties.description': { en: 'I build useful digital products, from backend services to mobile experiences.', fr: 'Je construis des produits numériques utiles, du backend à l’expérience mobile.' },
  'specialties.backend.kicker': { en: 'ARCHITECTURE & SERVICES', fr: 'ARCHITECTURE & SERVICES' },
  'specialties.backend.title': { en: 'Backend and APIs', fr: 'Backend et API' },
  'specialties.backend.body': { en: 'Reliable services, clear APIs and architectures designed to grow with your product.', fr: 'Des services fiables, des APIs claires et des architectures prêtes à évoluer.' },
  'specialties.payments.kicker': { en: 'FINTECH & INTEGRATION', fr: 'FINTECH & INTÉGRATION' },
  'specialties.payments.title': { en: 'Mobile Money payments', fr: 'Paiements Mobile Money' },
  'specialties.payments.body': { en: 'Payment journeys built around local usage: MTN MoMo, Moov Money and payment providers.', fr: 'Des parcours de paiement adaptés aux usages locaux : MTN MoMo, Moov Money et agrégateurs.' },
  'specialties.mobile.kicker': { en: 'MOBILE PRODUCTS', fr: 'PRODUIT MOBILE' },
  'specialties.mobile.title': { en: 'Flutter applications', fr: 'Applications mobiles Flutter' },
  'specialties.mobile.body': { en: 'Fast, intuitive mobile apps, from the interface to production release.', fr: 'Des applications rapides et intuitives, de l’interface jusqu’à la mise en production.' },
  'specialties.aboutLabel': { en: 'About me', fr: 'À propos' },
  'specialties.about': { en: 'Based in Benin, I design web and mobile applications and the APIs behind them, from the initial idea to production. I like to understand the problem before writing the first line of code.', fr: 'Basé au Bénin, je conçois des applications web et mobiles et les APIs qui les font tourner, de l’idée jusqu’à la mise en production. J’aime comprendre le besoin avant d’écrire la première ligne de code.' },
  'specialties.aboutMore': { en: 'I work on mobility, commerce, events and messaging products. Flutter on mobile, Spring Boot, NestJS or FastAPI on the backend.', fr: 'Je travaille sur des produits de mobilité, commerce, événementiel et messagerie. Côté mobile avec Flutter, côté backend avec Spring Boot, NestJS ou FastAPI.' },
  'specialties.years': { en: 'About 3 years of experience', fr: 'Environ 3 ans d’expérience' },
  'specialties.benin': { en: 'Based in Benin', fr: 'Basé au Bénin' },
  'specialties.french': { en: 'French: native', fr: 'Français : langue maternelle' },
  'specialties.english': { en: 'English: technical documentation', fr: 'Anglais : documentation technique' },
  'skills.eyebrow': { en: 'My toolkit', fr: 'Mon environnement technique' },
  'skills.title': { en: 'Skills', fr: 'Compétences' },
  'skills.description': { en: 'A broad toolkit, from mobile to backend, with a focus on payments and digital services in West Africa.', fr: 'Un socle complet, du mobile au backend, avec une expertise des paiements et services numériques locaux.' },
  'skills.Backend': { en: 'Backend', fr: 'Backend' },
  'skills.Frontend et mobile': { en: 'Frontend and mobile', fr: 'Frontend et mobile' },
  'skills.API et intégration': { en: 'APIs and integrations', fr: 'API et intégration' },
  'skills.Données': { en: 'Data', fr: 'Données' },
  'skills.Qualité et livraison': { en: 'Quality and delivery', fr: 'Qualité et livraison' },
  'skills.Paiements et notifications': { en: 'Payments and notifications', fr: 'Paiements et notifications' },
  'projects.eyebrow': { en: 'Selected work', fr: 'Sélection de réalisations' },
  'projects.title': { en: 'Projects', fr: 'Projets' },
  'projects.description': { en: 'Applications and platforms built with teams moving digital services forward across West Africa.', fr: 'Des applications et plateformes développées avec des équipes qui font avancer les usages numériques en Afrique de l’Ouest.' },
  'projects.googlePlay': { en: 'View on Google Play', fr: 'Voir sur Google Play' },
  'projects.product': { en: 'View product', fr: 'Découvrir le produit' },
  'projects.kalltake.category': { en: 'Mobility · Payments', fr: 'Mobilité · Paiements' },
  'projects.kalltake.description': { en: 'A platform connecting passengers with Zem motorcycle taxi drivers, including driver management, referrals and MTN/Moov payment integrations.', fr: 'Une plateforme de mobilité avec gestion des conducteurs, parrainage et paiements MTN MoMo et Moov Money.' },
  'projects.kimo.category': { en: 'Real estate · Mobile', fr: 'Immobilier · Mobile' },
  'projects.kimo.description': { en: 'A home rental app built with Flutter, covering property search, listing details and online booking.', fr: 'Une application de location de maisons avec recherche, consultation des annonces et réservation.' },
  'projects.club.category': { en: 'Services · Backend', fr: 'Services · Backend' },
  'projects.club.description': { en: 'A digital services platform with memberships, commissions, events and payment integrations.', fr: 'Une plateforme digitale avec adhésions, commissions, événements et intégrations de paiement.' },
  'projects.eranouClient.category': { en: 'Commerce · Flutter', fr: 'Commerce · Flutter' },
  'projects.eranouClient.description': { en: 'A Flutter shopping app for customers to browse products, place orders and pay locally.', fr: 'Une application Flutter pour découvrir un catalogue, passer commande et payer par Mobile Money.' },
  'projects.eranouMerchant.category': { en: 'Commerce · Flutter', fr: 'Commerce · Flutter' },
  'projects.eranouMerchant.description': { en: 'A Flutter app for merchants to manage products and track customer orders.', fr: 'Une application Flutter dédiée aux marchands pour gérer les produits et suivre les commandes.' },
  'projects.tondi.category': { en: 'Android · Java', fr: 'Android · Java' },
  'projects.tondi.description': { en: 'A native Android app developed in Java, connected to REST APIs and available on Google Play.', fr: 'Une application Android native en Java, connectée à des APIs REST et publiée sur Google Play.' },
  'projects.more': { en: 'More projects and contributions', fr: 'Autres projets et contributions' },
  'projects.loading': { en: 'Loading projects…', fr: 'Chargement des projets…' },
  'projects.failed': { en: 'More projects are unavailable right now.', fr: 'Les autres projets ne sont pas disponibles pour le moment.' },
  'projects.empty': { en: 'There are no other projects to show.', fr: 'Aucun autre projet à afficher.' },
  'projects.details': { en: 'View details', fr: 'Voir les détails' },
  'experience.eyebrow': { en: 'Career and education', fr: 'Expérience professionnelle' },
  'experience.title': { en: 'Experience', fr: 'Parcours' },
  'experience.description': { en: 'A steady progression across mobile development and backend engineering.', fr: 'Une progression continue entre développement mobile et backend.' },
  'experience.education': { en: 'Education', fr: 'Formation' },
  'contact.eyebrow': { en: 'Let’s talk', fr: 'On échange ?' },
  'contact.title': { en: 'Contact', fr: 'Contact' },
  'contact.description': { en: 'Have a project idea, an opportunity or a technical question? Send me a message and I’ll get back to you.', fr: 'Une idée de projet, une opportunité ou une question technique ? Écrivez-moi, je vous répondrai rapidement.' },
  'contact.download': { en: 'Download English CV', fr: 'Télécharger le CV en anglais' },
  'contact.email': { en: 'Email', fr: 'Email' },
  'contact.phone': { en: 'Phone', fr: 'Téléphone' },
  'contact.call': { en: 'Call', fr: 'Appel' },
  'contact.whatsapp': { en: 'WhatsApp', fr: 'WhatsApp' },
  'contact.github': { en: 'GitHub', fr: 'GitHub' },
  'contact.linkedin': { en: 'LinkedIn', fr: 'LinkedIn' },
  'footer.note': { en: 'Useful digital products,\nbuilt to last.', fr: 'Des produits numériques utiles,\nconstruits pour durer.' },
  'footer.top': { en: 'Back to top', fr: 'Retour en haut' },
  'footer.location': { en: 'Benin · West Africa', fr: 'Bénin · Afrique de l’Ouest' },
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly language = signal<PortfolioLanguage>(this.readSavedLanguage());

  constructor() {
    this.updateDocumentLanguage(this.language());
  }

  t(key: string): string {
    return COPY[key]?.[this.language()] ?? key;
  }

  setLanguage(language: PortfolioLanguage): void {
    this.language.set(language);
    this.updateDocumentLanguage(language);
    try {
      localStorage.setItem('portfolio-language', language);
    } catch {
      // Language selection remains usable when browser storage is disabled.
    }
  }

  private updateDocumentLanguage(language: PortfolioLanguage): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.title = language === 'en' ? 'Orace EDJO | Full Stack & Backend Developer in Benin' : 'Orace EDJO — Développeur Full Stack | Bénin';
      document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'en'
        ? 'Orace EDJO is a Full Stack and Backend Developer in Benin, specializing in mobile payments (MTN MoMo, Moov Money), Flutter apps and backend APIs for West Africa.'
        : 'Orace EDJO, développeur Full Stack au Bénin, spécialiste du paiement mobile (MTN MoMo, Moov Money) et des applications mobiles et APIs pour l’Afrique de l’Ouest.');
      document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_US' : 'fr_FR');
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', language === 'en' ? 'Orace EDJO | Full Stack & Backend Developer' : 'Orace EDJO — Développeur Full Stack');
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', language === 'en'
        ? 'About 3 years building web and mobile products, backend APIs and mobile payment integrations for West Africa.'
        : 'Environ 3 ans de développement web, mobile et backend, avec une spécialité en paiement mobile en Afrique de l’Ouest.');
      document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', language === 'en' ? 'Orace EDJO | Full Stack Developer' : 'Orace EDJO — Développeur Full Stack');
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', language === 'en'
        ? 'Full Stack and Backend Developer in Benin, specializing in mobile payments, Flutter apps and APIs.'
        : 'Développeur Full Stack au Bénin, spécialiste du paiement mobile, des applications Flutter et des APIs.');
    }
  }

  private readSavedLanguage(): PortfolioLanguage {
    try {
      return localStorage.getItem('portfolio-language') === 'fr' ? 'fr' : 'en';
    } catch {
      return 'en';
    }
  }
}
