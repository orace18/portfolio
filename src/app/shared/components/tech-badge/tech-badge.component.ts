import { Component, Input } from '@angular/core';
import { techIconFor } from '../../../core/data/tech-icons.data';
import { UiIconComponent } from '../ui-icon/ui-icon.component';

@Component({
  selector: 'app-tech-badge',
  imports: [UiIconComponent],
  templateUrl: './tech-badge.component.html',
  styleUrl: './tech-badge.component.scss',
})
export class TechBadgeComponent {
  @Input({ required: true }) name!: string;

  get iconUrl(): string | null {
    return techIconFor(this.name);
  }

  get fallbackIcon(): string {
    if (/money|payment|jawupay|fedapay|kkiapay/i.test(this.name)) return 'wallet';
    if (/database|postgres|mysql|mongo|neo4j|sql|cypher|hibernate|typeorm|flyway|h2/i.test(this.name)) return 'database';
    if (/api|json|jwt|webhook|auth|swagger|webclient|reactor/i.test(this.name)) return 'plug';
    if (/notification|sms|whatsapp|fcm/i.test(this.name)) return 'bell';
    if (/test|mockito|junit|postman|git|docker|maven|linux|cloud|ci\/cd/i.test(this.name)) return 'checklist';
    if (/angular|flutter|dart|android|mobile/i.test(this.name)) return 'smartphone';
    return 'code';
  }
}
