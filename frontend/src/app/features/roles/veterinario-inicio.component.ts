import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, UsuarioSesion } from '../../core/services/auth.service';

@Component({
  selector: 'app-veterinario-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="role-dashboard-container">
      <header class="topbar">
        <div class="brand">🐾 ZooVet Integral / <strong>Módulo Médico Veterinario</strong></div>
        <div class="user-pill">
          <span>Dr. Carlos Mendoza (Clínica y Quirófano)</span>
          <button type="button" class="btn-logout" (click)="logout()">Salir</button>
        </div>
      </header>

      <main class="content">
        <div class="banner">
          <h1>¡Bienvenido, Médico Veterinario! 🩺</h1>
          <p>Pacientes citados para hoy, sala de intervenciones quirúrgicas y recetas electrónicas.</p>
        </div>

        <div class="grid-cards">
          <div class="card">
            <span class="icon">🐾</span>
            <h3>Pacientes en Espera</h3>
            <strong>3 Pacientes</strong>
            <small>Triaje completado</small>
          </div>
          <div class="card">
            <span class="icon">🔬</span>
            <h3>Órdenes de Laboratorio</h3>
            <strong>5 Pendientes</strong>
            <small>Hemogramas y bioquímica</small>
          </div>
          <div class="card">
            <span class="icon">🏥</span>
            <h3>Quirófano Programado</h3>
            <strong>1 Esterilización</strong>
            <small>14:30 PM - Pabellón A</small>
          </div>
        </div>

        <div class="table-card">
          <h3>Pacientes del Día en Consulta</h3>
          <table class="simple-table">
            <thead>
              <tr>
                <th>Hora</th>
                <th>Paciente</th>
                <th>Especie / Raza</th>
                <th>Propietario</th>
                <th>Motivo de Atención</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>09:00 AM</td>
                <td><strong>Max</strong></td>
                <td>Canino - Golden Retriever</td>
                <td>María Fernández</td>
                <td>Control anual y chequeo preventivo</td>
                <td><button class="btn-sm">Abrir Ficha Clínica</button></td>
              </tr>
              <tr>
                <td>10:30 AM</td>
                <td><strong>Thor</strong></td>
                <td>Canino - Pastor Alemán</td>
                <td>Juan Pérez</td>
                <td>Vacunación Séxtuple</td>
                <td><button class="btn-sm">Registrar Vacuna</button></td>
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
    .btn-sm { background: #00875A; color: #fff; border: none; padding: 0.4rem 0.8rem; border-radius: 50px; font-weight: 700; cursor: pointer; }
  `]
})
export class VeterinarioInicioComponent implements OnInit {
  private authService = inject(AuthService);
  usuario: UsuarioSesion | null = null;
  ngOnInit(): void { this.usuario = this.authService.getUsuarioActual(); }
  logout(): void { this.authService.logout(); }
}

