import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface TurnoVeterinario {
  id: number;
  hora: string;
  paciente: string;
  especie: string;
  raza: string;
  edad: string;
  tutor: string;
  telefono: string;
  motivo: string;
  estado: 'EN_CONSULTA' | 'EN_ESPERA' | 'PROXIMO' | 'ATENDIDO';
  alertaMedica?: string;
}

@Component({
  selector: 'app-veterinario-jornada',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="jornada-container">
      <!-- HEADER CON BIENVENIDA -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Mi Jornada Clínica</h1>
          <p class="page-subtitle">Gestión de consultas, pacientes en sala y seguimiento ambulatorio de hoy.</p>
        </div>
        <div class="header-actions">
          <span class="fecha-badge">📅 Hoy, {{ fechaActual }}</span>
        </div>
      </div>

      <!-- 4 TARJETAS DE MÉTRICAS -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon bg-emerald">📋</div>
          <div class="metric-info">
            <span class="metric-label">Pacientes Hoy</span>
            <span class="metric-value">8</span>
            <span class="metric-trend text-emerald">4 completados</span>
          </div>
        </div>

        <div class="metric-card highlight-card">
          <div class="metric-icon bg-amber">🩺</div>
          <div class="metric-info">
            <span class="metric-label">En Consulta Ahora</span>
            <span class="metric-value">1</span>
            <span class="metric-trend text-amber">Box 02 Activo</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-blue">🔍</div>
          <div class="metric-info">
            <span class="metric-label">Seguimientos</span>
            <span class="metric-value">3</span>
            <span class="metric-trend text-blue">Post-quirúrgicos</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-rose">📝</div>
          <div class="metric-info">
            <span class="metric-label">Historias Pendientes</span>
            <span class="metric-value">2</span>
            <span class="metric-trend text-rose">Por firmar evolución</span>
          </div>
        </div>
      </div>

      <!-- CONTENIDO PRINCIPAL EN 2 COLUMNAS -->
      <div class="jornada-layout">
        <!-- COLUMNA IZQUIERDA: AGENDA CLÍNICA -->
        <div class="agenda-column">
          <div class="card-box">
            <div class="card-header">
              <div class="header-left">
                <h2 class="card-title">Agenda de Pacientes</h2>
                <span class="badge-count">{{ turnos.length }} en lista</span>
              </div>
              <div class="filter-pills">
                <button class="pill-btn" [class.active]="filtroSeleccionado === 'TODOS'" (click)="filtroSeleccionado = 'TODOS'">Todos</button>
                <button class="pill-btn" [class.active]="filtroSeleccionado === 'EN_ESPERA'" (click)="filtroSeleccionado = 'EN_ESPERA'">En Espera</button>
                <button class="pill-btn" [class.active]="filtroSeleccionado === 'ATENDIDO'" (click)="filtroSeleccionado = 'ATENDIDO'">Atendidos</button>
              </div>
            </div>

            <div class="turnos-list">
              @for (turno of turnosFiltrados; track turno.id) {
                <div class="turno-item" [class.current]="turno.estado === 'EN_CONSULTA'">
                  <div class="turno-time">
                    <span class="time-text">{{ turno.hora }}</span>
                    <span class="time-tag" [ngClass]="getEstadoClass(turno.estado)">
                      {{ getEstadoLabel(turno.estado) }}
                    </span>
                  </div>

                  <div class="turno-patient">
                    <div class="patient-avatar">
                      {{ turno.especie === 'Canino' ? '🐶' : (turno.especie === 'Felino' ? '🐱' : '🐾') }}
                    </div>
                    <div class="patient-details">
                      <div class="name-row">
                        <strong class="patient-name">{{ turno.paciente }}</strong>
                        <span class="patient-meta">({{ turno.especie }} • {{ turno.raza }}, {{ turno.edad }})</span>
                      </div>
                      <div class="tutor-info">
                        <span>Tutor: <strong>{{ turno.tutor }}</strong></span>
                        <span class="dot">•</span>
                        <span>Tel: {{ turno.telefono }}</span>
                      </div>
                      <div class="motivo-tag">
                        📌 Motivo: {{ turno.motivo }}
                      </div>
                      @if (turno.alertaMedica) {
                        <div class="alert-pill">
                          ⚠️ {{ turno.alertaMedica }}
                        </div>
                      }
                    </div>
                  </div>

                  <div class="turno-actions">
                    @if (turno.estado === 'EN_ESPERA') {
                      <button class="btn-action-primary" (click)="llamarAConsulta(turno)">
                        Llamar a Box
                      </button>
                    } @else if (turno.estado === 'EN_CONSULTA') {
                      <button class="btn-action-success" (click)="marcarAtendido(turno)">
                        ✓ Finalizar
                      </button>
                    } @else {
                      <span class="badge-done">Atendido</span>
                    }
                    <a routerLink="/veterinario/historias" [queryParams]="{ paciente: turno.paciente }" class="btn-action-secondary" title="Ver Historia">
                      Ficha
                    </a>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- COLUMNA DERECHA: TARJETA VERDE OSCURO "PACIENTE ACTUAL" -->
        <div class="patient-column">
          <div class="current-patient-card">
            <div class="current-header">
              <span class="live-indicator">
                <span class="live-dot"></span>
                EN ATENCIÓN AHORA
              </span>
              <span class="consultorio-tag">Box 02</span>
            </div>

            <div class="current-avatar-wrap">
              <div class="avatar-large">🐶</div>
              <div class="current-name-block">
                <h3>{{ pacienteActual.nombre }}</h3>
                <p>{{ pacienteActual.especie }} • {{ pacienteActual.raza }}</p>
                <span class="hc-tag">HC-1048</span>
              </div>
            </div>

            <div class="vital-signs-grid">
              <div class="vital-box">
                <span class="vital-label">Peso</span>
                <span class="vital-value">{{ pacienteActual.peso }}</span>
              </div>
              <div class="vital-box">
                <span class="vital-label">Temp.</span>
                <span class="vital-value">{{ pacienteActual.temperatura }}</span>
              </div>
              <div class="vital-box">
                <span class="vital-label">FC</span>
                <span class="vital-value">{{ pacienteActual.fc }}</span>
              </div>
              <div class="vital-box">
                <span class="vital-label">FR</span>
                <span class="vital-value">{{ pacienteActual.fr }}</span>
              </div>
            </div>

            <div class="patient-card-body">
              <div class="info-group">
                <span class="label">Propietario / Tutor:</span>
                <p class="val">{{ pacienteActual.tutor }} ({{ pacienteActual.telefono }})</p>
              </div>

              <div class="info-group">
                <span class="label">Motivo de Consulta:</span>
                <p class="val">{{ pacienteActual.motivo }}</p>
              </div>

              <div class="alert-box">
                <span class="alert-title">🚨 ALERTA MÉDICA CLÍNICA:</span>
                <p class="alert-desc">{{ pacienteActual.alerta }}</p>
              </div>
            </div>

            <div class="current-actions">
              <a routerLink="/veterinario/historias" [queryParams]="{ id: 1048, paciente: pacienteActual.nombre }" class="btn-open-hc">
                <span>📖 Abrir historia clínica</span>
                <span class="arrow">→</span>
              </a>
              <a routerLink="/veterinario/recetas" [queryParams]="{ paciente: pacienteActual.nombre, tutor: pacienteActual.tutor }" class="btn-emit-rx">
                <span>💊 Emitir Receta Médica</span>
              </a>
            </div>
          </div>

          <!-- TARJETA RÁPIDA: RECORDATORIOS QUIRÚRGICOS -->
          <div class="quick-reminder-card">
            <h4>📋 Próximas Cirugías Programadas</h4>
            <ul>
              <li>
                <strong>15:30</strong> - Profilaxis dental ultrasónica (Gato Silvestre)
              </li>
              <li>
                <strong>17:00</strong> - Ovariohisterectomía programada (Canina Luna)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .jornada-container {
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

      .fecha-badge {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        font-size: 0.88rem;
        font-weight: 600;
        color: #163A2C;
        box-shadow: 0 2px 6px rgba(0,0,0,0.03);
      }
    }

    /* MÉTRICAS GRID */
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
      transition: transform 0.2s;

      &:hover {
        transform: translateY(-2px);
      }

      &.highlight-card {
        border-color: #FCD34D;
        background: #FFFBEB;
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
        &.bg-amber { background: #FEF3C7; color: #D97706; }
        &.bg-blue { background: #E0F2FE; color: #0284C7; }
        &.bg-rose { background: #FFE4E6; color: #E11D48; }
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
          font-size: 1.6rem;
          font-weight: 800;
          color: #163A2C;
          line-height: 1.1;
        }

        .metric-trend {
          font-size: 0.75rem;
          font-weight: 600;
          margin-top: 0.2rem;

          &.text-emerald { color: #00875A; }
          &.text-amber { color: #D97706; }
          &.text-blue { color: #0284C7; }
          &.text-rose { color: #E11D48; }
        }
      }
    }

    /* LAYOUT 2 COLUMNAS */
    .jornada-layout {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 1.5rem;
      align-items: start;
    }

    .card-box {
      background: #FFFFFF;
      border-radius: 16px;
      border: 1px solid #E2E8F0;
      box-shadow: 0 4px 14px rgba(0,0,0,0.03);
      padding: 1.5rem;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
      gap: 0.75rem;

      .header-left {
        display: flex;
        align-items: center;
        gap: 0.75rem;

        .card-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #163A2C;
          margin: 0;
        }

        .badge-count {
          background: #E8F5E9;
          color: #00875A;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: 20px;
        }
      }

      .filter-pills {
        display: flex;
        gap: 0.35rem;

        .pill-btn {
          border: 1px solid #E2E8F0;
          background: #F8FAFC;
          color: #64748B;
          padding: 0.35rem 0.75rem;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;

          &.active, &:hover {
            background: #163A2C;
            color: #FFFFFF;
            border-color: #163A2C;
          }
        }
      }
    }

    .turnos-list {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .turno-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      transition: all 0.2s;

      &.current {
        background: #F0FDF4;
        border-color: #86EFAC;
        box-shadow: 0 4px 12px rgba(0, 135, 90, 0.08);
      }

      &:hover {
        border-color: #CBD5E1;
      }
    }

    .turno-time {
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 75px;

      .time-text {
        font-size: 0.95rem;
        font-weight: 800;
        color: #163A2C;
      }

      .time-tag {
        font-size: 0.68rem;
        font-weight: 700;
        padding: 0.15rem 0.5rem;
        border-radius: 20px;
        margin-top: 0.25rem;
        text-transform: uppercase;

        &.tag-consulta { background: #FEF3C7; color: #D97706; }
        &.tag-espera { background: #E0F2FE; color: #0284C7; }
        &.tag-proximo { background: #F1F5F9; color: #64748B; }
        &.tag-atendido { background: #DCFCE7; color: #15803D; }
      }
    }

    .turno-patient {
      display: flex;
      align-items: flex-start;
      gap: 0.85rem;
      flex: 1;

      .patient-avatar {
        font-size: 1.6rem;
        background: #FFFFFF;
        width: 42px;
        height: 42px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        border: 1px solid #E2E8F0;
      }

      .patient-details {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;

        .name-row {
          display: flex;
          align-items: baseline;
          gap: 0.4rem;

          .patient-name {
            font-size: 0.95rem;
            color: #163A2C;
          }

          .patient-meta {
            font-size: 0.8rem;
            color: #64748B;
          }
        }

        .tutor-info {
          font-size: 0.8rem;
          color: #475569;
          display: flex;
          align-items: center;
          gap: 0.35rem;

          .dot { color: #CBD5E1; }
        }

        .motivo-tag {
          font-size: 0.78rem;
          color: #00875A;
          font-weight: 600;
          background: #E8F5E9;
          display: inline-block;
          padding: 0.15rem 0.5rem;
          border-radius: 6px;
          margin-top: 0.2rem;
          width: fit-content;
        }

        .alert-pill {
          font-size: 0.74rem;
          font-weight: 700;
          color: #DC2626;
          background: #FEE2E2;
          padding: 0.15rem 0.5rem;
          border-radius: 6px;
          margin-top: 0.2rem;
          width: fit-content;
        }
      }
    }

    .turno-actions {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      min-width: 95px;

      .btn-action-primary {
        background: #00875A;
        color: #fff;
        border: none;
        padding: 0.45rem 0.8rem;
        border-radius: 50px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.2s;

        &:hover { background: #00A36C; }
      }

      .btn-action-success {
        background: #163A2C;
        color: #4ADE80;
        border: 1px solid #4ADE80;
        padding: 0.45rem 0.8rem;
        border-radius: 50px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
      }

      .btn-action-secondary {
        background: #FFFFFF;
        color: #163A2C;
        border: 1px solid #CBD5E1;
        padding: 0.35rem 0.8rem;
        border-radius: 50px;
        font-size: 0.78rem;
        font-weight: 600;
        text-align: center;
        text-decoration: none;

        &:hover { background: #F1F5F9; }
      }

      .badge-done {
        text-align: center;
        font-size: 0.75rem;
        font-weight: 700;
        color: #15803D;
        background: #DCFCE7;
        padding: 0.3rem 0.6rem;
        border-radius: 20px;
      }
    }

    /* COLUMNA DERECHA: TARJETA PACIENTE ACTUAL */
    .patient-column {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .current-patient-card {
      background: #163A2C;
      color: #FFFFFF;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 10px 25px rgba(22, 58, 44, 0.25);
    }

    .current-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);

      .live-indicator {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.75rem;
        font-weight: 800;
        color: #4ADE80;
        letter-spacing: 0.05em;

        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #4ADE80;
          box-shadow: 0 0 8px #4ADE80;
          animation: pulse 1.5s infinite;
        }
      }

      .consultorio-tag {
        background: rgba(255, 255, 255, 0.15);
        color: #fff;
        font-size: 0.75rem;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;
        font-weight: 600;
      }
    }

    .current-avatar-wrap {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.25rem;

      .avatar-large {
        font-size: 2.2rem;
        width: 60px;
        height: 60px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid rgba(74, 222, 128, 0.4);
      }

      .current-name-block {
        h3 {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 800;
          color: #FFFFFF;
        }

        p {
          margin: 0.2rem 0 0.4rem 0;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.75);
        }

        .hc-tag {
          font-size: 0.72rem;
          background: #00875A;
          color: #fff;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          font-weight: 700;
        }
      }
    }

    .vital-signs-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.5rem;
      margin-bottom: 1.25rem;

      .vital-box {
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        padding: 0.6rem 0.4rem;
        text-align: center;

        .vital-label {
          display: block;
          font-size: 0.68rem;
          color: rgba(255, 255, 255, 0.6);
          font-weight: 600;
          text-transform: uppercase;
        }

        .vital-value {
          display: block;
          font-size: 0.95rem;
          font-weight: 800;
          color: #4ADE80;
          margin-top: 0.15rem;
        }
      }
    }

    .patient-card-body {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      margin-bottom: 1.5rem;

      .info-group {
        .label {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.6);
          display: block;
        }
        .val {
          margin: 0.15rem 0 0 0;
          font-size: 0.88rem;
          font-weight: 600;
          color: #FFFFFF;
        }
      }

      .alert-box {
        background: rgba(239, 68, 68, 0.2);
        border: 1px solid rgba(239, 68, 68, 0.4);
        padding: 0.75rem;
        border-radius: 10px;

        .alert-title {
          font-size: 0.75rem;
          font-weight: 800;
          color: #FCA5A5;
          display: block;
        }

        .alert-desc {
          margin: 0.25rem 0 0 0;
          font-size: 0.82rem;
          color: #FFFFFF;
        }
      }
    }

    .current-actions {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;

      .btn-open-hc {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        background: #00875A;
        color: #FFFFFF;
        text-decoration: none;
        padding: 0.8rem 1rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.92rem;
        transition: all 0.2s;
        box-shadow: 0 4px 12px rgba(0, 135, 90, 0.4);

        &:hover {
          background: #00A36C;
          transform: translateY(-2px);
        }
      }

      .btn-emit-rx {
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.1);
        color: #FFFFFF;
        text-decoration: none;
        padding: 0.65rem 1rem;
        border-radius: 50px;
        font-weight: 600;
        font-size: 0.85rem;
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: all 0.2s;

        &:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      }
    }

    .quick-reminder-card {
      background: #FFFFFF;
      border-radius: 16px;
      border: 1px solid #E2E8F0;
      padding: 1.25rem;

      h4 {
        margin: 0 0 0.75rem 0;
        font-size: 0.95rem;
        font-weight: 800;
        color: #163A2C;
      }

      ul {
        margin: 0;
        padding-left: 1.2rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-size: 0.85rem;
        color: #475569;

        strong {
          color: #00875A;
        }
      }
    }

    @media (max-width: 1024px) {
      .jornada-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class VeterinarioJornadaComponent implements OnInit {
  fechaActual = '16 de Noviembre, 2026';
  filtroSeleccionado: 'TODOS' | 'EN_ESPERA' | 'ATENDIDO' = 'TODOS';

  pacienteActual = {
    nombre: 'Max',
    especie: 'Canino',
    raza: 'Golden Retriever',
    edad: '3 años',
    peso: '28.5 kg',
    temperatura: '38.6 °C',
    fc: '94 lpm',
    fr: '24 rpm',
    tutor: 'María Fernández',
    telefono: '987 654 321',
    motivo: 'Control postquirúrgico y retiro de puntos',
    alerta: 'Alérgico a Penicilina. Sedación ligera con protocolo especial.'
  };

  turnos: TurnoVeterinario[] = [
    {
      id: 1,
      hora: '09:00',
      paciente: 'Max',
      especie: 'Canino',
      raza: 'Golden Retriever',
      edad: '3 años',
      tutor: 'María Fernández',
      telefono: '987 654 321',
      motivo: 'Control postquirúrgico y retiro de puntos',
      estado: 'EN_CONSULTA',
      alertaMedica: 'Alérgico a Penicilina'
    },
    {
      id: 2,
      hora: '09:45',
      paciente: 'Michi',
      especie: 'Felino',
      raza: 'Siamés',
      edad: '2 años',
      tutor: 'Carlos Ramos',
      telefono: '912 345 678',
      motivo: 'Vacunación Triple Felina + Desparasitación',
      estado: 'EN_ESPERA'
    },
    {
      id: 3,
      hora: '10:30',
      paciente: 'Rocky',
      especie: 'Canino',
      raza: 'Bulldog Francés',
      edad: '4 años',
      tutor: 'Lucía Morales',
      telefono: '945 123 789',
      motivo: 'Dermatitis alérgica en pliegues y patas',
      estado: 'EN_ESPERA',
      alertaMedica: 'Sensibilidad a corticoides'
    },
    {
      id: 4,
      hora: '11:15',
      paciente: 'Luna',
      especie: 'Canino',
      raza: 'Labrador Retriever',
      edad: '1 año',
      tutor: 'Jorge Silva',
      telefono: '978 456 123',
      motivo: 'Evaluación pre-quirúrgica de esterilización',
      estado: 'PROXIMO'
    },
    {
      id: 5,
      hora: '08:15',
      paciente: 'Simba',
      especie: 'Felino',
      raza: 'Europeo Común',
      edad: '5 años',
      tutor: 'Rosa Gómez',
      telefono: '933 222 111',
      motivo: 'Control renal periódico y bioquímica sanguínea',
      estado: 'ATENDIDO'
    }
  ];

  ngOnInit(): void {
    const hoy = new Date();
    this.fechaActual = hoy.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  get turnosFiltrados(): TurnoVeterinario[] {
    if (this.filtroSeleccionado === 'TODOS') return this.turnos;
    return this.turnos.filter(t => t.estado === this.filtroSeleccionado);
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'EN_CONSULTA': return 'tag-consulta';
      case 'EN_ESPERA': return 'tag-espera';
      case 'PROXIMO': return 'tag-proximo';
      case 'ATENDIDO': return 'tag-atendido';
      default: return '';
    }
  }

  getEstadoLabel(estado: string): string {
    switch (estado) {
      case 'EN_CONSULTA': return 'En Consulta';
      case 'EN_ESPERA': return 'En Sala';
      case 'PROXIMO': return 'Programado';
      case 'ATENDIDO': return 'Finalizado';
      default: return estado;
    }
  }

  llamarAConsulta(turno: TurnoVeterinario): void {
    turno.estado = 'EN_CONSULTA';
    this.pacienteActual = {
      nombre: turno.paciente,
      especie: turno.especie,
      raza: turno.raza,
      edad: turno.edad,
      peso: '25.0 kg',
      temperatura: '38.5 °C',
      fc: '90 lpm',
      fr: '22 rpm',
      tutor: turno.tutor,
      telefono: turno.telefono,
      motivo: turno.motivo,
      alerta: turno.alertaMedica || 'Sin alergias conocidas registradas'
    };
  }

  marcarAtendido(turno: TurnoVeterinario): void {
    turno.estado = 'ATENDIDO';
  }
}
