import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recepcion-resumen',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="recepcion-resumen-container">
      
      <!-- CABECERA -->
      <div class="view-header">
        <div>
          <span class="header-tag">Control Operativo Diario</span>
          <h1 class="header-title">Resumen de Recepción y Triaje</h1>
          <p class="header-desc">Monitoreo de flujo de pacientes, tiempos de espera y recaudación en caja hoy.</p>
        </div>
        <div class="header-date-badge">
          📅 <strong>Hoy: 18 de Noviembre, 2026</strong>
        </div>
      </div>

      <!-- 4 TARJETAS SUPERIORES DE MÉTRICAS -->
      <section class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon-wrap blue">📅</div>
          <div class="metric-data">
            <span class="metric-val">12</span>
            <span class="metric-lbl">Citas de Hoy</span>
          </div>
          <span class="metric-indicator positive">+3 vs ayer</span>
        </div>

        <div class="metric-card">
          <div class="metric-icon-wrap orange">⏳</div>
          <div class="metric-data">
            <span class="metric-val">3</span>
            <span class="metric-lbl">En Sala de Espera</span>
          </div>
          <span class="metric-indicator alert">Atención activa</span>
        </div>

        <div class="metric-card">
          <div class="metric-icon-wrap emerald">✅</div>
          <div class="metric-data">
            <span class="metric-val">7</span>
            <span class="metric-lbl">Pacientes Atendidos</span>
          </div>
          <span class="metric-indicator success">58% completado</span>
        </div>

        <div class="metric-card">
          <div class="metric-icon-wrap green">💵</div>
          <div class="metric-data">
            <span class="metric-val currency">S/ 1,480.00</span>
            <span class="metric-lbl">Caja del Día (S/)</span>
          </div>
          <span class="metric-indicator positive">Meta: S/ 1,800.00</span>
        </div>
      </section>

      <!-- 2 COLUMNAS: PRÓXIMAS CITAS (IZQUIERDA) & ACCIONES RÁPIDAS (DERECHA) -->
      <div class="main-two-columns">
        
        <!-- COLUMNA IZQUIERDA: LISTA DE PRÓXIMAS CITAS -->
        <section class="appointments-column">
          <div class="card-header-bar">
            <div>
              <h2 class="column-title">Próximas Citas y Turnos de Triaje</h2>
              <p class="column-desc">Estado en tiempo real de los pacientes en clínica.</p>
            </div>
            <a routerLink="/recepcion/agenda" class="link-more">Ver agenda completa →</a>
          </div>

          <div class="citas-flow-list">
            @for (cita of citasHoy; track cita.id) {
              <div class="cita-flow-item" [class.espera]="cita.estado === 'En espera'">
                <div class="time-block">
                  <span class="time-hour">{{ cita.hora }}</span>
                  <span class="time-order">Turno #{{ cita.id }}</span>
                </div>

                <div class="patient-block">
                  <div class="patient-name-row">
                    <strong class="patient-name">🐾 {{ cita.paciente }}</strong>
                    <span class="specie-pill">{{ cita.especie }}</span>
                  </div>
                  <span class="owner-name">Propietario: {{ cita.propietario }} • {{ cita.telefono }}</span>
                  <span class="service-name">🩺 {{ cita.servicio }}</span>
                </div>

                <div class="doctor-block">
                  <span class="doc-label">Atiende:</span>
                  <strong class="doc-name">{{ cita.doctor }}</strong>
                </div>

                <div class="status-action-block">
                  <span class="badge-status" [ngClass]="obtenerClaseEstado(cita.estado)">
                    {{ cita.estado }}
                  </span>
                  <button type="button" class="btn-change-status" (click)="avanzarEstado(cita)">
                    {{ cita.estado === 'En espera' ? 'Pasar a Consulta' : (cita.estado === 'En consulta' ? 'Finalizar' : 'Llamar') }}
                  </button>
                </div>
              </div>
            }
          </div>
        </section>

        <!-- COLUMNA DERECHA: TARJETA OSCURA DE ACCIONES RÁPIDAS -->
        <aside class="quick-actions-column">
          <div class="quick-actions-card">
            <div class="qa-header">
              <span class="qa-badge">Operaciones Inmediatas</span>
              <h3 class="qa-title">Acciones Rápidas</h3>
              <p class="qa-desc">Accesos directos de admisión, turnos y cobranza en mostrador.</p>
            </div>

            <div class="qa-buttons-stack">
              <button type="button" class="btn-qa emerald" routerLink="/recepcion/agenda" [queryParams]="{ accion: 'nueva' }">
                <span class="qa-btn-icon">📅</span>
                <div class="qa-btn-text">
                  <strong>+ Nueva Cita</strong>
                  <small>Agendar turno regular o de urgencia</small>
                </div>
                <span class="qa-arrow">→</span>
              </button>

              <button type="button" class="btn-qa forest" routerLink="/recepcion/clientes" [queryParams]="{ accion: 'nuevo' }">
                <span class="qa-btn-icon">👤</span>
                <div class="qa-btn-text">
                  <strong>+ Registrar Cliente</strong>
                  <small>Crear nueva ficha de propietario y mascota</small>
                </div>
                <span class="qa-arrow">→</span>
              </button>

              <button type="button" class="btn-qa gold" routerLink="/recepcion/caja" [queryParams]="{ accion: 'cobrar' }">
                <span class="qa-btn-icon">💵</span>
                <div class="qa-btn-text">
                  <strong>+ Cobrar Atención</strong>
                  <small>Emitir recibo y registrar pago en caja</small>
                </div>
                <span class="qa-arrow">→</span>
              </button>
            </div>

            <div class="qa-info-banner">
              <span class="info-icon">💡</span>
              <div class="info-content">
                <strong>Recordatorio de Turno</strong>
                <p>Las consultas de urgencia 24h tienen prioridad inmediata sobre citas programadas en sala de triaje.</p>
              </div>
            </div>
          </div>
        </aside>

      </div>

    </div>
  `,
  styles: [`
    .recepcion-resumen-container {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .view-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .header-tag {
        font-size: 0.75rem;
        font-weight: 800;
        color: #00875A;
        text-transform: uppercase;
        background: #DCFCE7;
        padding: 0.25rem 0.65rem;
        border-radius: 50px;
        display: inline-block;
        margin-bottom: 0.35rem;
      }

      .header-title {
        font-size: 1.85rem;
        font-weight: 800;
        color: #163A2C;
        margin: 0 0 0.25rem;
      }

      .header-desc {
        font-size: 0.95rem;
        color: #64748B;
        margin: 0;
      }

      .header-date-badge {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        padding: 0.6rem 1.25rem;
        border-radius: 50px;
        font-size: 0.88rem;
        color: #163A2C;
        box-shadow: 0 2px 6px rgba(0,0,0,0.03);
      }
    }

    /* 4 MÉTRICAS */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }

    .metric-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem 1.35rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
      display: flex;
      flex-direction: column;
      position: relative;

      .metric-icon-wrap {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.3rem;
        margin-bottom: 0.85rem;

        &.blue { background: #E0F2FE; }
        &.orange { background: #FFEDD5; }
        &.emerald { background: #DCFCE7; }
        &.green { background: #DCFCE7; }
      }

      .metric-data {
        .metric-val {
          font-size: 1.85rem;
          font-weight: 800;
          color: #163A2C;
          display: block;
          line-height: 1.1;

          &.currency {
            font-size: 1.55rem;
            color: #00875A;
          }
        }

        .metric-lbl {
          font-size: 0.82rem;
          color: #64748B;
          font-weight: 600;
        }
      }

      .metric-indicator {
        margin-top: 0.85rem;
        font-size: 0.74rem;
        font-weight: 700;
        padding: 0.2rem 0.55rem;
        border-radius: 50px;
        width: fit-content;

        &.positive { background: #F1F5F9; color: #475569; }
        &.alert { background: #FEF3C7; color: #92400E; }
        &.success { background: #DCFCE7; color: #14532D; }
      }
    }

    /* 2 COLUMNAS */
    .main-two-columns {
      display: grid;
      grid-template-columns: 1.75fr 1fr;
      gap: 1.75rem;
    }

    /* COLUMNA IZQUIERDA */
    .appointments-column {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);

      .card-header-bar {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: 1.5rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid #E2E8F0;

        .column-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #163A2C;
          margin: 0 0 0.2rem;
        }

        .column-desc {
          font-size: 0.82rem;
          color: #64748B;
          margin: 0;
        }

        .link-more {
          font-size: 0.82rem;
          color: #00875A;
          font-weight: 700;
          text-decoration: none;

          &:hover { text-decoration: underline; }
        }
      }
    }

    .citas-flow-list {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }

    .cita-flow-item {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: 1rem 1.25rem;
      border-radius: 14px;
      background: #F9F8F6;
      border: 1px solid #E2E8F0;
      transition: all 0.2s ease;

      &:hover {
        border-color: #86EFAC;
        background: #FFFFFF;
        box-shadow: 0 4px 12px rgba(0,0,0,0.04);
      }

      &.espera {
        border-left: 4px solid #F59E0B;
      }

      .time-block {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 70px;

        .time-hour {
          font-size: 1.05rem;
          font-weight: 800;
          color: #163A2C;
        }

        .time-order {
          font-size: 0.68rem;
          color: #64748B;
          font-weight: 600;
        }
      }

      .patient-block {
        flex: 1;

        .patient-name-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;

          .patient-name {
            font-size: 0.98rem;
            color: #1E293B;
          }

          .specie-pill {
            font-size: 0.68rem;
            background: #E2E8F0;
            padding: 0.15rem 0.45rem;
            border-radius: 4px;
            color: #475569;
          }
        }

        .owner-name {
          font-size: 0.78rem;
          color: #64748B;
          display: block;
          margin-top: 0.15rem;
        }

        .service-name {
          font-size: 0.78rem;
          color: #00875A;
          font-weight: 600;
          display: block;
          margin-top: 0.15rem;
        }
      }

      .doctor-block {
        display: flex;
        flex-direction: column;

        .doc-label {
          font-size: 0.68rem;
          text-transform: uppercase;
          color: #64748B;
          font-weight: 600;
        }

        .doc-name {
          font-size: 0.88rem;
          color: #1E293B;
        }
      }

      .status-action-block {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.4rem;

        .badge-status {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.25rem 0.65rem;
          border-radius: 50px;

          &.status-espera { background: #FEF3C7; color: #92400E; }
          &.status-consulta { background: #E0F2FE; color: #0369A1; }
          &.status-confirmada { background: #DCFCE7; color: #14532D; }
          &.status-pendiente { background: #F1F5F9; color: #475569; }
        }

        .btn-change-status {
          background: #163A2C;
          color: #FFFFFF;
          border: none;
          padding: 0.35rem 0.75rem;
          border-radius: 50px;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease;

          &:hover { background: #00875A; }
        }
      }
    }

    /* COLUMNA DERECHA: TARJETA OSCURA */
    .quick-actions-column {
      .quick-actions-card {
        background: linear-gradient(135deg, #163A2C 0%, #1B4332 100%);
        color: #FFFFFF;
        border-radius: 16px;
        padding: 2rem 1.75rem;
        box-shadow: 0 10px 25px rgba(22, 58, 44, 0.2);
        display: flex;
        flex-direction: column;
        gap: 1.75rem;

        .qa-header {
          .qa-badge {
            font-size: 0.72rem;
            font-weight: 800;
            color: #4ADE80;
            background: rgba(74, 222, 128, 0.15);
            padding: 0.25rem 0.65rem;
            border-radius: 50px;
            text-transform: uppercase;
            display: inline-block;
            margin-bottom: 0.5rem;
          }

          .qa-title {
            font-size: 1.45rem;
            font-weight: 800;
            margin: 0 0 0.35rem;
          }

          .qa-desc {
            font-size: 0.85rem;
            color: rgba(255, 255, 255, 0.75);
            margin: 0;
            line-height: 1.4;
          }
        }

        .qa-buttons-stack {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;

          .btn-qa {
            display: flex;
            align-items: center;
            gap: 0.85rem;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 14px;
            padding: 1rem 1.15rem;
            color: #FFFFFF;
            cursor: pointer;
            text-align: left;
            text-decoration: none;
            transition: all 0.25s ease;

            .qa-btn-icon {
              font-size: 1.5rem;
            }

            .qa-btn-text {
              flex: 1;

              strong {
                display: block;
                font-size: 0.95rem;
                margin-bottom: 0.15rem;
              }

              small {
                font-size: 0.74rem;
                color: rgba(255, 255, 255, 0.7);
                display: block;
              }
            }

            .qa-arrow {
              font-size: 1.1rem;
              color: rgba(255, 255, 255, 0.5);
              transition: transform 0.2s ease;
            }

            &:hover {
              background: rgba(255, 255, 255, 0.18);
              transform: translateX(4px);

              .qa-arrow {
                transform: translateX(4px);
                color: #FFFFFF;
              }
            }

            &.emerald:hover { border-color: #4ADE80; }
            &.forest:hover { border-color: #86EFAC; }
            &.gold:hover { border-color: #FCD34D; }
          }
        }

        .qa-info-banner {
          display: flex;
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 12px;
          padding: 1rem;

          .info-icon { font-size: 1.25rem; }

          .info-content {
            strong { font-size: 0.82rem; color: #FCD34D; display: block; margin-bottom: 0.2rem; }
            p { font-size: 0.76rem; color: rgba(255, 255, 255, 0.8); margin: 0; line-height: 1.4; }
          }
        }
      }
    }

    @media (max-width: 1200px) {
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
      .main-two-columns { grid-template-columns: 1fr; }
    }

    @media (max-width: 600px) {
      .metrics-grid { grid-template-columns: 1fr; }
      .cita-flow-item { flex-direction: column; align-items: flex-start; }
      .status-action-block { align-items: flex-start; }
    }
  `]
})
export class RecepcionResumenComponent implements OnInit {
  citasHoy = [
    {
      id: 1,
      hora: '09:00 AM',
      paciente: 'Max',
      especie: 'Canino - Golden Retriever',
      propietario: 'María Fernández',
      telefono: '987654321',
      servicio: 'Consulta Médica General',
      doctor: 'Dr. Carlos Mendoza',
      estado: 'En espera'
    },
    {
      id: 2,
      hora: '10:30 AM',
      paciente: 'Thor',
      especie: 'Canino - Pastor Alemán',
      propietario: 'Juan Pérez',
      telefono: '981122334',
      servicio: 'Vacunación Séxtuple',
      doctor: 'Dr. Carlos Mendoza',
      estado: 'En consulta'
    },
    {
      id: 3,
      hora: '11:15 AM',
      paciente: 'Luna',
      especie: 'Felino - Siamés',
      propietario: 'María Fernández',
      telefono: '987654321',
      servicio: 'Control Antiparasitario',
      doctor: 'Dra. Patricia Wong',
      estado: 'Confirmada'
    },
    {
      id: 4,
      hora: '12:00 PM',
      paciente: 'Michi',
      especie: 'Felino - Persa',
      propietario: 'Lucía Gómez',
      telefono: '972233445',
      servicio: 'Baño Dermatológico',
      doctor: 'Dra. Patricia Wong',
      estado: 'Pendiente'
    }
  ];

  ngOnInit(): void {}

  obtenerClaseEstado(estado: string): string {
    switch (estado) {
      case 'En espera': return 'status-espera';
      case 'En consulta': return 'status-consulta';
      case 'Confirmada': return 'status-confirmada';
      case 'Pendiente': return 'status-pendiente';
      default: return '';
    }
  }

  avanzarEstado(cita: any): void {
    if (cita.estado === 'En espera') {
      cita.estado = 'En consulta';
    } else if (cita.estado === 'En consulta') {
      cita.estado = 'Confirmada';
    } else {
      cita.estado = 'En espera';
    }
  }
}

