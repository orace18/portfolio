import { afterNextRender, Directive, DestroyRef, ElementRef, inject } from '@angular/core';

@Directive({ selector: '[appGsapReveal]', standalone: true })
export class GsapRevealDirective {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private disposed = false;

  constructor() {
    afterNextRender(() => this.observeElement());
    this.destroyRef.onDestroy(() => { this.disposed = true; });
  }

  private observeElement(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { gsap } = await import('gsap');
      if (this.disposed) return;
      gsap.fromTo(this.element,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.62, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
      );
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    observer.observe(this.element);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
