import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-zootecnia',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-zootecnia-container">
      <!-- HEADER -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Módulo de Zootecnia & Operación Pecuaria</h1>
          <p class="page-subtitle">Supervisión general de hatos, nutrición en silos, genética y rentabilidad pecuaria.</p>
        </div>
        <div class="header-actions">
          <span class="region-chip">📍 Fundo San Pedro & Asociados</span>
        </div>
      </div>

      <!-- 4 TARJETAS DE MÉTRICAS GENERALES -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon bg-emerald">🐄</div>
          <div class="metric-info">
            <span class="metric-label">Población Animal Total</span>
            <span class="metric-value">420 cabezas</span>
            <span class="metric-sub text-emerald">Bovinos, Porcinos, Ovinos</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-blue">🥛</div>
          <div class="metric-info">
            <span class="metric-label">Producción Mes Proyectada</span>
            <span class="metric-value">103,500 L</span>
            <span class="metric-sub text-blue">98.2% de cumplimiento</span>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon bg-amber">🌽</div>
          <div class="metric-info">
            <span class="metric-label">Costo Alimentario Mensual</span>
            <span class="metric-value">S/ 85,200.00</span>
            <span class="metric-sub text-amber">TMR y suplementos</span>
          </div>
        </div>

        <div class="metric-card highlight-card">
          <div class="metric-icon bg-forest">📈</div>
          <div class="metric-info">
            <span class="metric-label">Margen Operativo Estimado</span>
            <span class="metric-value">S/ 121,800.00</span>
            <span class="metric-sub text-emerald">↑ +14.2% rentabilidad</span>
          </div>
        </div>
      </div>

      <!-- PESTAÑAS DE SUPERVISIÓN -->
      <div class="tabs-nav">
        <button class="tab-btn" [class.active]="tabActiva === 'INVENTARIO'" (click)="tabActiva = 'INVENTARIO'">
          🐄 Inventario de Lotes
        </button>
        <button class="tab-btn" [class.active]="tabActiva === 'REPRODUCCION'" (click)="tabActiva = 'REPRODUCCION'">
          🧬 Reproducción & Genética
        </button>
        <button class="tab-btn" [class.active]="tabActiva === 'NUTRICION'" (click)="tabActiva = 'NUTRICION'">
          🌽 Nutrición & Silos
        </button>
        <button class="tab-btn" [class.active]="tabActiva === 'PRODUCCION'" (click)="tabActiva = 'PRODUCCION'">
          📊 Producción & Liquidación
        </button>
      </div>

      <!-- CONTENIDO DE LA PESTAÑA -->
      <div class="card-box">
        @if (tabActiva === 'INVENTARIO') {
          <div class="tab-content">
            <div class="content-header">
              <h3>Lotes Pecuarios Activos en Fundo</h3>
              <span class="badge-count">{{ lotes.length }} lotes en producción</span>
            </div>

            <div class="table-responsive">
              <table class="zoo-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Nombre del Lote</th>
                    <th>Especie / Raza</th>
                    <th>Cabezas</th>
                    <th>Peso Promedio</th>
                    <th>Etapa Productiva</th>
                    <th>Costo Diario (S/)</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  @for (lote of lotes; track lote.codigo) {
                    <tr>
                      <td><span class="code-pill">{{ lote.codigo }}</span></td>
                      <td><strong>{{ lote.nombre }}</strong></td>
                      <td>{{ lote.especieRaza }}</td>
                      <td><strong>{{ lote.cabezas }}</strong></td>
                      <td>{{ lote.pesoPromedio }} kg</td>
                      <td><span class="etapa-tag">{{ lote.etapa }}</span></td>
                      <td><strong class="cost-text">S/ {{ lote.costoDiario.toFixed(2) }}</strong></td>
                      <td><span class="st-optimo">Óptimo</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        } @else if (tabActiva === 'REPRODUCCION') {
          <div class="tab-content">
            <div class="content-header">
              <h3>Indicadores Reproductivos y Pajillas Inseminación</h3>
            </div>
            <div class="repro-grid">
              <div class="repro-card">
                <span class="r-title">Tasa de Concepción I.A.</span>
                <span class="r-value text-emerald">68.5%</span>
                <p>En vacas adultas Holstein (meta: 65%)</p>
              </div>
              <div class="repro-card">
                <span class="r-title">Días Abiertos Promedio</span>
                <span class="r-value">118 días</span>
                <p>Intervalo entre partos: 13.2 meses</p>
              </div>
              <div class="repro-card">
                <span class="r-title">Stock Pajillas Semen Sexado</span>
                <span class="r-value text-blue">85 dosis</span>
                <p>Toros probados AltaGenetics & ABS</p>
              </div>
            </div>
          </div>
        } @else if (tabActiva === 'NUTRICION') {
          <div class="tab-content">
            <div class="content-header">
              <h3>Balance de Materia Seca y Capacidad de Silos</h3>
            </div>
            <p>Monitoreo de reservas estratégicas para los próximos 60 días:</p>
            <div class="silos-list">
              <div class="silo-item">
                <div class="silo-top">
                  <strong>Silo Bunker 01 (Ensilado de Maíz de Planta Entera)</strong>
                  <span>75% capacidad (120 Toneladas)</span>
                </div>
                <div class="progress-bar"><div class="fill" style="width: 75%;"></div></div>
              </div>
              <div class="silo-item">
                <div class="silo-top">
                  <strong>Heno de Alfalfa Chiclayo (Fardos 25 kg)</strong>
                  <span>60% capacidad (800 fardos)</span>
                </div>
                <div class="progress-bar"><div class="fill" style="width: 60%;"></div></div>
              </div>
            </div>
          </div>
        } @else {
          <div class="tab-content">
            <div class="content-header">
              <h3>Liquidación Láctea y Facturación Semanal</h3>
            </div>
            <div class="repro-grid">
              <div class="repro-card">
                <span class="r-title">Litros Semanales Acopiados</span>
                <span class="r-value">24,150 L</span>
                <p>Camión cisterna acopio diario</p>
              </div>
              <div class="repro-card">
                <span class="r-title">Precio Liquidación Grado A</span>
                <span class="r-value text-emerald">S/ 2.00 / Litro</span>
                <p>Bonificación por proteína > 3.2%</p>
              </div>
              <div class="repro-card">
                <span class="r-title">Total Facturado Semanal</span>
                <span class="r-value text-emerald">S/ 48,300.00</span>
                <p>Transferencia BCP a 15 días</p>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .admin-zootecnia-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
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

      .region-chip {
        background: #E8F5E9;
        color: #00875A;
        font-weight: 700;
        padding: 0.45rem 1rem;
        border-radius: 50px;
        font-size: 0.85rem;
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
          font-size: 1.45rem;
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

    .tabs-nav {
      display: flex;
      gap: 0.5rem;
      border-bottom: 2px solid #E2E8F0;
      padding-bottom: 0.5rem;
      overflow-x: auto;

      .tab-btn {
        background: none;
        border: none;
        padding: 0.65rem 1.2rem;
        border-radius: 10px;
        font-weight: 700;
        font-size: 0.88rem;
        color: #64748B;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;

        &.active {
          background: #163A2C;
          color: #FFFFFF;
        }

        &:hover:not(.active) {
          background: #F1F5F9;
        }
      }
    }

    .card-box {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }

    .content-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;

      h3 { margin: 0; font-size: 1.15rem; color: #163A2C; }
      .badge-count { font-size: 0.8rem; background: #E8F5E9; color: #00875A; padding: 0.2rem 0.6rem; border-radius: 20px; font-weight: 700; }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .zoo-table {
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
      }

      td {
        padding: 0.85rem;
        border-bottom: 1px solid #E2E8F0;
        color: #334155;
      }

      .code-pill {
        background: #E8F5E9;
        color: #00875A;
        font-weight: 800;
        padding: 0.2rem 0.55rem;
        border-radius: 6px;
      }

      .etapa-tag {
        background: #E0F2FE;
        color: #0284C7;
        padding: 0.15rem 0.5rem;
        border-radius: 4px;
        font-size: 0.78rem;
        font-weight: 600;
      }

      .cost-text {
        color: #00875A;
      }

      .st-optimo {
        background: #DCFCE7;
        color: #15803D;
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.55rem;
        border-radius: 20px;
      }
    }

    .repro-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.25rem;
      margin-top: 1rem;

      .repro-card {
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 1.25rem;

        .r-title { font-size: 0.82rem; color: #64748B; font-weight: 600; display: block; }
        .r-value { font-size: 1.6rem; font-weight: 800; color: #163A2C; margin: 0.4rem 0; display: block; }
        p { margin: 0; font-size: 0.78rem; color: #64748B; }

        .text-emerald { color: #00875A; }
        .text-blue { color: #0284C7; }
      }
    }

    .silos-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 1rem;

      .silo-item {
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 1rem;

        .silo-top {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 0.5rem;

          strong { color: #163A2C; }
          span { color: #00875A; font-weight: 700; }
        }

        .progress-bar {
          height: 10px;
          background: #E2E8F0;
          border-radius: 5px;
          overflow: hidden;

          .fill {
            height: 100%;
            background: #00875A;
            border-radius: 5px;
          }
        }
      }
    }

    @media (max-width: 768px) {
      .repro-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminZootecniaComponent implements OnInit {
  tabActiva: 'INVENTARIO' | 'REPRODUCCION' | 'NUTRICION' | 'PRODUCCION' = 'INVENTARIO';

  lotes = [
    {
      codigo: 'LOT-B01',
      nombre: 'Lactancia Alta 01',
      especieRaza: 'Bovino Holstein',
      cabezas: 120,
      pesoPromedio: 615,
      etapa: 'Lactancia Alta',
      costoDiario: 1740.00
    },
    {
      codigo: 'LOT-B02',
      nombre: 'Vaquillonas Reemplazo',
      especieRaza: 'Bovino Holstein x Swiss',
      cabezas: 85,
      pesoPromedio: 360,
      etapa: 'Crecimiento',
      costoDiario: 578.00
    },
    {
      codigo: 'LOT-P01',
      nombre: 'Porcinos Crecimiento',
      especieRaza: 'Porcino Landrace',
      cabezas: 150,
      pesoPromedio: 42,
      etapa: 'Crecimiento',
      costoDiario: 480.00
    },
    {
      codigo: 'LOT-O01',
      nombre: 'Ovinos de Cría',
      especieRaza: 'Ovino Merino',
      cabezas: 65,
      pesoPromedio: 52,
      etapa: 'Gestación',
      costoDiario: 91.00
    }
  ];

  ngOnInit(): void {}
}
