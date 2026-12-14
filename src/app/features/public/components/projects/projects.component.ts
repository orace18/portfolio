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

interface BadgeMotion {
  x: number;
  y: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  velocityX: number;
  velocityY: number;
  token: number;
  tween?: { kill: () => void };
}

interface BadgeDrag {
  wrapper: HTMLElement;
  handle: HTMLButtonElement;
  state: BadgeMotion;
  pointerId: number;
  startX: number;
  startY: number;
  lastTime: number;
  moved: boolean;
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
  private readonly badgeMotions = new WeakMap<HTMLElement, BadgeMotion>();
  private readonly activeBadgeDrags = new Map<number, BadgeDrag>();
  private readonly suppressBadgeClick = new WeakSet<HTMLButtonElement>();

  startBadgeDrag(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const handle = event.currentTarget as HTMLButtonElement;
    const wrapper = handle.closest('.project-lanyard') as HTMLElement | null;
    if (!wrapper) return;

    const state = this.badgeMotion(wrapper);
    state.tween?.kill();
    state.tween = undefined;
    state.token++;
    wrapper.querySelector('.project-card--other')?.classList.add('project-card--moving');
    this.activeBadgeDrags.set(event.pointerId, {
      wrapper,
      handle,
      state,
      pointerId: event.pointerId,
      startX: event.clientX - state.x,
      startY: event.clientY - state.y,
      lastTime: performance.now(),
      moved: false,
    });

    try {
      handle.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture may be unavailable in older embedded browsers.
    }
  }

  moveBadgeDrag(event: PointerEvent): void {
    const drag = this.activeBadgeDrags.get(event.pointerId);
    if (!drag) return;

    const now = performance.now();
    const elapsed = Math.max(1, now - drag.lastTime);
    const { state } = drag;
    const x = this.clamp(event.clientX - drag.startX, -220, 220);
    const y = this.clamp(event.clientY - drag.startY, -90, 190);
    state.velocityX = (x - state.x) / elapsed;
    state.velocityY = (y - state.y) / elapsed;
    state.x = x;
    state.y = y;
    state.rotationX = this.clamp(-y * 0.09, -18, 18);
    state.rotationY = this.clamp(x * 0.16, -32, 32);
    state.rotationZ = this.clamp(x * 0.12 + state.velocityX * 4, -22, 22);
    drag.lastTime = now;
    drag.moved ||= Math.abs(x) + Math.abs(y) > 4;
    this.renderBadgePose(drag.wrapper, state);
    event.preventDefault();
  }

  releaseBadgeDrag(event: PointerEvent): void {
    const drag = this.activeBadgeDrags.get(event.pointerId);
    if (!drag) return;
    this.activeBadgeDrags.delete(event.pointerId);

    try {
      if (drag.handle.hasPointerCapture(event.pointerId)) drag.handle.releasePointerCapture(event.pointerId);
    } catch {
      // The browser may already have released the pointer capture.
    }

    if (!drag.moved) {
      drag.wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
      return;
    }
    this.suppressBadgeClick.add(drag.handle);
    this.releaseBadge(drag.wrapper, drag.state);
  }

  swingBadge(event: MouseEvent): void {
    const handle = event.currentTarget as HTMLButtonElement;
    if (this.suppressBadgeClick.has(handle)) {
      this.suppressBadgeClick.delete(handle);
      event.preventDefault();
      return;
    }
    const wrapper = handle.closest('.project-lanyard') as HTMLElement | null;
    if (!wrapper) return;
    const state = this.badgeMotion(wrapper);
    state.tween?.kill();
    state.velocityX = 0.48;
    state.velocityY = 0.28;
    wrapper.querySelector('.project-card--other')?.classList.add('project-card--moving');
    this.releaseBadge(wrapper, state);
  }

  private badgeMotion(wrapper: HTMLElement): BadgeMotion {
    let state = this.badgeMotions.get(wrapper);
    if (!state) {
      state = { x: 0, y: 0, rotationX: 0, rotationY: 0, rotationZ: 0, velocityX: 0, velocityY: 0, token: 0 };
      this.badgeMotions.set(wrapper, state);
    }
    return state;
  }

  private releaseBadge(wrapper: HTMLElement, state: BadgeMotion): void {
    const token = ++state.token;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.x = state.y = state.rotationX = state.rotationY = state.rotationZ = 0;
      this.renderBadgePose(wrapper, state);
      wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
      return;
    }
    const kickX = this.clamp(state.velocityX * 105, -145, 145);
    const kickY = this.clamp(Math.abs(state.velocityY) * 70, 0, 65);
    const kickRotation = this.clamp(state.rotationZ + state.velocityX * 32, -25, 25);
    const kickTurn = this.clamp(state.rotationY + state.velocityX * 42, -36, 36);

    void import('gsap').then(({ gsap }) => {
      if (token !== state.token) return;
      const timeline = gsap.timeline({ onComplete: () => {
        state.tween = undefined;
        this.renderBadgePose(wrapper, state);
        wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
      } });
      state.tween = timeline;
      timeline.to(state, {
        x: this.clamp(state.x + kickX, -240, 240),
        y: this.clamp(state.y + kickY, -90, 210),
        rotationZ: kickRotation,
        rotationY: kickTurn,
        duration: 0.2,
        ease: 'power2.out',
        onUpdate: () => this.renderBadgePose(wrapper, state),
      });
      timeline.to(state, {
        x: 0,
        y: 0,
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        duration: 1.45,
        ease: 'elastic.out(1, 0.34)',
        onUpdate: () => this.renderBadgePose(wrapper, state),
      });
    }).catch(() => {
      state.x = state.y = state.rotationX = state.rotationY = state.rotationZ = 0;
      this.renderBadgePose(wrapper, state);
      wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
    });
  }

  private renderBadgePose(wrapper: HTMLElement, state: BadgeMotion): void {
    const card = wrapper.querySelector('.project-card--other') as HTMLElement | null;
    const cord = wrapper.querySelector('.project-lanyard__cord') as HTMLElement | null;
    const clip = wrapper.querySelector('.project-lanyard__clip') as HTMLElement | null;
    if (!card || !cord || !clip) return;

    card.style.setProperty('--badge-x', `${state.x}px`);
    card.style.setProperty('--badge-y', `${state.y}px`);
    card.style.setProperty('--badge-rotate-x', `${state.rotationX}deg`);
    card.style.setProperty('--badge-rotate-y', `${state.rotationY}deg`);
    card.style.setProperty('--badge-rotate-z', `${state.rotationZ}deg`);
    clip.style.setProperty('--badge-x', `${state.x}px`);
    clip.style.setProperty('--badge-y', `${state.y}px`);
    clip.style.setProperty('--badge-rotate-z', `${state.rotationZ}deg`);

    const verticalReach = Math.max(22, 34 + state.y);
    cord.style.height = `${Math.hypot(state.x, verticalReach)}px`;
    cord.style.transform = `translateX(-50%) rotate(${Math.atan2(state.x, verticalReach) * (180 / Math.PI)}deg)`;
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }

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
