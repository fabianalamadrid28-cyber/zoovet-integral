import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface LoteInventario {
  id: number;
  codigo: string;
  nombre: string;
  especie: string;
  raza: string;
  cantidad: number;
  pesoPromedio: number;
  etapaProductiva: string;
  ubicacion: string;
  estado: 'OPTIMO' | 'OBSERVACION' | 'CUARENTENA';
}

@Component({
  selector: 'app-zootecnista-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="inventario-container">
      <!-- HEADER CON ACCIÓN PRINCIPAL -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Inventario de Lotes Pecuarios</h1>
          <p class="page-subtitle">Registro y control demográfico, biométrico y productivo de planteles pecuarios.</p>
        </div>
        <div class="header-actions">
          <button class="btn-nuevo-lote" (click)="abrirModalLote()">
            <span class="plus-icon">+</span>
            <span>Registrar Lote</span>
          </button>
        </div>
      </div>

      <!-- BARRA DE FILTROS Y BÚSQUEDA -->
      <div class="toolbar-card">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            [(ngModel)]="terminoBusqueda"
            placeholder="Buscar por código (ej. LOT-B01), nombre o raza..."
            class="search-input"
          />
          @if (terminoBusqueda) {
            <button class="clear-btn" (click)="terminoBusqueda = ''">✕</button>
          }
        </div>

        <div class="species-filters">
          <button class="tab-btn" [class.active]="filtroEspecie === 'TODOS'" (click)="filtroEspecie = 'TODOS'">Todos</button>
          <button class="tab-btn" [class.active]="filtroEspecie === 'Bovino'" (click)="filtroEspecie = 'Bovino'">🐄 Bovinos</button>
          <button class="tab-btn" [class.active]="filtroEspecie === 'Porcino'" (click)="filtroEspecie = 'Porcino'">🐖 Porcinos</button>
          <button class="tab-btn" [class.active]="filtroEspecie === 'Ovino'" (click)="filtroEspecie = 'Ovino'">🐑 Ovinos</button>
        </div>
      </div>

      <!-- TABLA DE INVENTARIO -->
      <div class="card-box table-card">
        <div class="table-meta-row">
          <span class="count-badge">Mostrando {{ lotesFiltrados.length }} lotes pecuarios</span>
          <span class="total-animales-chip">Total animales: <strong>{{ totalCabezas }} cabezas</strong></span>
        </div>

        <div class="table-responsive">
          <table class="inventario-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre del Lote</th>
                <th>Especie / Raza</th>
                <th>Cantidad</th>
                <th>Peso Promedio</th>
                <th>Etapa Productiva</th>
                <th>Ubicación / Corral</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (lote of lotesFiltrados; track lote.id) {
                <tr>
                  <td>
                    <span class="code-badge">{{ lote.codigo }}</span>
                  </td>
                  <td>
                    <strong class="lote-name">{{ lote.nombre }}</strong>
                  </td>
                  <td>
                    <div class="breed-cell">
                      <span>{{ lote.especie }}</span>
                      <span class="breed-sub">{{ lote.raza }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="qty-badge">{{ lote.cantidad }} animales</span>
                  </td>
                  <td>
                    <strong>{{ lote.pesoPromedio }} kg</strong>
                  </td>
                  <td>
                    <span class="stage-tag">{{ lote.etapaProductiva }}</span>
                  </td>
                  <td>{{ lote.ubicacion }}</td>
                  <td>
                    <span class="status-pill" [ngClass]="getStatusClass(lote.estado)">
                      {{ getStatusLabel(lote.estado) }}
                    </span>
                  </td>
                  <td class="text-right">
                    <button class="btn-table-action" (click)="verDetalleLote(lote)" title="Ver Ficha Técnica">
                      Ficha
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="9" class="empty-cell">
                    <p>No se encontraron lotes con los criterios de búsqueda seleccionados.</p>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- MODAL PARA REGISTRAR NUEVO LOTE -->
      @if (modalAbierto) {
        <div class="modal-overlay" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>🌾 Registrar Nuevo Lote Pecuario</h3>
              <button class="btn-close" (click)="cerrarModal()">✕</button>
            </div>

            <form (ngSubmit)="guardarNuevoLote()" class="modal-form">
              <div class="form-row-2">
                <div class="form-group">
                  <label>Código del Lote:</label>
                  <input type="text" [(ngModel)]="nuevoLote.codigo" name="codigo" required placeholder="LOT-B03" />
                </div>
                <div class="form-group">
                  <label>Nombre Identificador:</label>
                  <input type="text" [(ngModel)]="nuevoLote.nombre" name="nombre" required placeholder="Lactancia Media 02" />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Especie:</label>
                  <select [(ngModel)]="nuevoLote.especie" name="especie" required>
                    <option value="Bovino">Bovino</option>
                    <option value="Porcino">Porcino</option>
                    <option value="Ovino">Ovino</option>
                    <option value="Caprino">Caprino</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Raza o Cruzamiento:</label>
                  <input type="text" [(ngModel)]="nuevoLote.raza" name="raza" required placeholder="Holstein Friesian" />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Cantidad de Animales:</label>
                  <input type="number" [(ngModel)]="nuevoLote.cantidad" name="cantidad" required min="1" />
                </div>
                <div class="form-group">
                  <label>Peso Promedio (kg):</label>
                  <input type="number" step="0.5" [(ngModel)]="nuevoLote.pesoPromedio" name="pesoPromedio" required />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Etapa Productiva:</label>
                  <input type="text" [(ngModel)]="nuevoLote.etapaProductiva" name="etapaProductiva" required placeholder="Lactancia, Engorde..." />
                </div>
                <div class="form-group">
                  <label>Ubicación / Establo:</label>
                  <input type="text" [(ngModel)]="nuevoLote.ubicacion" name="ubicacion" required placeholder="Establo 02 - Corral Norte" />
                </div>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save">Guardar Lote</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .inventario-container {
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

      .btn-nuevo-lote {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: #00875A;
        color: #FFFFFF;
        border: none;
        padding: 0.75rem 1.4rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.9rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 135, 90, 0.35);
        transition: all 0.2s;

        &:hover {
          background: #00A36C;
          transform: translateY(-2px);
        }

        .plus-icon {
          font-size: 1.1rem;
          line-height: 1;
        }
      }
    }

    .toolbar-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      box-shadow: 0 2px 6px rgba(0,0,0,0.02);

      .search-input-wrap {
        display: flex;
        align-items: center;
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        border-radius: 50px;
        padding: 0.45rem 1rem;
        flex: 1;
        min-width: 280px;

        .search-icon {
          font-size: 1rem;
          color: #94A3B8;
          margin-right: 0.5rem;
        }

        .search-input {
          border: none;
          background: transparent;
          width: 100%;
          outline: none;
          font-size: 0.9rem;
          color: #1E293B;

          &::placeholder {
            color: #94A3B8;
          }
        }

        .clear-btn {
          background: none;
          border: none;
          color: #94A3B8;
          cursor: pointer;
          font-size: 0.9rem;
        }
      }

      .species-filters {
        display: flex;
        gap: 0.4rem;

        .tab-btn {
          border: 1px solid #E2E8F0;
          background: #F8FAFC;
          color: #64748B;
          padding: 0.45rem 0.85rem;
          border-radius: 50px;
          font-size: 0.82rem;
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

    .card-box {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }

    .table-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;

      .count-badge {
        font-size: 0.82rem;
        color: #64748B;
        font-weight: 600;
      }

      .total-animales-chip {
        background: #F0FDF4;
        color: #15803D;
        font-size: 0.82rem;
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        border: 1px solid #BBF7D0;
      }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .inventario-table {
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

        &.text-right { text-align: right; }
      }

      td {
        padding: 0.85rem;
        border-bottom: 1px solid #E2E8F0;
        color: #334155;

        &.text-right { text-align: right; }
      }

      .code-badge {
        background: #E8F5E9;
        color: #00875A;
        font-weight: 800;
        padding: 0.2rem 0.55rem;
        border-radius: 6px;
        font-size: 0.78rem;
      }

      .lote-name {
        color: #163A2C;
        font-size: 0.9rem;
      }

      .breed-cell {
        display: flex;
        flex-direction: column;

        .breed-sub {
          font-size: 0.75rem;
          color: #64748B;
        }
      }

      .qty-badge {
        background: #F1F5F9;
        color: #1E293B;
        font-weight: 700;
        padding: 0.2rem 0.55rem;
        border-radius: 12px;
      }

      .stage-tag {
        font-size: 0.78rem;
        color: #0284C7;
        background: #E0F2FE;
        padding: 0.15rem 0.5rem;
        border-radius: 4px;
        font-weight: 600;
      }

      .status-pill {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;

        &.st-optimo { background: #DCFCE7; color: #15803D; }
        &.st-observacion { background: #FEF3C7; color: #B45309; }
        &.st-cuarentena { background: #FEE2E2; color: #DC2626; }
      }

      .btn-table-action {
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-radius: 50px;
        padding: 0.35rem 0.75rem;
        font-size: 0.78rem;
        font-weight: 700;
        color: #163A2C;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
          background: #F1F5F9;
        }
      }

      .empty-cell {
        text-align: center;
        padding: 2.5rem;
        color: #64748B;
      }
    }

    /* MODAL */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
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
      max-width: 600px;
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

      h3 { margin: 0; font-size: 1.2rem; color: #163A2C; }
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

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      label { font-size: 0.82rem; font-weight: 600; color: #475569; }

      input, select {
        border: 1px solid #CBD5E1;
        border-radius: 8px;
        padding: 0.6rem 0.8rem;
        font-size: 0.88rem;
        background: #F8FAFC;
        outline: none;

        &:focus {
          border-color: #00875A;
          background: #FFFFFF;
        }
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

    @media (max-width: 640px) {
      .form-row-2 {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ZootecnistaInventarioComponent implements OnInit {
  terminoBusqueda = '';
  filtroEspecie: 'TODOS' | 'Bovino' | 'Porcino' | 'Ovino' = 'TODOS';
  modalAbierto = false;

  lotes: LoteInventario[] = [
    {
      id: 1,
      codigo: 'LOT-B01',
      nombre: 'Lactancia Alta 01',
      especie: 'Bovino',
      raza: 'Holstein Friesian',
      cantidad: 120,
      pesoPromedio: 615,
      etapaProductiva: 'Lactancia Temprana / Alta',
      ubicacion: 'Establo 01 - Manga A',
      estado: 'OPTIMO'
    },
    {
      id: 2,
      codigo: 'LOT-B02',
      nombre: 'Vaquillonas Reemplazo',
      especie: 'Bovino',
      raza: 'Holstein x Brown Swiss',
      cantidad: 85,
      pesoPromedio: 360,
      etapaProductiva: 'Crecimiento y Recría',
      ubicacion: 'Corral 04 - Libre',
      estado: 'OPTIMO'
    },
    {
      id: 3,
      codigo: 'LOT-B03',
      nombre: 'Vacas Secas & Preparto',
      especie: 'Bovino',
      raza: 'Holstein Friesian',
      cantidad: 45,
      pesoPromedio: 650,
      etapaProductiva: 'Periodo de Secado',
      ubicacion: 'Corral 05 - Sombras',
      estado: 'OPTIMO'
    },
    {
      id: 4,
      codigo: 'LOT-P01',
      nombre: 'Porcinos Crecimiento',
      especie: 'Porcino',
      raza: 'Landrace x Yorkshire',
      cantidad: 150,
      pesoPromedio: 42,
      etapaProductiva: 'Crecimiento Inicial',
      ubicacion: 'Galpón Porcino 02',
      estado: 'OBSERVACION'
    },
    {
      id: 5,
      codigo: 'LOT-O01',
      nombre: 'Ovinos de Cría',
      especie: 'Ovino',
      raza: 'Merino / Junín',
      cantidad: 65,
      pesoPromedio: 52,
      etapaProductiva: 'Empadre & Gestación',
      ubicacion: 'Potrero Ovinos 01',
      estado: 'OPTIMO'
    }
  ];

  nuevoLote = {
    codigo: '',
    nombre: '',
    especie: 'Bovino',
    raza: '',
    cantidad: 10,
    pesoPromedio: 400,
    etapaProductiva: '',
    ubicacion: ''
  };

  ngOnInit(): void {}

  get totalCabezas(): number {
    return this.lotes.reduce((sum, l) => sum + l.cantidad, 0);
  }

  get lotesFiltrados(): LoteInventario[] {
    let res = this.lotes;

    if (this.filtroEspecie !== 'TODOS') {
      res = res.filter(l => l.especie === this.filtroEspecie);
    }

    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.toLowerCase().trim();
      res = res.filter(l =>
        l.codigo.toLowerCase().includes(q) ||
        l.nombre.toLowerCase().includes(q) ||
        l.raza.toLowerCase().includes(q)
      );
    }

    return res;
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
      case 'OBSERVACION': return 'Observación';
      case 'CUARENTENA': return 'Cuarentena';
      default: return estado;
    }
  }

  abrirModalLote(): void {
    this.nuevoLote = {
      codigo: `LOT-B0${this.lotes.length + 1}`,
      nombre: '',
      especie: 'Bovino',
      raza: '',
      cantidad: 20,
      pesoPromedio: 450,
      etapaProductiva: '',
      ubicacion: ''
    };
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarNuevoLote(): void {
    const item: LoteInventario = {
      id: Date.now(),
      codigo: this.nuevoLote.codigo,
      nombre: this.nuevoLote.nombre,
      especie: this.nuevoLote.especie,
      raza: this.nuevoLote.raza,
      cantidad: Number(this.nuevoLote.cantidad),
      pesoPromedio: Number(this.nuevoLote.pesoPromedio),
      etapaProductiva: this.nuevoLote.etapaProductiva,
      ubicacion: this.nuevoLote.ubicacion,
      estado: 'OPTIMO'
    };
    this.lotes.unshift(item);
    this.modalAbierto = false;
  }

  verDetalleLote(lote: LoteInventario): void {
    alert(`Ficha Técnica del Lote ${lote.codigo} (${lote.nombre}): ${lote.cantidad} animales ${lote.raza}, peso promedio ${lote.pesoPromedio} kg.`);
  }
}
