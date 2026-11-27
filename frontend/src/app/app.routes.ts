import { Routes } from '@angular/router';
<<<<<<< HEAD
import { LandingComponent } from './pages/landing/landing.component';
import { Login } from './pages/login/login';
import { authGuard, roleGuard } from './guards/auth-guard';

// 1. MÓDULO CLIENTE (Portal del Propietario)
import { ClienteLayoutComponent } from './pages/cliente/cliente-layout.component';
import { ClienteInicioComponent } from './pages/cliente/inicio/cliente-inicio.component';
import { ClienteMascotasComponent } from './pages/cliente/mascotas/cliente-mascotas.component';
import { ClienteCitasComponent } from './pages/cliente/citas/cliente-citas.component';
import { ClientePerfilComponent } from './pages/cliente/perfil/cliente-perfil.component';
import { ClienteZootecniaComponent } from './pages/cliente/zootecnia/cliente-zootecnia.component';

// 2. MÓDULO RECEPCIÓN (Mesa de Entrada & Caja)
import { RecepcionLayoutComponent } from './pages/recepcion/recepcion-layout.component';
import { RecepcionResumenComponent } from './pages/recepcion/resumen/recepcion-resumen.component';
import { RecepcionAgendaComponent } from './pages/recepcion/agenda/recepcion-agenda.component';
import { RecepcionClientesComponent } from './pages/recepcion/clientes/recepcion-clientes.component';
import { RecepcionCajaComponent } from './pages/recepcion/caja/recepcion-caja.component';

// 3. MÓDULO VETERINARIO (Área Médica & Quirúrgica)
import { VeterinarioLayoutComponent } from './pages/veterinario/veterinario-layout.component';
import { VeterinarioJornadaComponent } from './pages/veterinario/jornada/veterinario-jornada.component';
import { VeterinarioPacientesComponent } from './pages/veterinario/pacientes/veterinario-pacientes.component';
import { VeterinarioHistoriasComponent } from './pages/veterinario/historias/veterinario-historias.component';
import { VeterinarioRecetasComponent } from './pages/veterinario/recetas/veterinario-recetas.component';

// 4. MÓDULO ZOOTECNISTA (Operaciones Pecuarias & Campo)
import { ZootecnistaLayoutComponent } from './pages/zootecnista/zootecnista-layout.component';
import { ZootecnistaResumenComponent } from './pages/zootecnista/resumen/zootecnista-resumen.component';
import { ZootecnistaInventarioComponent } from './pages/zootecnista/inventario/zootecnista-inventario.component';
import { ZootecnistaNutricionComponent } from './pages/zootecnista/nutricion/zootecnista-nutricion.component';
import { ZootecnistaProduccionComponent } from './pages/zootecnista/produccion/zootecnista-produccion.component';

// 5. MÓDULO ADMINISTRADOR (Dirección General & Auditoría)
import { AdminLayoutComponent } from './pages/admin/admin-layout.component';
import { AdminDashboardComponent } from './pages/admin/dashboard/admin-dashboard.component';
import { AdminCitasComponent } from './pages/admin/citas/admin-citas.component';
import { AdminServiciosComponent } from './pages/admin/servicios/admin-servicios.component';
import { AdminClientesComponent } from './pages/admin/clientes/admin-clientes.component';
import { AdminZootecniaComponent } from './pages/admin/zootecnia/admin-zootecnia.component';
import { AdminUsuariosComponent } from './pages/admin/usuarios/admin-usuarios.component';

