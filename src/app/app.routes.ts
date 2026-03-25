import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./features/matches/results-viewer/results-viewer.component').then(
        (m) => m.ResultsViewerComponent,
      ),
  },
  {
    path: 'tournaments-list',
    loadComponent: () =>
      import('./shared/components/tournament-card/tournament-card.component').then(
        (m) => m.TournamentCardComponent,
      ),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/profile-edit/profile-edit.component').then(
        (m) => m.ProfileEditComponent,
      ),
  },
  {
    path: 'my-robots',
    loadComponent: () =>
      import('./features/robots/robot-management/robot-management.component').then(
        (m) => m.RobotManagementComponent,
      ),
  },
  {
    path: 'organize',
    loadComponent: () =>
      import('./features/tournaments/organize-tournament/organize-tournament.component').then(
        (m) => m.OrganizeTournamentComponent,
      ),
  },
  {
    path: 'homologation',
    loadComponent: () =>
      import('./features/homologation/homologation-list/homologation-list.component').then(
        (m) => m.HomologationListComponent,
      ),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./features/admin/admin-dashboard/admin-dashboard.component').then(
        (m) => m.AdminDashboardComponent,
      ),
  },
  {
    path: '404',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
  {
    path: '**',
    redirectTo: '404',
  },
];
