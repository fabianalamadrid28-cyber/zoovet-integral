import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface CitaHoyAdmin {
  id: number;
  hora: string;
  paciente: string;
  tutor: string;
  servicio: string;
  veterinario: string;
  monto: number;
  estado: 'ATENDIDO' | 'EN_CONSULTA' | 'CONFIRMADA' | 'PENDIENTE';
}

interface ServicioPopular {
  nombre: string;
  categoria: string;
  citasCount: number;
  porcentaje: number;
  ingresosSoles: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-dashboard-container">
      <!-- HEADER CON BIENVENIDA -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Dashboard General de Operaciones</h1>
          <p class="page-subtitle">Visión consolidada de consultas clínicas, actividad pecuaria y métricas financieras.</p>
        </div>
        <div class="header-right">
          <span class="date-chip">📅 {{ fechaActual }}</span>
        </div>
      </div>

      <!-- 4 TARJETAS DE MÉTRICAS GLOBALES -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon bg-emerald">📅</div>
          <div class="metric-info">
            <span class="metric-label">Citas Programadas Hoy</span>
            <span class="metric-value">24</span>
            <span class="metric-sub text-emerald">↑ +12% vs día anterior</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-blue">👥</div>
          <div class="metric-info">
            <span class="metric-label">Clientes Registrados</span>
            <span class="metric-value">1,480</span>
            <span class="metric-sub text-blue">+45 nuevos este mes</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-amber">🩺</div>
          <div class="metric-info">
            <span class="metric-label">Servicios en Catálogo</span>
            <span class="metric-value">18</span>
            <span class="metric-sub text-amber">100% operativos</span>
          </div>
        </div>

        <div class="metric-card highlight-card">
          <div class="metric-icon bg-forest">💰</div>
          <div class="metric-info">
            <span class="metric-label">Ingresos del Mes</span>
            <span class="metric-value">S/ 38,950.00</span>
            <span class="metric-sub text-emerald">↑ +18.4% vs mes anterior</span>
          </div>
        </div>
      </div>

      <!-- CONTENIDO PRINCIPAL EN 2 COLUMNAS -->
      <div class="dashboard-layout">
        <!-- COLUMNA IZQUIERDA: CITAS DE HOY -->
        <div class="citas-column">
          <div class="card-box">
            <div class="card-header">
              <div>
                <h2 class="card-title">Citas Clínicas de Hoy</h2>
                <p class="card-subtitle">Flujo de atención en tiempo real en consultorios y quirófano.</p>
              </div>
              <a routerLink="/admin/citas" class="btn-all-link">Ver todas las citas →</a>
            </div>

            <div class="table-responsive">
              <table class="citas-table">
                <thead>
                  <tr>
                    <th>Hora</th>
                    <th>Paciente / Tutor</th>
                    <th>Servicio</th>
                    <th>Especialista</th>
                    <th>Monto</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  @for (cita of citasHoy; track cita.id) {
                    <tr>
                      <td>
                        <strong class="time-text">{{ cita.hora }}</strong>
                      </td>
                      <td>
                        <div class="patient-cell">
                          <strong class="p-name">{{ cita.paciente }}</strong>
                          <span class="p-tutor">{{ cita.tutor }}</span>
                        </div>
                      </td>
                      <td>
                        <span class="service-tag">{{ cita.servicio }}</span>
                      </td>
                      <td>{{ cita.veterinario }}</td>
                      <td>
                        <strong class="amount-text">S/ {{ cita.monto.toFixed(2) }}</strong>
                      </td>
                      <td>
                        <span class="status-pill" [ngClass]="getStatusClass(cita.estado)">
                          {{ getStatusLabel(cita.estado) }}
                        </span>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- COLUMNA DERECHA: SERVICIOS MÁS POPULARES -->
        <div class="servicios-column">
          <div class="card-box">
            <div class="card-header">
              <div>
                <h2 class="card-title">Servicios Populares</h2>
                <p class="card-subtitle">Distribución porcentual por demanda clínica y pecuaria.</p>
              </div>
            </div>

            <div class="popular-list">
              @for (srv of serviciosPopulares; track srv.nombre) {
                <div class="popular-item">
                  <div class="pop-header">
                    <div class="pop-title-wrap">
                      <strong class="pop-name">{{ srv.nombre }}</strong>
                      <span class="pop-cat">{{ srv.categoria }}</span>
                    </div>
                    <div class="pop-meta">
                      <span class="pop-count">{{ srv.citasCount }} atenciones</span>
                      <strong class="pop-income">S/ {{ srv.ingresosSoles.toLocaleString() }}</strong>
                    </div>
                  </div>

                  <div class="progress-bar-wrap">
                    <div class="progress-fill" [style.width.%]="srv.porcentaje"></div>
                  </div>
                  <span class="pct-text">{{ srv.porcentaje }}% de la demanda</span>
                </div>
              }
            </div>

            <div class="popular-footer">
              <a routerLink="/admin/servicios" class="btn-catalog">
                🩺 Administrar Catálogo y Tarifas
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard-container {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }

    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;

      .page-title {
        font-size: 1.65rem;
        font-weight: 800;
        color: #163A2C;
        margin: 0;
      }

      .page-subtitle {
        color: #64748B;
        font-size: 0.92rem;
        margin: 0.25rem 0 0 0;
      }

      .date-chip {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        font-size: 0.88rem;
        font-weight: 700;
        color: #163A2C;
      }
    }