export const routes: Routes = [
  // Landing Pública
  { path: '', component: LandingComponent },

  // Login Único
  { path: 'login', component: Login },

  // 1. PORTAL DEL CLIENTE (/cliente)
  {
    path: 'cliente',
    component: ClienteLayoutComponent,
    canActivate: [authGuard, roleGuard(['ROLE_CLIENTE', 'ROLE_ADMIN'])],
    children: [
      { path: 'inicio', component: ClienteInicioComponent },
      { path: 'mascotas', component: ClienteMascotasComponent },
      { path: 'citas', component: ClienteCitasComponent },
      { path: 'perfil', component: ClientePerfilComponent },
      { path: 'zootecnia', component: ClienteZootecniaComponent },
      { path: '', redirectTo: 'inicio', pathMatch: 'full' }
    ]
  },

  // 2. PANEL DE RECEPCIÓN (/recepcion)
  {
    path: 'recepcion',
    component: RecepcionLayoutComponent,
    canActivate: [authGuard, roleGuard(['ROLE_RECEPCION', 'ROLE_ADMIN'])],
    children: [
      { path: 'resumen', component: RecepcionResumenComponent },
      { path: 'agenda', component: RecepcionAgendaComponent },
      { path: 'clientes', component: RecepcionClientesComponent },
      { path: 'caja', component: RecepcionCajaComponent },
      { path: '', redirectTo: 'resumen', pathMatch: 'full' }
    ]
  },

  // 3. PANEL DE VETERINARIO (/veterinario)
  {
    path: 'veterinario',
    component: VeterinarioLayoutComponent,
    canActivate: [authGuard, roleGuard(['ROLE_VETERINARIO', 'ROLE_ADMIN'])],
    children: [
      { path: 'jornada', component: VeterinarioJornadaComponent },
      { path: 'inicio', redirectTo: 'jornada', pathMatch: 'full' },
      { path: 'pacientes', component: VeterinarioPacientesComponent },
      { path: 'historias', component: VeterinarioHistoriasComponent },
      { path: 'recetas', component: VeterinarioRecetasComponent },
      { path: '', redirectTo: 'jornada', pathMatch: 'full' }
    ]
  },

  // 4. PANEL DE ZOOTECNISTA (/zootecnista)
  {
    path: 'zootecnista',
    component: ZootecnistaLayoutComponent,
    canActivate: [authGuard, roleGuard(['ROLE_ZOOTECNISTA', 'ROLE_ADMIN'])],
    children: [
      { path: 'resumen', component: ZootecnistaResumenComponent },
      { path: 'inicio', redirectTo: 'resumen', pathMatch: 'full' },
      { path: 'inventario', component: ZootecnistaInventarioComponent },
      { path: 'nutricion', component: ZootecnistaNutricionComponent },
      { path: 'produccion', component: ZootecnistaProduccionComponent },
      { path: '', redirectTo: 'resumen', pathMatch: 'full' }
    ]
  },

  // 5. PANEL DE ADMINISTRADOR (/admin)
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard, roleGuard(['ROLE_ADMIN'])],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'inicio', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'citas', component: AdminCitasComponent },
      { path: 'servicios', component: AdminServiciosComponent },
      { path: 'clientes', component: AdminClientesComponent },
      { path: 'zootecnia', component: AdminZootecniaComponent },
      { path: 'usuarios', component: AdminUsuariosComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Wildcard
  { path: '**', redirectTo: '' }
=======
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Iniciar sesión · ZooVet',
    loadComponent: () => import('./pages/auth/auth.component').then((m) => m.AuthComponent)
  },
  {
    path: 'registro',
    title: 'Crear cuenta · ZooVet',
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
        title: 'Panel general · ZooVet',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent)
      },
      {
        path: 'mascotas',
        title: 'Pacientes · ZooVet',
        loadComponent: () => import('./pages/pets/pets.component').then((m) => m.PetsComponent)
      },
      {
        path: 'zootecnia',
        title: 'Zootecnia · ZooVet',
        canActivate: [roleGuard],
        data: { roles: ['ROLE_ADMIN', 'ROLE_VETERINARIO', 'ROLE_ZOOTECNICO'], livestock: true },
        loadComponent: () => import('./pages/pets/pets.component').then((m) => m.PetsComponent)
      },
      {
        path: 'citas',
        title: 'Citas · ZooVet',
        loadComponent: () => import('./pages/appointments/appointments.component').then((m) => m.AppointmentsComponent)
      },
      {
        path: 'historial',
        title: 'Historial clínico · ZooVet',
        loadComponent: () => import('./pages/medical-records/medical-records.component').then((m) => m.MedicalRecordsComponent)
      },
      {
        path: 'vacunas',
        title: 'Vacunación · ZooVet',
        loadComponent: () => import('./pages/vaccines/vaccines.component').then((m) => m.VaccinesComponent)
      },
      {
        path: 'usuarios',
        title: 'Usuarios · ZooVet',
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
>>>>>>> c1c957fbcd77a23197e7171809a7c3b7b77c6d97
];
