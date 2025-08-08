import { Routes } from '@angular/router';
import { IsLoggedInGuard } from './shared/guards/is-logged-in.guard';
import { IsLoggedOutGuard } from './shared/guards/is-logged-out.guard';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        canActivate: [IsLoggedInGuard],
        loadChildren: () => import('./main/main.module').then(m => m.MainModule)
      },
      {
        path: 'auth',
        canActivate: [IsLoggedOutGuard],
        loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
      }
    ]
  }
];
