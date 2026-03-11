import { Route } from '@angular/router';
import { authGuard } from '@org/auth';
import { LoginComponent } from './login/login';
import { HomeComponent } from './home/home';

export const appRoutes: Route[] = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: HomeComponent,
    canActivate: [authGuard],
  },
  {
    path: 'leaveRequests',
    loadChildren: () =>
      import('leaveRequests/Routes').then((m) => m.remoteRoutes),
    canActivate: [authGuard],
  },
  {
    path: 'expenseReports',
    loadChildren: () =>
      import('expenseReports/Routes').then((m) => m.remoteRoutes),
    canActivate: [authGuard],
  },
  {
    path: 'meetingRooms',
    loadChildren: () =>
      import('meetingRooms/Routes').then((m) => m.remoteRoutes),
    canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
