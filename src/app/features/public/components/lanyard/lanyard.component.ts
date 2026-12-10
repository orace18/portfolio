import { afterNextRender, Component, DestroyRef, ElementRef, Input, inject } from '@angular/core';
import type * as Three from 'three';

@Component({
  selector: 'app-lanyard',
  standalone: true,
  template: '<div class="lanyard__fallback"><span>OE</span><strong>{{ title }}</strong><small>{{ subtitle }}</small><i>WEST AFRICA</i></div><canvas class="lanyard__canvas" aria-hidden="true"></canvas>',
  styleUrl: './lanyard.component.scss',
  host: { 'aria-hidden': 'true' },
})
export class LanyardComponent {
  @Input() title = 'ORACE EDJO';
  @Input() subtitle = 'FULL STACK DEVELOPER';
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private cleanup: (() => void) | undefined;

  constructor() {
    afterNextRender(() => this.observeHost());
    this.destroyRef.onDestroy(() => this.cleanup?.());
  }

  private observeHost(): void {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      this.host.nativeElement.removeEventListener('pointerenter', start);
      this.host.nativeElement.removeEventListener('pointerdown', start);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) void this.createScene();
    };
    this.host.nativeElement.addEventListener('pointerenter', start, { passive: true });
    this.host.nativeElement.addEventListener('pointerdown', start, { passive: true });
    this.destroyRef.onDestroy(() => {
      this.host.nativeElement.removeEventListener('pointerenter', start);
      this.host.nativeElement.removeEventListener('pointerdown', start);
    });
  }

  private async createScene(): Promise<void> {
    const canvas = this.host.nativeElement.querySelector('canvas');
    if (!canvas) return;

    try {
      const THREE = await import('three');
      if (!this.host.nativeElement.isConnected) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
      camera.position.set(0, 0.1, 6.4);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
      renderer.setSize(this.host.nativeElement.clientWidth, this.host.nativeElement.clientHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const cssColor = (token: string, fallback: string): Three.Color => {
        const value = getComputedStyle(this.host.nativeElement).getPropertyValue(token).trim() || fallback;
        return new THREE.Color(value);
      };

      const strapMaterial = new THREE.MeshStandardMaterial({ color: cssColor('--blue-dark', '#243f75'), metalness: 0.28, roughness: 0.44 });
      const badgeMaterial = new THREE.MeshStandardMaterial({ color: cssColor('--blue', '#2c4e8f'), metalness: 0.2, roughness: 0.35 });
      const cardMaterial = new THREE.MeshStandardMaterial({ map: this.createBadgeTexture(THREE, cssColor('--blue', '#2c4e8f'), cssColor('--cyan', '#5bb4d6'), cssColor('--yellow', '#f5c914')), roughness: 0.5 });
      const metalMaterial = new THREE.MeshStandardMaterial({ color: '#d7e3f0', metalness: 0.86, roughness: 0.22 });

      const badge = new THREE.Group();
      scene.add(badge);

      const plateShape = new THREE.Shape();
      const width = 1.7, height = 2.25, radius = 0.2;
      plateShape.moveTo(-width / 2 + radius, -height / 2);
      plateShape.lineTo(width / 2 - radius, -height / 2);
      plateShape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + radius);
      plateShape.lineTo(width / 2, height / 2 - radius);
      plateShape.quadraticCurveTo(width / 2, height / 2, width / 2 - radius, height / 2);
      plateShape.lineTo(-width / 2 + radius, height / 2);
      plateShape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - radius);
      plateShape.lineTo(-width / 2, -height / 2 + radius);
      plateShape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + radius, -height / 2);

      const backing = new THREE.Mesh(new THREE.ExtrudeGeometry(plateShape, { depth: 0.07, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.035, bevelThickness: 0.035, curveSegments: 6 }), badgeMaterial);
      backing.position.z = 0;
      badge.add(backing);

      const face = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.1, height - 0.1), cardMaterial);
      face.position.z = 0.08;
      badge.add(face);

      const clip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.1), metalMaterial);
      clip.position.set(0, height / 2 + 0.035, 0.06);
      badge.add(clip);

      const strapCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.22, 3.35, -0.02),
        new THREE.Vector3(-0.24, 2.85, 0.0),
        new THREE.Vector3(-0.12, 2.35, 0.02),
        new THREE.Vector3(0, height / 2 + 0.1, 0.02),
      ]);
      const strap = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 28, 0.055, 6, false), strapMaterial);
      scene.add(strap);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
      keyLight.position.set(-2.8, 3.8, 5);
      scene.add(keyLight, new THREE.AmbientLight(0xffffff, 1.2));

      badge.position.set(0.16, -0.15, 0);
      badge.rotation.set(-0.04, 0.13, -0.08);

      let frame = 0;
      let visible = true;
      let pointerX = 0;
      let pointerY = 0;
      const started = performance.now();
      const onPointer = (event: PointerEvent) => {
        const rect = this.host.nativeElement.getBoundingClientRect();
        pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.32;
        pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.2;
      };
      const resize = new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = this.host.nativeElement;
        if (w > 0 && h > 0) {
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
      });
      resize.observe(this.host.nativeElement);
      this.host.nativeElement.addEventListener('pointermove', onPointer, { passive: true });
      const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      visibility.observe(this.host.nativeElement);

      const render = (time: number) => {
        if (!this.host.nativeElement.isConnected) return;
        frame = requestAnimationFrame(render);
        if (!visible) return;
        const t = (time - started) / 1000;
        badge.rotation.x += ((Math.sin(t * 1.4) * 0.07 + pointerY) - badge.rotation.x) * 0.035;
        badge.rotation.y += ((Math.sin(t * 0.8) * 0.12 + pointerX) - badge.rotation.y) * 0.035;
        badge.rotation.z += ((Math.sin(t * 1.05) * 0.06 - 0.08) - badge.rotation.z) * 0.035;
        renderer.render(scene, camera);
      };
      frame = requestAnimationFrame(render);

      this.cleanup = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        visibility.disconnect();
        this.host.nativeElement.removeEventListener('pointermove', onPointer);
        scene.traverse((object: Three.Object3D) => {
          const mesh = object as Three.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) mesh.material.forEach((material: Three.Material) => material.dispose());
          else mesh.material?.dispose();
        });
        renderer.dispose();
      };
      this.host.nativeElement.classList.add('lanyard--ready');
    } catch {
      // The portrait remains visible when WebGL is unavailable or disabled.
    }
  }

  private createBadgeTexture(THREE: typeof import('three'), blue: Three.Color, cyan: Three.Color, yellow: Three.Color): Three.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 680;
    const context = canvas.getContext('2d');
    if (!context) return new THREE.CanvasTexture(canvas);

    const asCss = (color: Three.Color) => `#${color.getHexString()}`;
    context.fillStyle = asCss(blue);
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = asCss(cyan);
    context.fillRect(0, 0, canvas.width, 14);
    context.fillStyle = asCss(yellow);
    context.beginPath();
    context.arc(256, 146, 56, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = asCss(blue);
    context.font = '800 49px Montserrat, sans-serif';
    context.textAlign = 'center';
    context.fillText('OE', 256, 163);
    context.fillStyle = '#ffffff';
    context.font = '800 46px Montserrat, sans-serif';
    context.fillText(this.title.toUpperCase(), 256, 292, 440);
    context.fillStyle = '#dce8f8';
    context.font = '600 24px Montserrat, sans-serif';
    context.fillText(this.subtitle.toUpperCase(), 256, 356, 440);
    context.strokeStyle = asCss(cyan);
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(134, 430);
    context.lineTo(378, 430);
    context.stroke();
    context.fillStyle = '#dce8f8';
    context.font = '600 18px Montserrat, sans-serif';
    context.fillText('WEST AFRICA', 256, 482);
    context.fillStyle = asCss(cyan);
    context.font = '700 16px Montserrat, sans-serif';
    context.fillText('BACKEND  /  FINTECH  /  MOBILE', 256, 526);
    context.fillStyle = 'rgba(255,255,255,.13)';
    context.fillRect(42, 590, 428, 1);
    context.fillStyle = '#ffffff';
    context.font = '600 17px Montserrat, sans-serif';
    context.fillText('ORACE.NETLIFY.APP', 256, 632);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }
}
