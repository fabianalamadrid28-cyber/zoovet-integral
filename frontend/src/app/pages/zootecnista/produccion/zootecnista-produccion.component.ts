import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface DiaProduccion {
  dia: string;
  litros: number;
  porcentajeAltura: number;
  meta: number;
}

@Component({
  selector: 'app-zootecnista-produccion',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="produccion-container">
      <!-- HEADER CON SELECTOR DE PERIODO -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Rendimiento & Métricas de Producción</h1>
          <p class="page-subtitle">Curvas de lactancia, pesaje de sólidos lácteos y cumplimiento de metas del hato.</p>
        </div>
        <div class="period-selector">
          <button class="period-btn" [class.active]="periodo === 'DIA'" (click)="periodo = 'DIA'">Día</button>
          <button class="period-btn" [class.active]="periodo === 'SEMANA'" (click)="periodo = 'SEMANA'">Semana</button>
          <button class="period-btn" [class.active]="periodo === 'MES'" (click)="periodo = 'MES'">Mes</button>
        </div>
      </div>

      <!-- 4 KPIS DE PRODUCCIÓN -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon bg-emerald">🥛</div>
          <div class="metric-info">
            <span class="metric-label">Producción Acumulada</span>
            <span class="metric-value">24,150 L</span>
            <span class="metric-sub text-emerald">↑ +5.2% vs periodo anterior</span>
          </div>
        </div>

        <div class="metric-card highlight-card">
          <div class="metric-icon bg-forest">🐄</div>
          <div class="metric-info">
            <span class="metric-label">Promedio L / Vaca / Día</span>
            <span class="metric-value">28.5 L</span>
            <span class="metric-sub text-emerald">120 vacas en ordeño</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-blue">🔬</div>
          <div class="metric-info">
            <span class="metric-label">Calidad de Sólidos</span>
            <span class="metric-value">3.8% / 3.2%</span>
            <span class="metric-sub text-blue">Grasa / Proteína (Grado A)</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-amber">💵</div>
          <div class="metric-info">
            <span class="metric-label">Valorización Estimada</span>
            <span class="metric-value">S/ 48,300.00</span>
            <span class="metric-sub text-emerald">S/ 2.00 / Litro liquidación</span>
          </div>
        </div>
      </div>

      <!-- SECCIÓN GRÁFICA: BARRAS VERTICALES LITROS POR DÍA + TARJETA DE METAS -->
      <div class="chart-layout">
        <!-- GRÁFICO VISUAL DE BARRAS CSS -->
        <div class="card-box chart-card">
          <div class="chart-header">
            <div>
              <h2 class="chart-title">Producción Láctea Diaria (Litros por día)</h2>
              <p class="chart-subtitle">Ordeño mecánico matutino y vespertino con línea de meta objetivo.</p>
            </div>
            <div class="chart-legend">
              <span class="legend-chip"><span class="dot actual"></span> Litros obtenidos</span>
              <span class="legend-chip"><span class="dot target"></span> Meta (3,400 L)</span>
            </div>
          </div>

          <div class="bar-chart-container">
            <div class="chart-bars-wrap">
              @for (item of diasSemana; track item.dia) {
                <div class="bar-column">
                  <div class="bar-tooltip">
                    <strong>{{ item.litros.toLocaleString() }} L</strong>
                    <span>S/ {{ (item.litros * 2).toLocaleString() }}</span>
                  </div>
                  <div class="bar-track">
                    <div
                      class="bar-fill"
                      [style.height.%]="item.porcentajeAltura"
                      [class.over-meta]="item.litros >= item.meta"
                    ></div>
                    <div class="target-line" [style.bottom.%]="item.meta / 40"></div>
                  </div>
                  <span class="day-label">{{ item.dia }}</span>
                  <span class="liters-label">{{ item.litros }}</span>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- TARJETA LATERAL: METAS DEL PERIODO -->
        <div class="card-box goals-card">
          <div class="goals-header">
            <span class="goals-badge">OBJETIVOS MENSUALES</span>
            <h3 class="goals-title">Metas del Periodo</h3>
            <p class="goals-sub">Indicadores clave de eficiencia productiva y reproductiva.</p>
          </div>

          <div class="goals-list">
            <div class="goal-item">
              <div class="goal-info">
                <span class="goal-name">Meta de Producción Láctea</span>
                <strong class="goal-val">24,150 / 25,000 L</strong>
              </div>
              <div class="goal-bar-wrap">
                <div class="goal-bar-fill" style="width: 96.6%;"></div>
              </div>
              <span class="goal-pct">96.6% cumplido</span>
            </div>

            <div class="goal-item">
              <div class="goal-info">
                <span class="goal-name">Ganancia Media Diaria (GMD)</span>
                <strong class="goal-val">780 / 800 g / día</strong>
              </div>
              <div class="goal-bar-wrap">
                <div class="goal-bar-fill" style="width: 97.5%;"></div>
              </div>
              <span class="goal-pct">97.5% cumplido</span>
            </div>

            <div class="goal-item">
              <div class="goal-info">
                <span class="goal-name">Tasa de Preñez en Inseminación</span>
                <strong class="goal-val">68% / 70%</strong>
              </div>
              <div class="goal-bar-wrap">
                <div class="goal-bar-fill" style="width: 97.1%;"></div>
              </div>
              <span class="goal-pct">97.1% cumplido</span>
            </div>

            <div class="goal-item">
              <div class="goal-info">
                <span class="goal-name">Conversión Alimenticia Porcina</span>
                <strong class="goal-val">2.3 : 1 (Óptimo)</strong>
              </div>
              <div class="goal-bar-wrap">
                <div class="goal-bar-fill" style="width: 100%;"></div>
              </div>
              <span class="goal-pct text-emerald">100% en rango óptimo</span>
            </div>
          </div>

          <div class="export-report-wrap">
            <button class="btn-export" (click)="exportarReporte()">
              📊 Descargar Informe de Producción
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .produccion-container {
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

      .period-selector {
        display: flex;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-radius: 50px;
        padding: 0.25rem;

        .period-btn {
          border: none;
          background: transparent;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.82rem;
          color: #64748B;
          cursor: pointer;
          transition: all 0.2s;

          &.active {
            background: #163A2C;
            color: #FFFFFF;
          }
        }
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
        font-size: 1.5rem;

        &.bg-emerald { background: #E8F5E9; color: #00875A; }
        &.bg-forest { background: #163A2C; color: #4ADE80; }
        &.bg-blue { background: #E0F2FE; color: #0284C7; }
        &.bg-amber { background: #FEF3C7; color: #D97706; }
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
        }
      }
    }

    /* LAYOUT GRÁFICO */
    .chart-layout {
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

    .chart-card {
      .chart-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: 2rem;
        flex-wrap: wrap;
        gap: 0.75rem;

        .chart-title {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #163A2C;
        }

        .chart-subtitle {
          margin: 0.2rem 0 0 0;
          font-size: 0.82rem;
          color: #64748B;
        }

        .chart-legend {
          display: flex;
          gap: 0.85rem;
          font-size: 0.78rem;
          color: #475569;

          .legend-chip {
            display: flex;
            align-items: center;
            gap: 0.35rem;

            .dot {
              width: 8px;
              height: 8px;
              border-radius: 50%;

              &.actual { background: #00875A; }
              &.target { background: #D97706; }
            }
          }
        }
      }
    }

    /* BARRAS DE PRODUCCIÓN */
    .bar-chart-container {
      padding-top: 1.5rem;
    }

    .chart-bars-wrap {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      height: 260px;
      border-bottom: 2px solid #E2E8F0;
      padding: 0 1rem;
    }

    .bar-column {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      height: 100%;
      position: relative;
      cursor: pointer;

      &:hover .bar-tooltip {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      .bar-tooltip {
        position: absolute;
        top: -45px;
        background: #163A2C;
        color: #FFFFFF;
        padding: 0.35rem 0.6rem;
        border-radius: 8px;
        font-size: 0.72rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        opacity: 0;
        visibility: hidden;
        transform: translateY(6px);
        transition: all 0.2s ease;
        z-index: 10;
        white-space: nowrap;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);

        span { color: #4ADE80; font-size: 0.68rem; }
      }

      .bar-track {
        flex: 1;
        width: 38px;
        display: flex;
        align-items: flex-end;
        position: relative;
        background: #F1F5F9;
        border-radius: 8px 8px 0 0;
        overflow: hidden;

        .bar-fill {
          width: 100%;
          background: #00875A;
          border-radius: 8px 8px 0 0;
          transition: height 0.6s cubic-bezier(0.16, 1, 0.3, 1);

          &.over-meta {
            background: linear-gradient(180deg, #4ADE80 0%, #00875A 100%);
          }
        }

        .target-line {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: #D97706;
          opacity: 0.8;
        }
      }

      .day-label {
        margin-top: 0.65rem;
        font-size: 0.8rem;
        font-weight: 700;
        color: #163A2C;
      }

      .liters-label {
        font-size: 0.72rem;
        color: #64748B;
      }
    }

    /* METAS */
    .goals-card {
      .goals-header {
        margin-bottom: 1.25rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid #E2E8F0;

        .goals-badge {
          font-size: 0.72rem;
          font-weight: 800;
          color: #00875A;
          letter-spacing: 0.05em;
        }

        .goals-title {
          margin: 0.2rem 0 0.15rem 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #163A2C;
        }

        .goals-sub {
          margin: 0;
          font-size: 0.8rem;
          color: #64748B;
        }
      }

      .goals-list {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .goal-item {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;

        .goal-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;

          .goal-name { color: #334155; font-weight: 600; }
          .goal-val { color: #163A2C; }
        }

        .goal-bar-wrap {
          height: 8px;
          background: #E2E8F0;
          border-radius: 4px;
          overflow: hidden;

          .goal-bar-fill {
            height: 100%;
            background: #00875A;
            border-radius: 4px;
          }
        }

        .goal-pct {
          font-size: 0.72rem;
          color: #64748B;
          text-align: right;

          &.text-emerald { color: #00875A; font-weight: 700; }
        }
      }

      .export-report-wrap {
        margin-top: 1.75rem;

        .btn-export {
          width: 100%;
          background: #163A2C;
          color: #FFFFFF;
          border: none;
          padding: 0.75rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;

          &:hover {
            background: #00875A;
          }
        }
      }
    }

    @media (max-width: 1024px) {
      .chart-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ZootecnistaProduccionComponent implements OnInit {
  periodo: 'DIA' | 'SEMANA' | 'MES' = 'SEMANA';

  diasSemana: DiaProduccion[] = [
    { dia: 'Lun', litros: 3380, porcentajeAltura: 84, meta: 3400 },
    { dia: 'Mar', litros: 3420, porcentajeAltura: 85.5, meta: 3400 },
    { dia: 'Mié', litros: 3450, porcentajeAltura: 86.2, meta: 3400 },
    { dia: 'Jue', litros: 3410, porcentajeAltura: 85.2, meta: 3400 },
    { dia: 'Vie', litros: 3490, porcentajeAltura: 87.2, meta: 3400 },
    { dia: 'Sáb', litros: 3520, porcentajeAltura: 88, meta: 3400 },
    { dia: 'Dom', litros: 3480, porcentajeAltura: 87, meta: 3400 }
  ];

  ngOnInit(): void {}

  exportarReporte(): void {
    alert('Generando reporte técnico de producción lechera y curvas de lactancia en formato PDF.');
  }
}
