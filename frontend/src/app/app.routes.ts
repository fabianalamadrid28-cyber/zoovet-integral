import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Iniciar sesiÃ³n Â· ZooVet',
    loadComponent: () => import('./pages/auth/auth.component').then((m) => m.AuthComponent)
  },
  {
    path: 'registro',
    title: 'Crear cuenta Â· ZooVet',
    loadComponent: () => import('./pages/auth/auth.component').then((m) => m.AuthComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/layout.component').then((m) => m.LayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        title: 'Panel general Â· ZooVet',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent)
      },
      {
        path: 'mascotas',
        title: 'Pacientes Â· ZooVet',
        loadComponent: () => import('./pages/pets/pets.component').then((m) => m.PetsComponent)
      },
      {
        path: 'zootecnia',
        title: 'Zootecnia Â· ZooVet',
        canActivate: [roleGuard],
        data: { roles: ['ROLE_ADMIN', 'ROLE_VETERINARIO', 'ROLE_ZOOTECNICO'], livestock: true },
        loadComponent: () => import('./pages/pets/pets.component').then((m) => m.PetsComponent)
      },
      {
        path: 'citas',
        title: 'Citas Â· ZooVet',
        loadComponent: () => import('./pages/appointments/appointments.component').then((m) => m.AppointmentsComponent)
      },
      {
        path: 'historial',
        title: 'Historial clÃ­nico Â· ZooVet',
        loadComponent: () => import('./pages/medical-records/medical-records.component').then((m) => m.MedicalRecordsComponent)
      },
      {
        path: 'vacunas',
        title: 'VacunaciÃ³n Â· ZooVet',
        loadComponent: () => import('./pages/vaccines/vaccines.component').then((m) => m.VaccinesComponent)
      },
      {
        path: 'usuarios',
        title: 'Usuarios Â· ZooVet',
        canActivate: [roleGuard],
        data: { roles: ['ROLE_ADMIN'] },
        loadComponent: () => import('./pages/users/users.component').then((m) => m.UsersComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
c1c957fbcd77a23197e7171809a7c3b7b77c6d97
];
