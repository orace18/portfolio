import { Component, OnInit, computed, inject, signal } from '@angular/core';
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
  handle: HTMLElement;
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
export class ProjectsComponent implements OnInit {
  private readonly projectService = inject(ProjectService);
  readonly language = inject(LanguageService);

  readonly selectedProject = signal<Project | null>(null);
  readonly flippedProjectIds = signal<ReadonlySet<string>>(new Set());
  readonly extraProjects = signal<Project[] | null>(null);
  readonly extraProjectsLoading = signal(false);
  readonly extraProjectsFailed = signal(false);

  readonly coverImageUrl = coverImageUrl;

  toggleProjectFace(projectId: string): void {
    this.flippedProjectIds.update((current) => {
      const next = new Set(current);
      if (next.has(projectId)) next.delete(projectId);
      else next.add(projectId);
      return next;
    });
  }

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
  private readonly suppressBadgeClick = new WeakSet<HTMLElement>();

  ngOnInit(): void {
    this.loadOtherProjects();
  }

  startBadgeDrag(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    if ((event.target as HTMLElement).closest('button, a, input, textarea, select')) return;

    const handle = event.currentTarget as HTMLElement;
    const wrapper = handle.closest('.project-lanyard') as HTMLElement | null;
    if (!wrapper) return;

    const state = this.badgeMotion(wrapper);
    state.tween?.kill();
    state.tween = undefined;
    state.token++;
    wrapper.classList.add('project-lanyard--moving');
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
    const x = this.clamp(event.clientX - drag.startX, -110, 110);
    const y = this.clamp(event.clientY - drag.startY, -25, 110);
    state.velocityX = (x - state.x) / elapsed;
    state.velocityY = (y - state.y) / elapsed;
    state.x = x;
    state.y = y;
    state.rotationX = this.clamp(-y * 0.035, -6, 6);
    state.rotationY = this.clamp(x * 0.05, -10, 10);
    state.rotationZ = this.clamp(x * 0.07 + state.velocityX * 2, -12, 12);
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
      drag.wrapper.classList.remove('project-lanyard--moving');
      drag.wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
      return;
    }
    this.suppressBadgeClick.add(drag.handle);
    this.releaseBadge(drag.wrapper, drag.state);
  }

  swingBadge(event: MouseEvent | KeyboardEvent): void {
    if ((event.target as HTMLElement).closest('button, a, input, textarea, select')) return;

    const handle = event.currentTarget as HTMLElement;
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
    wrapper.classList.add('project-lanyard--moving');
    wrapper.querySelector('.project-card--other')?.classList.add('project-card--moving');
    this.releaseBadge(wrapper, state);
  }

  onBadgeKeydown(event: KeyboardEvent): void {
    if ((event.target as HTMLElement).closest('button, a, input, textarea, select')) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.swingBadge(event);
      return;
    }
    const movement: Record<string, [number, number]> = {
      ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -12], ArrowDown: [0, 12],
    };
    const delta = movement[event.key];
    if (!delta) return;
    event.preventDefault();
    const card = event.currentTarget as HTMLElement;
    const wrapper = card.closest('.project-lanyard') as HTMLElement | null;
    if (!wrapper) return;
    const state = this.badgeMotion(wrapper);
    state.tween?.kill();
    state.x = this.clamp(state.x + delta[0], -110, 110);
    state.y = this.clamp(state.y + delta[1], -25, 110);
    state.velocityX = delta[0] * 0.02;
    state.velocityY = delta[1] * 0.02;
    state.rotationX = this.clamp(-state.y * 0.035, -6, 6);
    state.rotationY = this.clamp(state.x * 0.05, -10, 10);
    state.rotationZ = this.clamp(state.x * 0.07, -12, 12);
    wrapper.classList.add('project-lanyard--moving');
    card.classList.add('project-card--moving');
    this.renderBadgePose(wrapper, state);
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
      wrapper.classList.remove('project-lanyard--moving');
      wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
      return;
    }
    wrapper.classList.add('project-lanyard--moving');
    wrapper.querySelector('.project-card--other')?.classList.add('project-card--moving');
    const kickX = this.clamp(state.velocityX * 42, -24, 24);
    const kickY = this.clamp(Math.abs(state.velocityY) * 25, 0, 12);
    const kickRotation = this.clamp(state.rotationZ + state.velocityX * 12, -14, 14);
    const kickTurn = this.clamp(state.rotationY + state.velocityX * 16, -12, 12);

    void import('gsap').then(({ gsap }) => {
      if (token !== state.token) return;
      const timeline = gsap.timeline({ onComplete: () => {
        state.tween = undefined;
        this.renderBadgePose(wrapper, state);
        wrapper.classList.remove('project-lanyard--moving');
        wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
      } });
      state.tween = timeline;
      timeline.to(state, {
        x: this.clamp(state.x + kickX, -120, 120),
        y: this.clamp(state.y + kickY, -25, 122),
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
        duration: 0.9,
        ease: 'elastic.out(1, 0.48)',
        onUpdate: () => this.renderBadgePose(wrapper, state),
      });
    }).catch(() => {
      state.x = state.y = state.rotationX = state.rotationY = state.rotationZ = 0;
      this.renderBadgePose(wrapper, state);
      wrapper.classList.remove('project-lanyard--moving');
      wrapper.querySelector('.project-card--other')?.classList.remove('project-card--moving');
    });
  }

  private renderBadgePose(wrapper: HTMLElement, state: BadgeMotion): void {
    const card = wrapper.querySelector('.project-card--other') as HTMLElement | null;
    const strap = wrapper.querySelector('.project-lanyard__strap') as SVGSVGElement | null;
    const straightRibbon = wrapper.querySelector('.project-lanyard__strap-ribbon--straight') as SVGPathElement | null;
    const twistedRibbon = wrapper.querySelector('.project-lanyard__strap-ribbon--twisted') as SVGPathElement | null;
    const strapFold = wrapper.querySelector('.project-lanyard__strap-fold') as SVGPathElement | null;
    const clip = wrapper.querySelector('.project-lanyard__clip') as HTMLElement | null;
    if (!card || !strap || !straightRibbon || !twistedRibbon || !strapFold || !clip) return;

    card.style.setProperty('--badge-x', `${state.x}px`);
    card.style.setProperty('--badge-y', `${state.y}px`);
    card.style.setProperty('--badge-rotate-x', `${state.rotationX}deg`);
    card.style.setProperty('--badge-rotate-y', `${state.rotationY}deg`);
    card.style.setProperty('--badge-rotate-z', `${state.rotationZ}deg`);
    strap.style.setProperty('--badge-rotate-y', `${state.rotationY}deg`);
    strap.style.setProperty('--badge-rotate-z', `${state.rotationZ * 0.22}deg`);
    clip.style.setProperty('--badge-x', `${state.x}px`);
    clip.style.setProperty('--badge-y', `${state.y}px`);
    clip.style.setProperty('--badge-rotate-z', `${state.rotationZ}deg`);
    clip.style.setProperty('--badge-rotate-y', `${state.rotationY}deg`);

    const endX = 50 + (state.x / Math.max(1, wrapper.clientWidth)) * 100;
    const endY = ((card.offsetTop + state.y) / Math.max(1, strap.clientHeight)) * 100;
    const deltaX = endX - 50;
    const endLeft = endX - 4;
    const endRight = endX + 4;
    const straightPath = `M 46 0 C ${46 + deltaX * 0.22} ${endY * 0.3}, ${endLeft - deltaX * 0.22} ${endY * 0.72}, ${endLeft} ${endY} L ${endRight} ${endY} C ${endRight - deltaX * 0.22} ${endY * 0.72}, ${54 + deltaX * 0.22} ${endY * 0.3}, 54 0 Z`;
    const middleY = endY * 0.52;
    const pinch = 1.4;
    const twistedPath = `M 46 0 C ${46 + deltaX * 0.18} ${middleY * 0.55}, ${endLeft} ${middleY * 0.82}, ${endX - pinch} ${middleY} C ${endX + pinch} ${middleY + 1}, ${endRight} ${middleY + endY * 0.14}, ${endRight} ${endY} L ${endLeft} ${endY} C ${endLeft} ${middleY + endY * 0.14}, ${endX - pinch} ${middleY + 1}, ${endX + pinch} ${middleY} C ${endLeft} ${middleY * 0.82}, ${54 + deltaX * 0.18} ${middleY * 0.55}, 54 0 Z`;
    const foldPath = `M 46 0 C ${46 + deltaX * 0.18} ${middleY * 0.55}, ${endLeft} ${middleY * 0.82}, ${endX - pinch} ${middleY} C ${endX + pinch} ${middleY + 1}, ${endRight} ${middleY + endY * 0.14}, ${endRight} ${endY}`;
    straightRibbon.setAttribute('d', straightPath);
    twistedRibbon.setAttribute('d', twistedPath);
    strapFold.setAttribute('d', foldPath);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }

  onOtherProjectsToggle(event: Event): void {
    if (!(event.currentTarget as HTMLDetailsElement).open) return;
    this.loadOtherProjects();
  }

  private loadOtherProjects(): void {
    if (this.extraProjectsRequested) return;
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
