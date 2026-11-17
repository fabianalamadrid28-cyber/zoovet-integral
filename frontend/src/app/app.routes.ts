import { Routes } from '@angular/router';
import { LandingComponent } from './features/landing/landing.component';
import { Login } from './features/auth/login/login';
import { authGuard, roleGuard } from './core/guards/auth-guard';

// 1. MÓDULO CLIENTE
import { ClienteLayoutComponent } from './features/cliente/cliente-layout.component';
import { ClienteInicioComponent } from './features/cliente/inicio/cliente-inicio.component';
import { ClienteMascotasComponent } from './features/cliente/mascotas/cliente-mascotas.component';
import { ClienteCitasComponent } from './features/cliente/citas/cliente-citas.component';
import { ClientePerfilComponent } from './features/cliente/perfil/cliente-perfil.component';
import { ClienteZootecniaComponent } from './features/cliente/zootecnia/cliente-zootecnia.component';

// 2. MÓDULO RECEPCIÓN
import { RecepcionLayoutComponent } from './features/recepcion/recepcion-layout.component';
import { RecepcionResumenComponent } from './features/recepcion/resumen/recepcion-resumen.component';
import { RecepcionAgendaComponent } from './features/recepcion/agenda/recepcion-agenda.component';
import { RecepcionClientesComponent } from './features/recepcion/clientes/recepcion-clientes.component';
import { RecepcionCajaComponent } from './features/recepcion/caja/recepcion-caja.component';

// 3. MÓDULO VETERINARIO
import { VeterinarioLayoutComponent } from './features/veterinario/veterinario-layout.component';
import { VeterinarioJornadaComponent } from './features/veterinario/jornada/veterinario-jornada.component';
import { VeterinarioPacientesComponent } from './features/veterinario/pacientes/veterinario-pacientes.component';
import { VeterinarioHistoriasComponent } from './features/veterinario/historias/veterinario-historias.component';
import { VeterinarioRecetasComponent } from './features/veterinario/recetas/veterinario-recetas.component';

// 4. MÓDULO ZOOTECNISTA
import { ZootecnistaLayoutComponent } from './features/zootecnista/zootecnista-layout.component';
import { ZootecnistaResumenComponent } from './features/zootecnista/resumen/zootecnista-resumen.component';
import { ZootecnistaInventarioComponent } from './features/zootecnista/inventario/zootecnista-inventario.component';
import { ZootecnistaNutricionComponent } from './features/zootecnista/nutricion/zootecnista-nutricion.component';
import { ZootecnistaProduccionComponent } from './features/zootecnista/produccion/zootecnista-produccion.component';

// 5. MÓDULO ADMINISTRADOR
import { AdminLayoutComponent } from './features/admin/admin-layout.component';
import { AdminDashboardComponent } from './features/admin/dashboard/admin-dashboard.component';
import { AdminCitasComponent } from './features/admin/citas/admin-citas.component';
import { AdminServiciosComponent } from './features/admin/servicios/admin-servicios.component';
import { AdminClientesComponent } from './features/admin/clientes/admin-clientes.component';
import { AdminZootecniaComponent } from './features/admin/zootecnia/admin-zootecnia.component';
import { AdminUsuariosComponent } from './features/admin/usuarios/admin-usuarios.component';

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
];
