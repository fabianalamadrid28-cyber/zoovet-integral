import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface PlanNutricional {
  id: number;
  lote: string;
  codigoLote: string;
  animales: number;
  nombreRacion: string;
  consumoKgMS: number;
  forrajePct: number;
  concentradoPct: number;
  mineralesPct: number;
  costoPorAnimalDia: number;
  cumplimientoPct: number;
}

@Component({
  selector: 'app-zootecnista-nutricion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="nutricion-container">
      <!-- HEADER -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Gestión de Nutrición & Alimentación</h1>
          <p class="page-subtitle">Balance de raciones, cálculo de materia seca, costos diarios en soles (S/) y stock de insumos.</p>
        </div>
        <div class="header-badge">
          <span class="diet-badge">🌽 Software TMR Formulación Activa</span>
        </div>
      </div>

      <!-- 4 TARJETAS DE MÉTRICAS NUTRICIONALES -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon bg-emerald">⚖️</div>
          <div class="metric-info">
            <span class="metric-label">Consumo Diario Total</span>
            <span class="metric-value">4,820 kg</span>
            <span class="metric-sub text-emerald">Materia Seca (MS)</span>
          </div>
        </div>

        <div class="metric-card highlight-card">
          <div class="metric-icon bg-forest">💰</div>
          <div class="metric-info">
            <span class="metric-label">Costo Alimentación Día</span>
            <span class="metric-value">S/ 2,840.00</span>
            <span class="metric-sub text-emerald">S/ 6.76 / animal promedio</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-blue">📊</div>
          <div class="metric-info">
            <span class="metric-label">Cumplimiento Nutricional</span>
            <span class="metric-value">96.5%</span>
            <span class="metric-sub text-blue">Proteína y Energía NDT</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-rose">🚨</div>
          <div class="metric-info">
            <span class="metric-label">Stock Crítico de Insumos</span>
            <span class="metric-value">2 silos</span>
            <span class="metric-sub text-rose">Silo maíz: 5 días restantes</span>
          </div>
        </div>
      </div>

      <!-- CUADRÍCULA 2x2 DE PLANES POR LOTE -->
      <div class="section-title-wrap">
        <h2>Raciones y Dietas por Lote Pecuario</h2>
        <p>Ajuste de materia seca y balance forraje/concentrado por grupo de manejo.</p>
      </div>

      <div class="diet-grid">
        @for (plan of planes; track plan.id) {
          <div class="diet-card">
            <div class="diet-header">
              <div>
                <span class="lote-code-tag">{{ plan.codigoLote }}</span>
                <h3 class="lote-name">{{ plan.lote }}</h3>
                <span class="lote-count">{{ plan.animales }} animales en corral</span>
              </div>
              <div class="cost-bubble">
                <span class="cost-currency">S/</span>
                <span class="cost-num">{{ plan.costoPorAnimalDia.toFixed(2) }}</span>
                <span class="cost-unit">/ animal / día</span>
              </div>
            </div>

            <div class="racion-title-box">
              <span class="r-label">Dieta formulada:</span>
              <strong class="r-name">{{ plan.nombreRacion }}</strong>
            </div>

            <div class="composition-bars">
              <div class="comp-label-row">
                <span>Composición de la ración:</span>
                <span>{{ plan.consumoKgMS }} kg MS / día</span>
              </div>

              <!-- BARRA DE COMPOSICIÓN MULTICOLOR -->
              <div class="multi-bar">
                <div class="bar-slice forraje" [style.width.%]="plan.forrajePct" [title]="'Forraje: ' + plan.forrajePct + '%'"></div>
                <div class="bar-slice concentrado" [style.width.%]="plan.concentradoPct" [title]="'Concentrado: ' + plan.concentradoPct + '%'"></div>
                <div class="bar-slice minerales" [style.width.%]="plan.mineralesPct" [title]="'Minerales: ' + plan.mineralesPct + '%'"></div>
              </div>

              <div class="legend-row">
                <div class="leg-item"><span class="dot forraje-dot"></span> Forraje: <strong>{{ plan.forrajePct }}%</strong></div>
                <div class="leg-item"><span class="dot conc-dot"></span> Concentrado: <strong>{{ plan.concentradoPct }}%</strong></div>
                <div class="leg-item"><span class="dot min-dot"></span> Minerales: <strong>{{ plan.mineralesPct }}%</strong></div>
              </div>
            </div>

            <div class="compliance-row">
              <span class="c-label">Precisión de suministro:</span>
              <div class="progress-wrap">
                <div class="progress-bar" [style.width.%]="plan.cumplimientoPct"></div>
              </div>
              <span class="c-val">{{ plan.cumplimientoPct }}%</span>
            </div>

            <div class="card-action-row">
              <button class="btn-ajustar" (click)="abrirAjuste(plan)">
                ⚙️ Ajustar ración
              </button>
            </div>
          </div>
        }
      </div>

      <!-- MODAL PARA AJUSTAR RACIÓN -->
      @if (planEditando) {
        <div class="modal-overlay" (click)="cerrarAjuste()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>⚙️ Ajustar Ración - {{ planEditando.lote }} ({{ planEditando.codigoLote }})</h3>
              <button class="btn-close" (click)="cerrarAjuste()">✕</button>
            </div>

            <form (ngSubmit)="guardarAjuste()" class="modal-form">
              <div class="form-group">
                <label>Nombre de la Ración:</label>
                <input type="text" [(ngModel)]="planEditando.nombreRacion" name="nombreRacion" required />
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Consumo MS por animal (kg):</label>
                  <input type="number" step="0.5" [(ngModel)]="planEditando.consumoKgMS" name="consumoKgMS" required />
                </div>
                <div class="form-group">
                  <label>Costo estimado en Soles (S/ animal/día):</label>
                  <input type="number" step="0.1" [(ngModel)]="planEditando.costoPorAnimalDia" name="costo" required />
                </div>
              </div>

              <div class="composition-inputs">
                <h4>Porcentajes de la Mezcla (Total debe sumar 100%):</h4>
                <div class="form-row-3">
                  <div class="form-group">
                    <label>Forraje (%):</label>
                    <input type="number" [(ngModel)]="planEditando.forrajePct" name="forrajePct" required />
                  </div>
                  <div class="form-group">
                    <label>Concentrado (%):</label>
                    <input type="number" [(ngModel)]="planEditando.concentradoPct" name="concentradoPct" required />
                  </div>
                  <div class="form-group">
                    <label>Minerales (%):</label>
                    <input type="number" [(ngModel)]="planEditando.mineralesPct" name="mineralesPct" required />
                  </div>
                </div>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarAjuste()">Cancelar</button>
                <button type="submit" class="btn-save">Guardar Ajuste de Dieta</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .nutricion-container {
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

      .diet-badge {
        background: #E8F5E9;
        color: #00875A;
        font-weight: 700;
        padding: 0.45rem 1rem;
        border-radius: 50px;
        font-size: 0.85rem;
        border: 1px solid #BBF7D0;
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
          &.text-rose { color: #E11D48; }
        }
      }
    }

    .section-title-wrap {
      margin-top: 0.5rem;

      h2 {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 800;
        color: #163A2C;
      }

      p {
        margin: 0.2rem 0 0 0;
        font-size: 0.85rem;
        color: #64748B;
      }
    }

    /* GRID 2x2 DE DIETAS */
    .diet-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .diet-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
      transition: transform 0.2s;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.05);
      }
    }

    .diet-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;

      .lote-code-tag {
        font-size: 0.75rem;
        font-weight: 800;
        background: #E8F5E9;
        color: #00875A;
        padding: 0.15rem 0.5rem;
        border-radius: 4px;
      }

      .lote-name {
        margin: 0.3rem 0 0.15rem 0;
        font-size: 1.15rem;
        font-weight: 800;
        color: #163A2C;
      }

      .lote-count {
        font-size: 0.78rem;
        color: #64748B;
      }

      .cost-bubble {
        background: #163A2C;
        color: #FFFFFF;
        padding: 0.5rem 0.75rem;
        border-radius: 12px;
        text-align: right;
        display: flex;
        flex-direction: column;
        align-items: flex-end;

        .cost-currency {
          font-size: 0.75rem;
          color: #4ADE80;
          font-weight: 700;
        }

        .cost-num {
          font-size: 1.2rem;
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1;
        }

        .cost-unit {
          font-size: 0.68rem;
          color: rgba(255, 255, 255, 0.7);
        }
      }
    }

    .racion-title-box {
      background: #F8FAFC;
      border-radius: 8px;
      padding: 0.6rem 0.85rem;

      .r-label {
        font-size: 0.75rem;
        color: #64748B;
        display: block;
      }

      .r-name {
        font-size: 0.88rem;
        color: #163A2C;
      }
    }

    .composition-bars {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;

      .comp-label-row {
        display: flex;
        justify-content: space-between;
        font-size: 0.8rem;
        color: #475569;
        font-weight: 600;
      }

      .multi-bar {
        height: 14px;
        border-radius: 7px;
        display: flex;
        overflow: hidden;
        background: #E2E8F0;

        .bar-slice {
          height: 100%;
          transition: width 0.3s;

          &.forraje { background: #00875A; }
          &.concentrado { background: #D97706; }
          &.minerales { background: #0284C7; }
        }
      }

      .legend-row {
        display: flex;
        gap: 1rem;
        font-size: 0.75rem;
        color: #475569;

        .leg-item {
          display: flex;
          align-items: center;
          gap: 0.3rem;

          .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;

            &.forraje-dot { background: #00875A; }
            &.conc-dot { background: #D97706; }
            &.min-dot { background: #0284C7; }
          }
        }
      }
    }

    .compliance-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.78rem;

      .c-label {
        color: #64748B;
      }

      .progress-wrap {
        flex: 1;
        height: 8px;
        background: #E2E8F0;
        border-radius: 4px;
        overflow: hidden;

        .progress-bar {
          height: 100%;
          background: #00875A;
          border-radius: 4px;
        }
      }

      .c-val {
        font-weight: 800;
        color: #00875A;
      }
    }

    .card-action-row {
      margin-top: auto;

      .btn-ajustar {
        width: 100%;
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        padding: 0.65rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.85rem;
        color: #163A2C;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
          background: #163A2C;
          color: #FFFFFF;
          border-color: #163A2C;
        }
      }
    }

    /* MODAL */
    .modal-overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1.5rem;
    }

    .modal-card {
      background: #FFFFFF;
      border-radius: 16px;
      width: 100%;
      max-width: 580px;
      padding: 1.5rem;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid #E2E8F0;

      h3 { margin: 0; font-size: 1.15rem; color: #163A2C; }
      .btn-close { background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #64748B; }
    }

    .modal-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .form-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-row-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 0.75rem;
    }

    .composition-inputs {
      background: #F8FAFC;
      border-radius: 10px;
      padding: 0.85rem;
      border: 1px solid #E2E8F0;

      h4 { margin: 0 0 0.5rem 0; font-size: 0.82rem; color: #163A2C; }
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      label { font-size: 0.8rem; font-weight: 600; color: #475569; }

      input {
        border: 1px solid #CBD5E1;
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font-size: 0.88rem;
        background: #FFFFFF;
        outline: none;

        &:focus { border-color: #00875A; }
      }
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      margin-top: 0.75rem;

      .btn-cancel {
        background: #F1F5F9;
        border: 1px solid #CBD5E1;
        padding: 0.65rem 1.2rem;
        border-radius: 50px;
        font-weight: 600;
        cursor: pointer;
      }

      .btn-save {
        background: #00875A;
        color: #fff;
        border: none;
        padding: 0.65rem 1.4rem;
        border-radius: 50px;
        font-weight: 700;
        cursor: pointer;

        &:hover { background: #00A36C; }
      }
    }

    @media (max-width: 900px) {
      .diet-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ZootecnistaNutricionComponent implements OnInit {
  planEditando: PlanNutricional | null = null;

  planes: PlanNutricional[] = [
    {
      id: 1,
      lote: 'Lactancia Alta 01',
      codigoLote: 'LOT-B01',
      animales: 120,
      nombreRacion: 'TMR Alta Producción (Ensilado + Alfalfa + Maíz + Soya)',
      consumoKgMS: 24.5,
      forrajePct: 55,
      concentradoPct: 42,
      mineralesPct: 3,
      costoPorAnimalDia: 14.50,
      cumplimientoPct: 98
    },
    {
      id: 2,
      lote: 'Vaquillonas Reemplazo',
      codigoLote: 'LOT-B02',
      animales: 85,
      nombreRacion: 'Ración de Crecimiento & Fibra Efectiva',
      consumoKgMS: 11.2,
      forrajePct: 70,
      concentradoPct: 28,
      mineralesPct: 2,
      costoPorAnimalDia: 6.80,
      cumplimientoPct: 95
    },
    {
      id: 3,
      lote: 'Porcinos Crecimiento',
      codigoLote: 'LOT-P01',
      animales: 150,
      nombreRacion: 'Concentrado Inicio Pelleteado 18% PC',
      consumoKgMS: 1.8,
      forrajePct: 10,
      concentradoPct: 86,
      mineralesPct: 4,
      costoPorAnimalDia: 3.20,
      cumplimientoPct: 94
    },
    {
      id: 4,
      lote: 'Ovinos de Cría',
      codigoLote: 'LOT-O01',
      animales: 65,
      nombreRacion: 'Pastura Asociada + Suplemento Sal Proteica',
      consumoKgMS: 2.4,
      forrajePct: 85,
      concentradoPct: 12,
      mineralesPct: 3,
      costoPorAnimalDia: 1.40,
      cumplimientoPct: 99
    }
  ];

  ngOnInit(): void {}

  abrirAjuste(plan: PlanNutricional): void {
    this.planEditando = { ...plan };
  }

  cerrarAjuste(): void {
    this.planEditando = null;
  }

  guardarAjuste(): void {
    if (!this.planEditando) return;
    const idx = this.planes.findIndex(p => p.id === this.planEditando!.id);
    if (idx !== -1) {
      this.planes[idx] = { ...this.planEditando };
    }
    this.cerrarAjuste();
  }
}
