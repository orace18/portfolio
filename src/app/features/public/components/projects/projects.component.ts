import { Component, computed, inject, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { ProjectService } from '../../../../core/services/project.service';
import { Project } from '../../../../core/models/project.model';
import { ProjectDetailComponent } from '../project-detail/project-detail.component';
import { coverImageUrl } from '../../../../core/utils/cover-image-url';
import { DsCardComponent, DsSectionTitleComponent } from '../../../../shared/design-system/ds-components';
import { LanguageService } from '../../../../core/services/language.service';
import { GsapRevealDirective } from '../../../../shared/directives/gsap-reveal.directive';
import { UiIconComponent } from '../../../../shared/components/ui-icon/ui-icon.component';
import { TechBadgeComponent } from '../../../../shared/components/tech-badge/tech-badge.component';

interface FeaturedProject {
  name: string;
  company: string;
  category: string;
  description: string;
  href: string;
  hrefLabel: string;
  icon: string;
}

@Component({
  selector: 'app-projects',
  imports: [ProjectDetailComponent, DsCardComponent, DsSectionTitleComponent, GsapRevealDirective, UiIconComponent, TechBadgeComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  private readonly projectService = inject(ProjectService);
  readonly language = inject(LanguageService);

  readonly selectedProject = signal<Project | null>(null);
  readonly extraProjects = signal<Project[] | null>(null);
  readonly extraProjectsLoading = signal(false);
  readonly extraProjectsFailed = signal(false);

  readonly coverImageUrl = coverImageUrl;

  readonly featuredProjects: FeaturedProject[] = [
    { name: 'KallTake', company: 'WonderTeck', category: 'projects.kalltake.category', description: 'projects.kalltake.description', href: 'https://play.google.com/store/apps/details?id=com.wonderteck.zpickup', hrefLabel: 'projects.googlePlay', icon: 'motorcycle' },
    { name: 'Kimo', company: 'Cibe Africa', category: 'projects.kimo.category', description: 'projects.kimo.description', href: 'https://play.google.com/store/apps/details?id=com.kimo', hrefLabel: 'projects.googlePlay', icon: 'home' },
    { name: 'Club Chrétien', company: 'HE System', category: 'projects.club.category', description: 'projects.club.description', href: 'https://play.google.com/store/apps/details?id=org.clubchretien', hrefLabel: 'projects.googlePlay', icon: 'users' },
    { name: 'Eranou Client', company: 'VallisTech', category: 'projects.eranouClient.category', description: 'projects.eranouClient.description', href: 'https://play.google.com/store/apps/details?id=tech.vallis.eranou', hrefLabel: 'projects.googlePlay', icon: 'shopping-bag' },
    { name: 'Eranou Marchand', company: 'VallisTech', category: 'projects.eranouMerchant.category', description: 'projects.eranouMerchant.description', href: 'https://play.google.com/store/apps/details?id=net.eranou.marchand', hrefLabel: 'projects.googlePlay', icon: 'store' },
    { name: 'Tondi', company: 'SICMa & Associés', category: 'projects.tondi.category', description: 'projects.tondi.description', href: 'https://sicmagroup.com/produits/tondi', hrefLabel: 'projects.product', icon: 'bus' },
  ];

  readonly otherProjects = computed(() => {
    const featured = ['kalltake', 'kimo', 'clubchretien', 'eranou', 'tondi'];
    return (this.extraProjects() ?? []).filter((project) => {
      const normalized = project.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
      return !featured.some((name) => normalized.startsWith(name));
    });
  });

  private extraProjectsRequested = false;

  onOtherProjectsToggle(event: Event): void {
    if (!(event.currentTarget as HTMLDetailsElement).open || this.extraProjectsRequested) return;
    this.extraProjectsRequested = true;
    this.extraProjectsLoading.set(true);
    this.projectService.getVisibleProjects().pipe(catchError(() => {
      this.extraProjectsFailed.set(true);
      return of([]);
    })).subscribe((projects) => {
      this.extraProjects.set(projects);
      this.extraProjectsLoading.set(false);
    });
  }

  openProject(project: Project): void {
    this.selectedProject.set(project);
  }

  closeProject(): void {
    this.selectedProject.set(null);
  }
}
