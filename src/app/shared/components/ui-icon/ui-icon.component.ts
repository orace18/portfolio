import { Component, Input } from '@angular/core';

export type PortfolioIconName =
  | 'server' | 'wallet' | 'smartphone' | 'code' | 'plug' | 'database' | 'checklist' | 'bell'
  | 'motorcycle' | 'home' | 'users' | 'shopping-bag' | 'store' | 'bus'
  | 'briefcase' | 'graduation-cap' | 'mail' | 'phone' | 'whatsapp' | 'github' | 'linkedin' | 'cpu' | 'shield'
  | 'map-pin' | 'download' | 'eye' | 'eye-off' | 'arrow-up-right' | 'arrow-up';

const ICON_PATHS: Record<PortfolioIconName, string[]> = {
  server: ['M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 9.5z', 'M4 14.5A1.5 1.5 0 0 1 5.5 13h13a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z', 'M8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4'],
  wallet: ['M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14v8a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7', 'M20 12h-4a2 2 0 0 0 0 4h4z', 'M16 14h.01'],
  smartphone: ['M7 2.75h10a1.75 1.75 0 0 1 1.75 1.75v15A1.75 1.75 0 0 1 17 21.25H7a1.75 1.75 0 0 1-1.75-1.75v-15A1.75 1.75 0 0 1 7 2.75z', 'M10 18h4'],
  code: ['m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14'],
  plug: ['M9 7V3M15 7V3M8 7h8v4a4 4 0 0 1-4 4v6M6 7h12'],
  database: ['M4 5c0 1.66 3.58 3 8 3s8-1.34 8-3-3.58-3-8-3-8 1.34-8 3z', 'M4 5v7c0 1.66 3.58 3 8 3 1.45 0 2.81-.16 4-.45M4 12v7c0 1.66 3.58 3 8 3 1.45 0 2.81-.16 4-.45M20 5v7M16 15v6M13 18h6'],
  checklist: ['M9 5h11M9 12h11M9 19h11', 'm3 5 1 1 2-2M3 12l1 1 2-2M3 19l1 1 2-2'],
  bell: ['M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9', 'M10 21h4'],
  motorcycle: ['m5 16 2-5h6l3 5M7 16H4l-1 2h5l2-2M16 16h4l1 2h-5l-2-2', 'M7 11l-1-3h4l2 3M14 8h3l2 3h-5', 'M8 6h2'],
  home: ['m3 10 9-7 9 7', 'M5 9v11h14V9', 'M9 20v-6h6v6'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'],
  'shopping-bag': ['M5 8h14l1 13H4L5 8z', 'M9 9V6a3 3 0 0 1 6 0v3'],
  store: ['M3 10h18l-2-6H5l-2 6z', 'M5 10v11h14V10', 'M9 21v-7h6v7', 'M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0'],
  bus: ['M5 17h14l1-8a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3z', 'M5 17v3M19 17v3M7 20h10', 'M5 11h14M8 14h.01M16 14h.01', 'M8 6V3M16 6V3'],
  briefcase: ['M3 8h18v12H3z', 'M8 8V5h8v3', 'M3 13a20 20 0 0 0 18 0', 'M10 13v2h4v-2'],
  'graduation-cap': ['m2 9 10-5 10 5-10 5L2 9z', 'M6 11v5c3 2.5 9 2.5 12 0v-5', 'M22 9v6'],
  mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
  phone: ['M7 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-8-8l3-2z'],
  whatsapp: ['M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.1-4.5a8.5 8.5 0 1 1 16.4-4z', 'M8.5 8.5c.6 2.8 2.2 4.4 5 5l1-1 2 1c-.4 1.5-1.5 2-2.6 1.8-3.6-.7-6.5-3.6-7.2-7.2-.2-1.1.3-2.2 1.8-2.6l1 2z'],
  github: ['M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.4 5 5 5 0 0 0 19.3 1S18.1.6 15 2.7a13.5 13.5 0 0 0-7 0C4.9.6 3.7 1 3.7 1A5 5 0 0 0 3.6 5a5.4 5.4 0 0 0-1.4 3.8c0 5.4 3.5 6.6 6.8 7a3.4 3.4 0 0 0-1 2.6V22'],
  linkedin: ['M4 4h.01M3 8h2v13H3zM9 8h2v2c.6-1.3 1.7-2 3.2-2C18 8 19 10.5 19 14v7h-2v-6.5c0-2.5-.5-4.5-2.7-4.5s-3.3 1.7-3.3 4.3V21H9z'],
  'map-pin': ['M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z', 'M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  download: ['M12 3v12', 'm7 10 5 5 5-5', 'M5 17v4h14v-4'],
  eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  'eye-off': ['m3 3 18 18', 'M10.6 10.6a2 2 0 0 0 2.8 2.8', 'M9.9 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a16.7 16.7 0 0 1-3.1 3.9', 'M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8'],
  'arrow-up-right': ['M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6H6z'],
  'arrow-up': ['M12 4 4 12l1.41 1.41L11 7.83V20h2V7.83l5.59 5.58L20 12z'],
  cpu: ['M9 9h6v6H9z', 'M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3', 'M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z'],
  shield: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'm9 12 2 2 4-4'],
};

@Component({
  selector: 'app-ui-icon',
  standalone: true,
  template: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" [attr.fill]="filled ? \'currentColor\' : \'none\'" [attr.stroke]="filled ? \'none\' : \'currentColor\'" [attr.width]="size" [attr.height]="size" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">@for (path of pathData; track $index) { <path [attr.d]="path" /> }</svg>',
  styles: [':host { display: inline-flex; flex: 0 0 auto; align-items: center; justify-content: center; line-height: 0; } svg { display: block; }'],
})
export class UiIconComponent {
  @Input() name: string = 'server';
  @Input() size = 20;
  get filled(): boolean {
    return this.name === 'arrow-up-right' || this.name === 'arrow-up';
  }
  get pathData(): string[] {
    return ICON_PATHS[this.name as PortfolioIconName] ?? ICON_PATHS.server;
  }
}