    /* GRID DE MÉTRICAS */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.25rem;
    }

    .metric-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      border: 1px solid #E2E8F0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);

      &.highlight-card {
        background: #F0FDF4;
        border-color: #86EFAC;
      }

      .metric-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.4rem;

        &.bg-emerald { background: #E8F5E9; color: #00875A; }
        &.bg-blue { background: #E0F2FE; color: #0284C7; }
        &.bg-amber { background: #FEF3C7; color: #D97706; }
        &.bg-forest { background: #163A2C; color: #4ADE80; }
      }

      .metric-info {
        display: flex;
        flex-direction: column;

        .metric-label {
          font-size: 0.8rem;
          color: #64748B;
          font-weight: 600;
        }

        .metric-value {
          font-size: 1.55rem;
          font-weight: 800;
          color: #163A2C;
          line-height: 1.1;
        }

        .metric-sub {
          font-size: 0.75rem;
          font-weight: 600;
          margin-top: 0.2rem;

          &.text-emerald { color: #00875A; }
          &.text-blue { color: #0284C7; }
          &.text-amber { color: #D97706; }
        }
      }
    }

    /* LAYOUT 2 COLUMNAS */
    .dashboard-layout {
      display: grid;
      grid-template-columns: 1.6fr 1fr;
      gap: 1.5rem;
      align-items: start;
    }

    .card-box {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
      gap: 0.75rem;

      .card-title {
        margin: 0;
        font-size: 1.15rem;
        font-weight: 800;
        color: #163A2C;
      }

      .card-subtitle {
        margin: 0.2rem 0 0 0;
        font-size: 0.82rem;
        color: #64748B;
      }

      .btn-all-link {
        font-size: 0.82rem;
        font-weight: 700;
        color: #00875A;
        text-decoration: none;

        &:hover { text-decoration: underline; }
      }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .citas-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.85rem;

      th {
        text-align: left;
        padding: 0.75rem 0.85rem;
        background: #F8FAFC;
        color: #64748B;
        font-weight: 700;
        border-bottom: 1px solid #E2E8F0;
        font-size: 0.78rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      td {
        padding: 0.85rem;
        border-bottom: 1px solid #E2E8F0;
        color: #334155;
      }

      .time-text {
        color: #163A2C;
        font-size: 0.9rem;
      }

      .patient-cell {
        display: flex;
        flex-direction: column;

        .p-name { color: #163A2C; }
        .p-tutor { font-size: 0.75rem; color: #64748B; }
      }

      .service-tag {
        font-size: 0.78rem;
        background: #F1F5F9;
        color: #334155;
        padding: 0.2rem 0.5rem;
        border-radius: 4px;
        font-weight: 600;
      }

      .amount-text {
        color: #00875A;
        font-weight: 700;
      }

      .status-pill {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;

        &.st-atendido { background: #DCFCE7; color: #15803D; }
        &.st-consulta { background: #FEF3C7; color: #D97706; }
        &.st-confirmada { background: #E0F2FE; color: #0284C7; }
        &.st-pendiente { background: #F1F5F9; color: #64748B; }
      }
    }

    /* SERVICIOS POPULARES */
    .popular-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .popular-item {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      .pop-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;

        .pop-title-wrap {
          display: flex;
          flex-direction: column;

          .pop-name { font-size: 0.88rem; color: #163A2C; }
          .pop-cat { font-size: 0.72rem; color: #64748B; }
        }

        .pop-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;

          .pop-count { font-size: 0.75rem; color: #64748B; }
          .pop-income { font-size: 0.85rem; color: #00875A; font-weight: 800; }
        }
      }

      .progress-bar-wrap {
        height: 8px;
        background: #F1F5F9;
        border-radius: 4px;
        overflow: hidden;

        .progress-fill {
          height: 100%;
          background: #00875A;
          border-radius: 4px;
        }
      }

      .pct-text {
        font-size: 0.72rem;
        color: #64748B;
        text-align: right;
      }
    }

    .popular-footer {
      margin-top: 1.5rem;

      .btn-catalog {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        padding: 0.75rem 1rem;
        border-radius: 50px;
        color: #163A2C;
        text-decoration: none;
        font-weight: 700;
        font-size: 0.85rem;
        transition: all 0.2s;

        &:hover {
          background: #163A2C;
          color: #FFFFFF;
          border-color: #163A2C;
        }
      }
    }

    @media (max-width: 1024px) {
      .dashboard-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  fechaActual = '16 de Noviembre, 2026';

  citasHoy: CitaHoyAdmin[] = [
    {
      id: 1,
      hora: '09:00',
      paciente: 'Max (Golden Retriever)',
      tutor: 'María Fernández',
      servicio: 'Consulta y Retiro de Puntos',
      veterinario: 'Dr. Carlos Mendoza',
      monto: 60.00,
      estado: 'ATENDIDO'
    },
    {
      id: 2,
      hora: '09:45',
      paciente: 'Michi (Siamés)',
      tutor: 'Carlos Ramos',
      servicio: 'Vacunación Triple Felina',
      veterinario: 'Dr. Carlos Mendoza',
      monto: 85.00,
      estado: 'EN_CONSULTA'
    },
    {
      id: 3,
      hora: '10:30',
      paciente: 'Rocky (Bulldog Francés)',
      tutor: 'Lucía Morales',
      servicio: 'Dermatología Especializada',
      veterinario: 'Dra. Andrea Beltrán',
      monto: 120.00,
      estado: 'CONFIRMADA'
    },
    {
      id: 4,
      hora: '11:15',
      paciente: 'Luna (Labrador)',
      tutor: 'Jorge Silva',
      servicio: 'Evaluación Quirúrgica',
      veterinario: 'Dr. Carlos Mendoza',
      monto: 70.00,
      estado: 'CONFIRMADA'
    },
    {
      id: 5,
      hora: '14:30',
      paciente: 'Fundo San Pedro (Bovinos)',
      tutor: 'Agrícola San Pedro S.A.C.',
      servicio: 'Asesoría Zootécnica & TMR',
      veterinario: 'Ing. Roberto Salcedo',
      monto: 450.00,
      estado: 'PENDIENTE'
    }
  ];

  serviciosPopulares: ServicioPopular[] = [
    {
      nombre: 'Consulta Médica General',
      categoria: 'Clínica Menores',
      citasCount: 380,
      porcentaje: 38,
      ingresosSoles: 22800
    },
    {
      nombre: 'Baño, Spa y Corte Estético',
      categoria: 'Estética Canina',
      citasCount: 220,
      porcentaje: 22,
      ingresosSoles: 11000
    },
    {
      nombre: 'Vacunación Séxtuple y Rabia',
      categoria: 'Preventiva',
      citasCount: 190,
      porcentaje: 19,
      ingresosSoles: 16150
    },
    {
      nombre: 'Asesoría Zootécnica & Nutrición',
      categoria: 'Producción Pecuaria',
      citasCount: 95,
      porcentaje: 12,
      ingresosSoles: 38000
    },
    {
      nombre: 'Cirugía de Tejidos Blandos',
      categoria: 'Quirúrgica',
      citasCount: 45,
      porcentaje: 9,
      ingresosSoles: 20250
    }
  ];

  ngOnInit(): void {
    const hoy = new Date();
    this.fechaActual = hoy.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  getStatusClass(estado: string): string {
    switch (estado) {
      case 'ATENDIDO': return 'st-atendido';
      case 'EN_CONSULTA': return 'st-consulta';
      case 'CONFIRMADA': return 'st-confirmada';
      case 'PENDIENTE': return 'st-pendiente';
      default: return '';
    }
  }

  getStatusLabel(estado: string): string {
    switch (estado) {
      case 'ATENDIDO': return 'Atendido';
      case 'EN_CONSULTA': return 'En Consulta';
      case 'CONFIRMADA': return 'Confirmada';
      case 'PENDIENTE': return 'Pendiente';
      default: return estado;
    }
  }
}
