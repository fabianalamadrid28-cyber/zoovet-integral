import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, UsuarioSesion } from '../../core/services/auth.service';

@Component({
  selector: 'app-zootecnista-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="role-dashboard-container">
      <header class="topbar">
        <div class="brand">🌾 ZooVet Integral / <strong>Ingeniería Zootécnica & Campo</strong></div>
        <div class="user-pill">
          <span>Ing. Roberto Salcedo (Producción Animal)</span>
          <button type="button" class="btn-logout" (click)="logout()">Salir</button>
        </div>
      </header>

      <main class="content">
        <div class="banner">
          <h1>Módulo de Gestión Zootécnica y Campo 🌾</h1>
          <p>Control de hatos, balance de dietas, reproducción asistida e itinerario de visitas a establos.</p>
        </div>

        <div class="grid-cards">
          <div class="card">
            <span class="icon">🐄</span>
            <h3>Hatos en Asesoría</h3>
            <strong>8 Fincas / Granjas</strong>
            <small>Producción láctea y carne</small>
          </div>
          <div class="card">
            <span class="icon">🚚</span>
            <h3>Visitas Técnicas Esta Semana</h3>
            <strong>4 Programadas</strong>
            <small>Ruta Cañete y Lurín</small>
          </div>
          <div class="card">
            <span class="icon">🧬</span>
            <h3>Programas IATF Activos</h3>
            <strong>120 Vacunos</strong>
            <small>Genética importada</small>
          </div>
        </div>

        <div class="table-card">
          <h3>Rutas de Visitas a Campo de la Semana</h3>
          <table class="simple-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Fundo / Productor</th>
                <th>Ubicación</th>
                <th>Objetivo Técnico</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>19/11/2026</td>
                <td><strong>Fundo El Roble</strong></td>
                <td>Cañete km 42</td>
                <td>Diagnóstico ecográfico de preñez (45 vacas)</td>
                <td><span class="badge confirm">Confirmado</span></td>
              </tr>
              <tr>
                <td>21/11/2026</td>
                <td><strong>Granja San Isidro</strong></td>
                <td>Valle Lurín</td>
                <td>Ajuste de ración TMR y pesaje de terneras</td>
                <td><span class="badge pend">En preparación</span></td>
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
    .badge { padding: 0.2rem 0.6rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700; &.confirm { background: #DCFCE7; color: #14532D; } &.pend { background: #FEF3C7; color: #92400E; } }
  `]
})
export class ZootecnistaInicioComponent implements OnInit {
  private authService = inject(AuthService);
  usuario: UsuarioSesion | null = null;
  ngOnInit(): void { this.usuario = this.authService.getUsuarioActual(); }
  logout(): void { this.authService.logout(); }
}

