import { Injectable, signal } from '@angular/core';

export type PortfolioLanguage = 'en' | 'fr';

const COPY: Record<string, Record<PortfolioLanguage, string>> = {
  'nav.home': { en: 'Home', fr: 'Accueil' },
  'nav.specialties': { en: 'Specialties', fr: 'Spécialités' },
  'nav.skills': { en: 'Skills', fr: 'Compétences' },
  'nav.projects': { en: 'Projects', fr: 'Projets' },
  'nav.experience': { en: 'Experience', fr: 'Parcours' },
  'nav.cybersecurity': { en: 'Cybersecurity', fr: 'Cybersécurité' },
  'nav.contact': { en: 'Contact', fr: 'Contact' },
  'nav.contactMe': { en: 'Get in touch', fr: 'Me contacter' },
  'nav.email': { en: 'Send me an email', fr: 'M’envoyer un email' },
  'nav.location': { en: 'Pahou, Benin', fr: 'Pahou, Bénin' },
  'hero.eyebrow': { en: 'FULL STACK DEVELOPER · BENIN · WEST AFRICA', fr: 'DÉVELOPPEUR FULL STACK · BÉNIN · AFRIQUE DE L’OUEST' },
  'hero.role': { en: 'Full Stack Developer / Backend · Electrical Technician', fr: 'Développeur Full Stack / Backend · Électrotechnicien' },
  'hero.intro': { en: 'I build robust APIs and mobile apps for West Africa, and work on industrial electrical installations, embedded systems and IoT solutions.', fr: 'Je développe des APIs et applications mobiles pour l’Afrique de l’Ouest, et réalise des installations électriques industrielles ainsi que des systèmes embarqués et IoT.' },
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
  'specialties.electrical.kicker': { en: 'ELECTRICAL & CONNECTED SYSTEMS', fr: 'ÉLECTROTECHNIQUE & SYSTÈMES CONNECTÉS' },
  'specialties.electrical.title': { en: 'Industrial electrical, embedded systems and IoT', fr: 'Électrotechnique, systèmes embarqués et IoT' },
  'specialties.electrical.body': { en: 'Industrial electrical installations, embedded system design and connected solutions for real-world needs.', fr: 'Installations électriques industrielles, conception de systèmes embarqués et solutions connectées adaptées aux besoins du terrain.' },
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
  'projects.databaseList': { en: 'Projects loaded from the database', fr: 'Projets chargés depuis la base de données' },
  'projects.projectBadge': { en: 'PROJECT', fr: 'PROJET' },
  'projects.flipToBack': { en: 'Turn card over', fr: 'Retourner la carte' },
  'projects.flipToFront': { en: 'Show front side', fr: 'Voir le recto' },
  'projects.projectLinks': { en: 'Project links', fr: 'Liens du projet' },
  'projects.badgeInteraction': { en: 'Drag this project badge to swing, tilt and stretch it, then release', fr: 'Glisse ce badge projet pour le balancer, l’incliner et l’étirer, puis relâche' },
  'projects.googlePlay': { en: 'View on Google Play', fr: 'Voir sur Google Play' },
  'projects.product': { en: 'View product', fr: 'Découvrir le produit' },
  'projects.kalltake.category': { en: 'Mobility · Payments', fr: 'Mobilité · Paiements' },
  'projects.kalltake.description': { en: 'A mobility platform connecting passengers with Zem motorcycle taxi drivers, with fare negotiation. I built the NestJS backend, including driver management and MTN/Moov payments.', fr: 'Une plateforme reliant passagers et conducteurs de Zem, avec négociation du prix. Développement du backend NestJS, de la gestion des conducteurs et des paiements MTN/Moov.' },
  'projects.kimo.category': { en: 'Real estate · Mobile', fr: 'Immobilier · Mobile' },
  'projects.kimo.description': { en: 'A mobile app whose Flutter and Dart frontend I developed.', fr: 'Développement du frontend mobile de l’application avec Flutter et Dart.' },
  'projects.club.category': { en: 'Services · Backend', fr: 'Services · Backend' },
  'projects.club.description': { en: 'A digital services platform with memberships, commissions, events and payment integrations.', fr: 'Une plateforme digitale avec adhésions, commissions, événements et intégrations de paiement.' },
  'projects.eranouClient.category': { en: 'Commerce · Flutter', fr: 'Commerce · Flutter' },
  'projects.eranouClient.description': { en: 'A Flutter mobile app for customers.', fr: 'Une application mobile Flutter destinée aux clients.' },
  'projects.eranouMerchant.category': { en: 'Commerce · Flutter', fr: 'Commerce · Flutter' },
  'projects.eranouMerchant.description': { en: 'A Flutter mobile app for merchants.', fr: 'Une application mobile Flutter destinée aux marchands.' },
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
  'cybersecurity.eyebrow': { en: 'A field in progress', fr: 'Un domaine en construction' },
  'cybersecurity.title': { en: 'Cybersecurity', fr: 'Cybersécurité' },
  'cybersecurity.description': { en: 'A dedicated space for my cybersecurity learning, skills and projects.', fr: 'Un espace dédié à mon apprentissage, mes compétences et mes projets en cybersécurité.' },
  'cybersecurity.status': { en: 'Section in preparation', fr: 'Section en préparation' },
  'cybersecurity.note': { en: 'This section will be expanded as I develop and document work in this field.', fr: 'Cette rubrique sera complétée au fur et à mesure de mon apprentissage et de mes réalisations dans ce domaine.' },
  'contact.eyebrow': { en: 'Let’s talk', fr: 'On échange ?' },
  'contact.title': { en: 'Contact', fr: 'Contact' },
  'contact.description': { en: 'Have a project idea, an opportunity or a technical question? Send me a message and I’ll get back to you.', fr: 'Une idée de projet, une opportunité ou une question technique ? Écrivez-moi, je vous répondrai rapidement.' },
  'contact.download': { en: 'Download English CV', fr: 'Télécharger le CV en anglais' },
  'contact.downloadFr': { en: 'Download French CV', fr: 'Télécharger le CV en français' },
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
        ? 'Orace EDJO is a Full Stack Developer and Electrical Technician in Benin, working on APIs, mobile payments, industrial electrical installations, embedded systems and IoT.'
        : 'Orace EDJO, développeur Full Stack et électrotechnicien au Bénin. APIs, paiements mobiles, installations industrielles, systèmes embarqués et IoT.');
      document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_US' : 'fr_FR');
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', language === 'en' ? 'Orace EDJO | Full Stack & Backend Developer' : 'Orace EDJO — Développeur Full Stack');
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', language === 'en'
        ? 'Full Stack development, industrial electrical installations, embedded systems and IoT in Benin and West Africa.'
        : 'Développement Full Stack, installations électriques industrielles, systèmes embarqués et IoT au Bénin et en Afrique de l’Ouest.');
      document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', language === 'en' ? 'Orace EDJO | Full Stack Developer' : 'Orace EDJO — Développeur Full Stack');
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', language === 'en'
        ? 'Full Stack Developer and Electrical Technician in Benin, working across mobile payments, industrial installations, embedded systems and IoT.'
        : 'Développeur Full Stack et électrotechnicien au Bénin, spécialisé en paiements mobiles, installations industrielles, systèmes embarqués et IoT.');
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
