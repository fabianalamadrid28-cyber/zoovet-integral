import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface ClienteAdmin {
  id: number;
  nombreCompleto: string;
  dni: string;
  telefono: string;
  email: string;
  tipo: 'MASCOTAS' | 'PECUARIO';
  mascotasCount: number;
  citasCount: number;
  fechaRegistro: string;
  activo: boolean;
}

@Component({
  selector: 'app-admin-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-clientes-container">
      <!-- HEADER -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Padrón de Clientes & Productores</h1>
          <p class="page-subtitle">Base de datos unificada de tutores de mascotas y empresas o fundos pecuarios.</p>
        </div>
        <div class="header-stats">
          <span class="count-chip">{{ clientesFiltrados.length }} registros activos</span>
        </div>
      </div>

      <!-- BUSCADOR Y FILTROS -->
      <div class="toolbar-card">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            [(ngModel)]="terminoBusqueda"
            placeholder="Buscar por nombre, DNI, teléfono o correo electrónico..."
            class="search-input"
          />
          @if (terminoBusqueda) {
            <button class="clear-btn" (click)="terminoBusqueda = ''">✕</button>
          }
        </div>

        <div class="type-filters">
          <button class="tab-btn" [class.active]="filtroTipo === 'TODOS'" (click)="filtroTipo = 'TODOS'">Todos</button>
          <button class="tab-btn" [class.active]="filtroTipo === 'MASCOTAS'" (click)="filtroTipo = 'MASCOTAS'">🐶 Tutores de Mascotas</button>
          <button class="tab-btn" [class.active]="filtroTipo === 'PECUARIO'" (click)="filtroTipo = 'PECUARIO'">🚜 Productores Pecuarios</button>
        </div>
      </div>

      <!-- TABLA DETALLADA -->
      <div class="card-box table-card">
        <div class="table-responsive">
          <table class="admin-clientes-table">
            <thead>
              <tr>
                <th>Cliente / Titular</th>
                <th>DNI / RUC</th>
                <th>Contacto</th>
                <th>Tipo</th>
                <th>Animales / Lotes</th>
                <th>Citas Totales</th>
                <th>Cliente Desde</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (cliente of clientesFiltrados; track cliente.id) {
                <tr>
                  <td>
                    <div class="client-cell">
                      <div class="avatar">{{ obtenerInicial(cliente.nombreCompleto) }}</div>
                      <div class="client-name-block">
                        <strong class="name">{{ cliente.nombreCompleto }}</strong>
                        <span class="email">{{ cliente.email }}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="dni-text">{{ cliente.dni }}</span>
                  </td>
                  <td>{{ cliente.telefono }}</td>
                  <td>
                    <span class="type-pill" [class.pecuaria]="cliente.tipo === 'PECUARIO'">
                      {{ cliente.tipo === 'PECUARIO' ? '🚜 Pecuario' : '🐾 Mascota' }}
                    </span>
                  </td>
                  <td>
                    <strong>{{ cliente.mascotasCount }}</strong> {{ cliente.tipo === 'PECUARIO' ? 'hatos' : 'mascotas' }}
                  </td>
                  <td>
                    <span class="citas-chip">{{ cliente.citasCount }} citas</span>
                  </td>
                  <td>{{ cliente.fechaRegistro }}</td>
                  <td>
                    <span class="status-pill" [class.active-pill]="cliente.activo">
                      {{ cliente.activo ? 'Activo' : 'Suspendido' }}
                    </span>
                  </td>
                  <td class="text-right">
                    <button class="btn-toggle" (click)="toggleEstado(cliente)">
                      {{ cliente.activo ? 'Inactivar' : 'Reactivar' }}
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="9" class="empty-state">
                    No se encontraron clientes con los filtros aplicados.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-clientes-container {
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

      .count-chip {
        background: #E8F5E9;
        color: #00875A;
        font-weight: 700;
        padding: 0.45rem 1rem;
        border-radius: 50px;
        font-size: 0.85rem;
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
        }
      }

      .type-filters {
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

    .table-responsive {
      overflow-x: auto;
    }

    .admin-clientes-table {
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

      .client-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #163A2C;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
        }

        .client-name-block {
          display: flex;
          flex-direction: column;

          .name { color: #163A2C; }
          .email { font-size: 0.75rem; color: #64748B; }
        }
      }

      .dni-text {
        font-family: monospace;
        font-size: 0.82rem;
        color: #475569;
      }

      .type-pill {
        font-size: 0.75rem;
        font-weight: 700;
        padding: 0.2rem 0.55rem;
        border-radius: 4px;
        background: #E0F2FE;
        color: #0284C7;

        &.pecuaria {
          background: #FEF3C7;
          color: #B45309;
        }
      }

      .citas-chip {
        background: #F1F5F9;
        color: #1E293B;
        padding: 0.15rem 0.5rem;
        border-radius: 12px;
        font-weight: 600;
      }

      .status-pill {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;
        background: #F1F5F9;
        color: #64748B;

        &.active-pill {
          background: #DCFCE7;
          color: #15803D;
        }
      }

      .btn-toggle {
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-radius: 50px;
        padding: 0.35rem 0.75rem;
        font-size: 0.78rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;

        &:hover { background: #F1F5F9; }
      }

      .empty-state {
        text-align: center;
        padding: 2.5rem;
        color: #64748B;
      }
    }
  `]
})
export class AdminClientesComponent implements OnInit {
  terminoBusqueda = '';
  filtroTipo: 'TODOS' | 'MASCOTAS' | 'PECUARIO' = 'TODOS';

  clientes: ClienteAdmin[] = [
    {
      id: 1,
      nombreCompleto: 'María Fernández',
      dni: '45892134',
      telefono: '987 654 321',
      email: 'maria.fernandez@gmail.com',
      tipo: 'MASCOTAS',
      mascotasCount: 2,
      citasCount: 8,
      fechaRegistro: '10/01/2026',
      activo: true
    },
    {
      id: 2,
      nombreCompleto: 'Carlos Ramos',
      dni: '70123456',
      telefono: '912 345 678',
      email: 'carlos.ramos@gmail.com',
      tipo: 'MASCOTAS',
      mascotasCount: 1,
      citasCount: 4,
      fechaRegistro: '22/03/2026',
      activo: true
    },
    {
      id: 3,
      nombreCompleto: 'Agrícola San Pedro S.A.C.',
      dni: '20601234567',
      telefono: '998 877 665',
      email: 'contacto@sanpedro.pe',
      tipo: 'PECUARIO',
      mascotasCount: 3,
      citasCount: 12,
      fechaRegistro: '15/02/2026',
      activo: true
    },
    {
      id: 4,
      nombreCompleto: 'Lucía Morales',
      dni: '44556677',
      telefono: '945 123 789',
      email: 'lucia.morales@hotmail.com',
      tipo: 'MASCOTAS',
      mascotasCount: 1,
      citasCount: 5,
      fechaRegistro: '05/05/2026',
      activo: true
    },
    {
      id: 5,
      nombreCompleto: 'Fundo El Mirador E.I.R.L.',
      dni: '20554433221',
      telefono: '971 223 344',
      email: 'gerencia@elmirador.pe',
      tipo: 'PECUARIO',
      mascotasCount: 2,
      citasCount: 9,
      fechaRegistro: '18/06/2026',
      activo: true
    }
  ];

  ngOnInit(): void {}

  get clientesFiltrados(): ClienteAdmin[] {
    let res = this.clientes;

    if (this.filtroTipo === 'MASCOTAS') {
      res = res.filter(c => c.tipo === 'MASCOTAS');
    } else if (this.filtroTipo === 'PECUARIO') {
      res = res.filter(c => c.tipo === 'PECUARIO');
    }

    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.toLowerCase().trim();
      res = res.filter(c =>
        c.nombreCompleto.toLowerCase().includes(q) ||
        c.dni.includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.telefono.includes(q)
      );
    }

    return res;
  }

  obtenerInicial(nombre: string): string {
    return nombre ? nombre.charAt(0).toUpperCase() : 'C';
  }

  toggleEstado(cliente: ClienteAdmin): void {
    cliente.activo = !cliente.activo;
  }
}
