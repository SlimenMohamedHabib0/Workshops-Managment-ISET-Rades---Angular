import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./public/public-module').then(m => m.PublicModule) //lazyloading lel public part
  },
  {
    path: 'admin-space',
    loadChildren: () => import('./admin-space/admin-space-module').then(m => m.AdminSpaceModule) // lazyloading lel admin part (ken ki yethal link)
  },
  { path: '**', redirectTo: '' } // ay link ghir li lfouk yarjaa ll acceuil
];
