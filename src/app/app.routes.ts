import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'design-system',
    loadComponent: () =>
      import('./features/design-system/design-system-demo.component').then((m) => m.DesignSystemDemoComponent),
    title: 'Design system | Orace EDJO',
  },
  {
    path: '',
    loadComponent: () =>
      import('./features/public/pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Orace EDJO — Développeur Full Stack | Bénin',
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
