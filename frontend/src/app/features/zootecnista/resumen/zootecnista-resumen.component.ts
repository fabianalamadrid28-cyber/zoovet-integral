import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface LoteResumen {
  id: number;
  codigo: string;
  nombre: string;
  especieRaza: string;
  cabezas: number;
  condicionCorporal: string;
  racion: string;
  rendimiento: string;
  estado: 'OPTIMO' | 'OBSERVACION' | 'CUARENTENA';
}

@Component({
  selector: 'app-zootecnista-resumen',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="zootecnia-resumen-container">
      <!-- HEADER -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Resumen Zootécnico & Operaciones</h1>
          <p class="page-subtitle">Monitoreo productivo, estado de hatos pecuarios y cronograma técnico de campo.</p>
        </div>
        <div class="header-badge">
          <span class="fundo-badge">🚜 Fundo San Pedro • Región Lima Este</span>
        </div>
      </div>

      <!-- 4 TARJETAS DE MÉTRICAS -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon bg-emerald">🐄</div>
          <div class="metric-info">
            <span class="metric-label">Animales Activos</span>
            <span class="metric-value">420</span>
            <span class="metric-sub text-emerald">3 hatos pecuarios</span>
          </div>
        </div>

        <div class="metric-card highlight-card">
          <div class="metric-icon bg-amber">🥛</div>
          <div class="metric-info">
            <span class="metric-label">Producción Láctea Hoy</span>
            <span class="metric-value">3,450 L</span>
            <span class="metric-sub text-emerald">↑ +4.8% vs semana pasada</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-blue">🌽</div>
          <div class="metric-info">
            <span class="metric-label">Raciones Conformes</span>
            <span class="metric-value">98.2%</span>
            <span class="metric-sub text-blue">TMR balanceada</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-rose">⚠️</div>
          <div class="metric-info">
            <span class="metric-label">Alertas de Campo</span>
            <span class="metric-value">2</span>
            <span class="metric-sub text-rose">Lotes en observación</span>
          </div>
        </div>
      </div>

      <!-- CONTENIDO PRINCIPAL EN 2 COLUMNAS -->
      <div class="resumen-layout">
        <!-- COLUMNA IZQUIERDA: ESTADO DE LOTES -->
        <div class="lotes-column">
          <div class="card-box">
            <div class="card-header">
              <div>
                <h2 class="card-title">Estado de Lotes Pecuarios</h2>
                <p class="card-subtitle">Seguimiento biológico y productivo por grupo de manejo.</p>
              </div>
              <a routerLink="/zootecnista/inventario" class="btn-link-all">
                Ver inventario completo →
              </a>
            </div>

            <div class="lotes-table-wrap">
              <table class="lotes-table">
                <thead>
                  <tr>
                    <th>Lote / Código</th>
                    <th>Especie / Raza</th>
                    <th>Cabezas</th>
                    <th>Cond. Corporal</th>
                    <th>Ración Actual</th>
                    <th>Rendimiento</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  @for (lote of lotes; track lote.id) {
                    <tr>
                      <td>
                        <div class="lote-code-block">
                          <strong class="code-name">{{ lote.nombre }}</strong>
                          <span class="code-tag">{{ lote.codigo }}</span>
                        </div>
                      </td>
                      <td>{{ lote.especieRaza }}</td>
                      <td>
                        <strong>{{ lote.cabezas }}</strong>
                      </td>
                      <td>
                        <span class="cc-badge">{{ lote.condicionCorporal }}</span>
                      </td>
                      <td>{{ lote.racion }}</td>
                      <td>
                        <span class="rendimiento-text">{{ lote.rendimiento }}</span>
                      </td>
                      <td>
                        <span class="status-pill" [ngClass]="getStatusClass(lote.estado)">
                          {{ getStatusLabel(lote.estado) }}
                        </span>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- COLUMNA DERECHA: PLAN DE HOY (AGENDA HORARIA TÉCNICA) -->
        <div class="plan-column">
          <div class="plan-card">
            <div class="plan-header">
              <span class="plan-label">CRONOGRAMA DE CAMPO</span>
              <h3 class="plan-title">Plan Técnico de Hoy</h3>
              <span class="plan-date">📅 {{ fechaHoy }}</span>
            </div>

            <div class="schedule-timeline">
              @for (act of actividadesHoy; track act.hora) {
                <div class="activity-item" [class.done]="act.completada">
                  <div class="time-col">
                    <span class="time-str">{{ act.hora }}</span>
                    @if (act.completada) {
                      <span class="check-icon">✓</span>
                    } @else {
                      <span class="pending-dot"></span>
                    }
                  </div>
                  <div class="activity-content">
                    <strong class="act-title">{{ act.titulo }}</strong>
                    <p class="act-desc">{{ act.descripcion }}</p>
                    <span class="act-lote">{{ act.lote }}</span>
                  </div>
                </div>
              }
            </div>

            <div class="plan-footer">
              <a routerLink="/zootecnista/nutricion" class="btn-plan-action">
                🌽 Ir a Control de Nutrición
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .zootecnia-resumen-container {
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

      .fundo-badge {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        font-size: 0.88rem;
        font-weight: 700;
        color: #163A2C;
        box-shadow: 0 2px 6px rgba(0,0,0,0.03);
      }
    }

    /* GRID MÉTRICAS */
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
        border-color: #86EFAC;
        background: #F0FDF4;
      }

      .metric-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;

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

        .metric-sub {
          font-size: 0.75rem;
          font-weight: 600;
          margin-top: 0.2rem;

          &.text-emerald { color: #00875A; }
          &.text-blue { color: #0284C7; }
          &.text-rose { color: #E11D48; }
        }
      }
    }

    /* LAYOUT 2 COLUMNAS */
    .resumen-layout {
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

      .btn-link-all {
        font-size: 0.82rem;
        font-weight: 700;
        color: #00875A;
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .lotes-table-wrap {
      overflow-x: auto;
    }

    .lotes-table {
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

      .lote-code-block {
        display: flex;
        flex-direction: column;

        .code-name {
          color: #163A2C;
          font-weight: 700;
        }

        .code-tag {
          font-size: 0.72rem;
          color: #00875A;
          font-weight: 700;
        }
      }

      .cc-badge {
        background: #F1F5F9;
        color: #475569;
        padding: 0.15rem 0.5rem;
        border-radius: 4px;
        font-size: 0.78rem;
        font-weight: 700;
      }

      .rendimiento-text {
        font-weight: 700;
        color: #163A2C;
      }

      .status-pill {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;

        &.st-optimo {
          background: #DCFCE7;
          color: #15803D;
        }

        &.st-observacion {
          background: #FEF3C7;
          color: #B45309;
        }

        &.st-cuarentena {
          background: #FEE2E2;
          color: #DC2626;
        }
      }
    }

    /* COLUMNA DERECHA: PLAN DE HOY */
    .plan-card {
      background: #163A2C;
      color: #FFFFFF;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 10px 25px rgba(22, 58, 44, 0.25);
    }

    .plan-header {
      margin-bottom: 1.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);

      .plan-label {
        font-size: 0.72rem;
        font-weight: 800;
        color: #4ADE80;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        display: block;
      }

      .plan-title {
        margin: 0.25rem 0 0.15rem 0;
        font-size: 1.25rem;
        font-weight: 800;
        color: #FFFFFF;
      }

      .plan-date {
        font-size: 0.82rem;
        color: rgba(255, 255, 255, 0.7);
      }
    }

    .schedule-timeline {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .activity-item {
      display: flex;
      gap: 0.85rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 0.85rem;
      transition: background 0.2s;

      &.done {
        opacity: 0.8;
        background: rgba(0, 135, 90, 0.15);
        border-color: rgba(74, 222, 128, 0.3);
      }

      .time-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 50px;

        .time-str {
          font-size: 0.85rem;
          font-weight: 800;
          color: #4ADE80;
        }

        .check-icon {
          color: #4ADE80;
          font-weight: 800;
          font-size: 0.9rem;
          margin-top: 0.2rem;
        }

        .pending-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #FCD34D;
          margin-top: 0.4rem;
        }
      }

      .activity-content {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;

        .act-title {
          font-size: 0.88rem;
          color: #FFFFFF;
        }

        .act-desc {
          margin: 0;
          font-size: 0.78rem;
          color: rgba(255, 255, 255, 0.75);
        }

        .act-lote {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.12);
          color: #4ADE80;
          padding: 0.1rem 0.45rem;
          border-radius: 4px;
          width: fit-content;
          margin-top: 0.2rem;
        }
      }
    }

    .plan-footer {
      margin-top: 1.5rem;

      .btn-plan-action {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #00875A;
        color: #FFFFFF;
        text-decoration: none;
        padding: 0.75rem 1rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.88rem;
        transition: all 0.2s;

        &:hover {
          background: #00A36C;
        }
      }
    }

    @media (max-width: 1024px) {
      .resumen-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ZootecnistaResumenComponent implements OnInit {
  fechaHoy = '16 de Noviembre, 2026';

  lotes: LoteResumen[] = [
    {
      id: 1,
      codigo: 'LOT-B01',
      nombre: 'Lactancia Alta 01',
      especieRaza: 'Bovino Holstein',
      cabezas: 120,
      condicionCorporal: '3.25 / 5.0',
      racion: 'TMR Alta Producción (24 kg MS)',
      rendimiento: '28.5 L / vaca / día',
      estado: 'OPTIMO'
    },
    {
      id: 2,
      codigo: 'LOT-B02',
      nombre: 'Vaquillonas Reemplazo',
      especieRaza: 'Bovino Holstein x Brown Swiss',
      cabezas: 85,
      condicionCorporal: '3.0 / 5.0',
      racion: 'Forraje verde + Concentrado 16%',
      rendimiento: 'GMD: 780 g / día',
      estado: 'OPTIMO'
    },
    {
      id: 3,
      codigo: 'LOT-P01',
      nombre: 'Porcinos Crecimiento',
      especieRaza: 'Porcino Landrace x Yorkshire',
      cabezas: 150,
      condicionCorporal: 'Adecuada',
      racion: 'Alimento Inicio Pelleteado',
      rendimiento: 'CA: 2.3 : 1',
      estado: 'OBSERVACION'
    },
    {
      id: 4,
      codigo: 'LOT-O01',
      nombre: 'Ovinos de Cría',
      especieRaza: 'Ovino Merino / Junín',
      cabezas: 65,
      condicionCorporal: '2.75 / 5.0',
      racion: 'Pastoreo + Sales Minerales',
      rendimiento: 'Preñez: 92%',
      estado: 'OPTIMO'
    }
  ];

  actividadesHoy = [
    {
      hora: '06:00',
      titulo: 'Calibración TMR & Silo de Maíz',
      descripcion: 'Verificación de materia seca y mezclado uniforme en carro forrajero.',
      lote: 'Silos 01 y 02',
      completada: true
    },
    {
      hora: '09:30',
      titulo: 'Control de Pesaje de Vaquillonas',
      descripcion: 'Muestreo de ganancia media diaria en báscula digital.',
      lote: 'Lote LOT-B02',
      completada: true
    },
    {
      hora: '14:00',
      titulo: 'Control de Mastitis & Células Somáticas',
      descripcion: 'Prueba de CMT en ordeño vespertino para control de calidad láctea.',
      lote: 'Lote LOT-B01 (120 vacas)',
      completada: false
    },
    {
      hora: '16:30',
      titulo: 'Inspección de Forraje y Pasturas',
      descripcion: 'Evaluación de altura de rebrote de alfalfa y rye grass.',
      lote: 'Potreros 3 y 4',
      completada: false
    }
  ];

  ngOnInit(): void {
    const hoy = new Date();
    this.fechaHoy = hoy.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  getStatusClass(estado: string): string {
    switch (estado) {
      case 'OPTIMO': return 'st-optimo';
      case 'OBSERVACION': return 'st-observacion';
      case 'CUARENTENA': return 'st-cuarentena';
      default: return '';
    }
  }

  getStatusLabel(estado: string): string {
    switch (estado) {
      case 'OPTIMO': return 'Óptimo';
      case 'OBSERVACION': return 'En Observación';
      case 'CUARENTENA': return 'Cuarentena';
      default: return estado;
    }
  }
}
