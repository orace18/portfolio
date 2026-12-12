import { SkillGroup } from '../models/skill-group.model';

export const SKILLS: SkillGroup[] = [
  { category: 'Backend', icon: 'server', skills: ['Java 17/21', 'Spring Boot 3', 'Spring Security', 'Node.js', 'NestJS', 'Python', 'FastAPI', 'Django'] },
  { category: 'Frontend et mobile', icon: 'smartphone', skills: ['Angular 17', 'TypeScript', 'HTML5/CSS3', 'Flutter', 'Dart', 'Java Android'] },
  { category: 'API et intégration', icon: 'plug', skills: ['REST APIs', 'JSON', 'Swagger/OpenAPI', 'JWT', 'WebClient Reactor', 'HMAC webhooks', 'Firebase Auth', 'FCM'] },
  { category: 'Données', icon: 'database', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'H2', 'JPA/Hibernate', 'TypeORM', 'Flyway', 'SQL', 'Cypher'] },
  { category: 'Qualité et livraison', icon: 'checklist', skills: ['JUnit 5', 'Mockito', 'Postman', 'Git', 'GitLab CI/CD', 'Docker', 'Docker Compose', 'Maven', 'Linux', 'Oracle Cloud'] },
  { category: 'Paiements et notifications', icon: 'bell', skills: ['Jawupay', 'FedaPay', 'Kkiapay', 'MTN Mobile Money', 'Moov Money', 'Route SMS', 'WhatsApp Business API'] },
];
