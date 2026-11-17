import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, UsuarioSesion } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="role-dashboard-container">
      <header class="topbar">
        <div class="brand">⚙️ ZooVet Integral / <strong>Administración General</strong></div>
        <div class="user-pill">
          <span>Alejandro Paredes (SuperAdmin)</span>
          <button type="button" class="btn-logout" (click)="logout()">Salir</button>
        </div>
      </header>

      <main class="content">
        <div class="banner">
          <h1>Panel de Administración del Sistema ⚙️</h1>
          <p>Configuración global de sedes, tarifas en soles (S/), roles de usuarios y auditoría de seguridad.</p>
        </div>

        <div class="grid-cards">
          <div class="card">
            <span class="icon">👥</span>
            <h3>Usuarios Activos</h3>
            <strong>1,248</strong>
            <small>5 Roles configurados</small>
          </div>
          <div class="card">
            <span class="icon">📈</span>
            <h3>Facturación Mensual</h3>
            <strong>S/ 48,250.00</strong>
            <small>+12% crecimiento</small>
          </div>
          <div class="card">
            <span class="icon">🛡️</span>
            <h3>Seguridad del Sistema</h3>
            <strong>Activa (BCrypt + JWT)</strong>
            <small>Spring Security OK</small>
          </div>
        </div>

        <div class="table-card">
          <h3>Usuarios Registrados por Rol</h3>
          <table class="simple-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Correo Electrónico</th>
                <th>Rol Asignado</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>María Fernández</strong></td>
                <td>cliente&#64;zoovet.pe</td>
                <td><span class="badge rol-cli">ROLE_CLIENTE</span></td>
                <td><span class="badge ok">Activo</span></td>
                <td><button class="btn-sm">Editar</button></td>
              </tr>
              <tr>
                <td><strong>Camila Vargas</strong></td>
                <td>recepcion&#64;zoovet.pe</td>
                <td><span class="badge rol-rec">ROLE_RECEPCION</span></td>
                <td><span class="badge ok">Activo</span></td>
                <td><button class="btn-sm">Editar</button></td>
              </tr>
              <tr>
                <td><strong>Dr. Carlos Mendoza</strong></td>
                <td>veterinario&#64;zoovet.pe</td>
                <td><span class="badge rol-vet">ROLE_VETERINARIO</span></td>
                <td><span class="badge ok">Activo</span></td>
                <td><button class="btn-sm">Editar</button></td>
              </tr>
              <tr>
                <td><strong>Ing. Roberto Salcedo</strong></td>
                <td>zootecnista&#64;zoovet.pe</td>
                <td><span class="badge rol-zoo">ROLE_ZOOTECNISTA</span></td>
                <td><span class="badge ok">Activo</span></td>
                <td><button class="btn-sm">Editar</button></td>
              </tr>
              <tr>
                <td><strong>Alejandro Paredes</strong></td>
                <td>admin&#64;zoovet.pe</td>
                <td><span class="badge rol-adm">ROLE_ADMIN</span></td>
                <td><span class="badge ok">Activo</span></td>
                <td><button class="btn-sm">Editar</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .role-dashboard-container { min-height: 100vh; background: #F9F8F6; font-family: 'Plus Jakarta Sans', sans-serif; }
    .topbar { background: #163A2C; color: #fff; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
    .user-pill { display: flex; align-items: center; gap: 1rem; font-size: 0.9rem; }
    .btn-logout { background: rgba(255,255,255,0.15); border: none; color: #fff; padding: 0.4rem 0.85rem; border-radius: 50px; cursor: pointer; &:hover { background: #EF4444; } }
    .content { padding: 2.5rem; max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem; }
    .banner { background: #1B4332; color: #fff; padding: 2rem; border-radius: 16px; h1 { margin: 0 0 0.5rem; } p { margin: 0; opacity: 0.85; } }
    .grid-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
    .card { background: #fff; border: 1px solid #E2E8F0; padding: 1.5rem; border-radius: 16px; .icon { font-size: 1.8rem; } h3 { font-size: 1rem; color: #64748B; margin: 0.5rem 0; } strong { font-size: 1.6rem; color: #163A2C; display: block; } small { color: #00875A; font-weight: 600; } }
    .table-card { background: #fff; border: 1px solid #E2E8F0; padding: 1.75rem; border-radius: 16px; h3 { font-size: 1.2rem; color: #163A2C; margin-top: 0; } }
    .simple-table { width: 100%; border-collapse: collapse; th { background: #F9F8F6; padding: 0.85rem; text-align: left; font-size: 0.8rem; color: #64748B; } td { padding: 1rem 0.85rem; border-bottom: 1px solid #F1F5F9; font-size: 0.88rem; } }
    .badge { padding: 0.2rem 0.6rem; border-radius: 50px; font-size: 0.72rem; font-weight: 700;
      &.ok { background: #DCFCE7; color: #14532D; }
      &.rol-cli { background: #E0F2FE; color: #0369A1; }
      &.rol-rec { background: #FEF3C7; color: #92400E; }
      &.rol-vet { background: #F3E8FF; color: #6B21A8; }
      &.rol-zoo { background: #DCFCE7; color: #14532D; }
      &.rol-adm { background: #FEE2E2; color: #991B1B; }
    }
    .btn-sm { background: #163A2C; color: #fff; border: none; padding: 0.4rem 0.8rem; border-radius: 50px; font-weight: 700; cursor: pointer; }
  `]
})
export class AdminInicioComponent implements OnInit {
  private authService = inject(AuthService);
  usuario: UsuarioSesion | null = null;
  ngOnInit(): void { this.usuario = this.authService.getUsuarioActual(); }
  logout(): void { this.authService.logout(); }
}

