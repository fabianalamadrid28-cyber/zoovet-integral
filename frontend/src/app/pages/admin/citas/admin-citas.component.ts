import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface CitaAdminDetalle {
  id: number;
  codigo: string;
  paciente: string;
  especie: string;
  tutor: string;
  telefono: string;
  servicio: string;
  profesional: string;
  fecha: string;
  hora: string;
  montoSoles: number;
  estado: 'CONFIRMADA' | 'EN_CONSULTA' | 'ATENDIDA' | 'CANCELADA' | 'PENDIENTE';
}

@Component({
  selector: 'app-admin-citas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-citas-container">
      <!-- HEADER CON ACCIÓN -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Gestión de Citas Clínicas & Pecuarias</h1>
          <p class="page-subtitle">Programación centralizada, control de turnos y reprogramación de agendas médicas.</p>
        </div>
        <div class="header-actions">
          <button class="btn-nueva-cita" (click)="abrirModalNuevaCita()">
            <span class="plus-icon">+</span>
            <span>Nueva Cita</span>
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
            placeholder="Buscar por código, paciente, tutor o veterinario..."
            class="search-input"
          />
          @if (terminoBusqueda) {
            <button class="clear-btn" (click)="terminoBusqueda = ''">✕</button>
          }
        </div>

        <div class="status-filters">
          <button class="tab-btn" [class.active]="filtroEstado === 'TODAS'" (click)="filtroEstado = 'TODAS'">Todas</button>
          <button class="tab-btn" [class.active]="filtroEstado === 'CONFIRMADA'" (click)="filtroEstado = 'CONFIRMADA'">Confirmadas</button>
          <button class="tab-btn" [class.active]="filtroEstado === 'EN_CONSULTA'" (click)="filtroEstado = 'EN_CONSULTA'">En Consulta</button>
          <button class="tab-btn" [class.active]="filtroEstado === 'ATENDIDA'" (click)="filtroEstado = 'ATENDIDA'">Atendidas</button>
          <button class="tab-btn" [class.active]="filtroEstado === 'CANCELADA'" (click)="filtroEstado = 'CANCELADA'">Canceladas</button>
        </div>
      </div>

      <!-- TABLA DETALLADA DE CITAS -->
      <div class="card-box table-card">
        <div class="table-header-meta">
          <span class="count-tag">{{ citasFiltradas.length }} citas encontradas</span>
        </div>

        <div class="table-responsive">
          <table class="admin-citas-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Paciente / Especie</th>
                <th>Tutor / Teléfono</th>
                <th>Servicio</th>
                <th>Profesional</th>
                <th>Fecha & Hora</th>
                <th>Costo</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (cita of citasFiltradas; track cita.id) {
                <tr>
                  <td>
                    <span class="code-pill">{{ cita.codigo }}</span>
                  </td>
                  <td>
                    <div class="p-cell">
                      <strong class="p-name">{{ cita.paciente }}</strong>
                      <span class="p-sub">{{ cita.especie }}</span>
                    </div>
                  </td>
                  <td>
                    <div class="t-cell">
                      <span>{{ cita.tutor }}</span>
                      <span class="t-phone">{{ cita.telefono }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="service-pill">{{ cita.servicio }}</span>
                  </td>
                  <td>{{ cita.profesional }}</td>
                  <td>
                    <div class="datetime-cell">
                      <strong class="dt-time">{{ cita.hora }}</strong>
                      <span class="dt-date">{{ cita.fecha }}</span>
                    </div>
                  </td>
                  <td>
                    <strong class="amount-text">S/ {{ cita.montoSoles.toFixed(2) }}</strong>
                  </td>
                  <td>
                    <span class="status-badge" [ngClass]="getStatusClass(cita.estado)">
                      {{ getStatusLabel(cita.estado) }}
                    </span>
                  </td>
                  <td class="text-right">
                    <div class="row-actions">
                      <button class="btn-action-view" (click)="verDetalle(cita)" title="Ver Detalle">
                        👁️
                      </button>
                      @if (cita.estado !== 'CANCELADA' && cita.estado !== 'ATENDIDA') {
                        <button class="btn-action-cancel" (click)="cancelarCita(cita)" title="Cancelar Cita">
                          ✕
                        </button>
                      }
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="9" class="empty-state">
                    No se encontraron citas con los filtros especificados.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- MODAL PARA NUEVA CITA -->
      @if (modalAbierto) {
        <div class="modal-overlay" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>📅 Agendar Nueva Cita Médica</h3>
              <button class="btn-close" (click)="cerrarModal()">✕</button>
            </div>

            <form (ngSubmit)="guardarCita()" class="modal-form">
              <div class="form-row-2">
                <div class="form-group">
                  <label>Nombre del Paciente / Mascota:</label>
                  <input type="text" [(ngModel)]="nuevaCita.paciente" name="paciente" required placeholder="Ej. Toby" />
                </div>
                <div class="form-group">
                  <label>Especie:</label>
                  <select [(ngModel)]="nuevaCita.especie" name="especie">
                    <option value="Canino">Canino</option>
                    <option value="Felino">Felino</option>
                    <option value="Bovino">Bovino</option>
                    <option value="Porcino">Porcino</option>
                  </select>
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Nombre del Tutor / Cliente:</label>
                  <input type="text" [(ngModel)]="nuevaCita.tutor" name="tutor" required placeholder="Ej. Andrea Morales" />
                </div>
                <div class="form-group">
                  <label>Teléfono:</label>
                  <input type="text" [(ngModel)]="nuevaCita.telefono" name="telefono" required placeholder="987 111 222" />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Servicio:</label>
                  <select [(ngModel)]="nuevaCita.servicio" name="servicio">
                    <option value="Consulta Médica General">Consulta Médica General (S/ 60.00)</option>
                    <option value="Vacunación">Vacunación y Desparasitación (S/ 75.00)</option>
                    <option value="Baño y Estética">Baño, Spa y Corte (S/ 50.00)</option>
                    <option value="Cirugía Menor">Cirugía Menor (S/ 250.00)</option>
                    <option value="Asesoría Zootécnica">Asesoría Zootécnica (S/ 350.00)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Profesional Asignado:</label>
                  <select [(ngModel)]="nuevaCita.profesional" name="profesional">
                    <option value="Dr. Carlos Mendoza">Dr. Carlos Mendoza (Veterinario)</option>
                    <option value="Dra. Andrea Beltrán">Dra. Andrea Beltrán (Veterinaria)</option>
                    <option value="Ing. Roberto Salcedo">Ing. Roberto Salcedo (Zootecnista)</option>
                  </select>
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Fecha:</label>
                  <input type="date" [(ngModel)]="nuevaCita.fecha" name="fecha" required />
                </div>
                <div class="form-group">
                  <label>Hora:</label>
                  <input type="time" [(ngModel)]="nuevaCita.hora" name="hora" required />
                </div>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save">Confirmar Cita</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-citas-container {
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

      .btn-nueva-cita {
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

      .status-filters {
        display: flex;
        gap: 0.4rem;
        flex-wrap: wrap;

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

    .table-header-meta {
      margin-bottom: 1rem;

      .count-tag {
        font-size: 0.82rem;
        color: #64748B;
        font-weight: 600;
      }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .admin-citas-table {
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

      .code-pill {
        font-weight: 800;
        color: #163A2C;
        background: #E8F5E9;
        padding: 0.2rem 0.55rem;
        border-radius: 6px;
        font-size: 0.78rem;
      }

      .p-cell {
        display: flex;
        flex-direction: column;

        .p-name { color: #163A2C; }
        .p-sub { font-size: 0.75rem; color: #64748B; }
      }

      .t-cell {
        display: flex;
        flex-direction: column;

        .t-phone { font-size: 0.75rem; color: #64748B; }
      }

      .service-pill {
        font-size: 0.78rem;
        background: #F1F5F9;
        color: #1E293B;
        padding: 0.2rem 0.55rem;
        border-radius: 6px;
        font-weight: 600;
      }

      .datetime-cell {
        display: flex;
        flex-direction: column;

        .dt-time { color: #163A2C; }
        .dt-date { font-size: 0.75rem; color: #64748B; }
      }

      .amount-text {
        color: #00875A;
        font-weight: 700;
      }

      .status-badge {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;

        &.st-confirmada { background: #E0F2FE; color: #0284C7; }
        &.st-consulta { background: #FEF3C7; color: #D97706; }
        &.st-atendida { background: #DCFCE7; color: #15803D; }
        &.st-cancelada { background: #FEE2E2; color: #DC2626; }
        &.st-pendiente { background: #F1F5F9; color: #64748B; }
      }

      .row-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.4rem;

        button {
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: 8px;
          padding: 0.35rem 0.55rem;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;

          &:hover { background: #F1F5F9; }
        }

        .btn-action-cancel:hover {
          background: #FEE2E2;
          color: #DC2626;
          border-color: #FCA5A5;
        }
      }

      .empty-state {
        text-align: center;
        padding: 2.5rem;
        color: #64748B;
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
export class AdminCitasComponent implements OnInit {
  terminoBusqueda = '';
  filtroEstado: 'TODAS' | 'CONFIRMADA' | 'EN_CONSULTA' | 'ATENDIDA' | 'CANCELADA' = 'TODAS';
  modalAbierto = false;

  citas: CitaAdminDetalle[] = [
    {
      id: 1,
      codigo: 'CIT-2026-001',
      paciente: 'Max',
      especie: 'Canino (Golden)',
      tutor: 'María Fernández',
      telefono: '987 654 321',
      servicio: 'Consulta y Retiro de Puntos',
      profesional: 'Dr. Carlos Mendoza',
      fecha: '16/11/2026',
      hora: '09:00',
      montoSoles: 60.00,
      estado: 'ATENDIDA'
    },
    {
      id: 2,
      codigo: 'CIT-2026-002',
      paciente: 'Michi',
      especie: 'Felino (Siamés)',
      tutor: 'Carlos Ramos',
      telefono: '912 345 678',
      servicio: 'Vacunación Triple Felina',
      profesional: 'Dr. Carlos Mendoza',
      fecha: '16/11/2026',
      hora: '09:45',
      montoSoles: 85.00,
      estado: 'EN_CONSULTA'
    },
    {
      id: 3,
      codigo: 'CIT-2026-003',
      paciente: 'Rocky',
      especie: 'Canino (Bulldog)',
      tutor: 'Lucía Morales',
      telefono: '945 123 789',
      servicio: 'Dermatología Especializada',
      profesional: 'Dra. Andrea Beltrán',
      fecha: '16/11/2026',
      hora: '10:30',
      montoSoles: 120.00,
      estado: 'CONFIRMADA'
    },
    {
      id: 4,
      codigo: 'CIT-2026-004',
      paciente: 'Luna',
      especie: 'Canino (Labrador)',
      tutor: 'Jorge Silva',
      telefono: '978 456 123',
      servicio: 'Evaluación Pre-Quirúrgica',
      profesional: 'Dr. Carlos Mendoza',
      fecha: '16/11/2026',
      hora: '11:15',
      montoSoles: 70.00,
      estado: 'CONFIRMADA'
    },
    {
      id: 5,
      codigo: 'CIT-2026-005',
      paciente: 'Hato Bovino 01',
      especie: 'Bovino (Holstein)',
      tutor: 'Agrícola San Pedro S.A.C.',
      telefono: '998 877 665',
      servicio: 'Asesoría Zootécnica & Nutrición',
      profesional: 'Ing. Roberto Salcedo',
      fecha: '16/11/2026',
      hora: '14:30',
      montoSoles: 450.00,
      estado: 'PENDIENTE'
    },
    {
      id: 6,
      codigo: 'CIT-2026-006',
      paciente: 'Boby',
      especie: 'Canino (Pug)',
      tutor: 'Manuel Alva',
      telefono: '934 567 890',
      servicio: 'Profilaxis Dental',
      profesional: 'Dra. Andrea Beltrán',
      fecha: '15/11/2026',
      hora: '16:00',
      montoSoles: 180.00,
      estado: 'CANCELADA'
    }
  ];

  nuevaCita = {
    paciente: '',
    especie: 'Canino',
    tutor: '',
    telefono: '',
    servicio: 'Consulta Médica General',
    profesional: 'Dr. Carlos Mendoza',
    fecha: '2026-11-17',
    hora: '10:00'
  };

  ngOnInit(): void {}

  get citasFiltradas(): CitaAdminDetalle[] {
    let res = this.citas;

    if (this.filtroEstado !== 'TODAS') {
      res = res.filter(c => c.estado === this.filtroEstado);
    }

    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.toLowerCase().trim();
      res = res.filter(c =>
        c.codigo.toLowerCase().includes(q) ||
        c.paciente.toLowerCase().includes(q) ||
        c.tutor.toLowerCase().includes(q) ||
        c.profesional.toLowerCase().includes(q) ||
        c.servicio.toLowerCase().includes(q)
      );
    }

    return res;
  }

  getStatusClass(estado: string): string {
    switch (estado) {
      case 'CONFIRMADA': return 'st-confirmada';
      case 'EN_CONSULTA': return 'st-consulta';
      case 'ATENDIDA': return 'st-atendida';
      case 'CANCELADA': return 'st-cancelada';
      case 'PENDIENTE': return 'st-pendiente';
      default: return '';
    }
  }

  getStatusLabel(estado: string): string {
    switch (estado) {
      case 'CONFIRMADA': return 'Confirmada';
      case 'EN_CONSULTA': return 'En Consulta';
      case 'ATENDIDA': return 'Atendida';
      case 'CANCELADA': return 'Cancelada';
      case 'PENDIENTE': return 'Pendiente';
      default: return estado;
    }
  }

  abrirModalNuevaCita(): void {
    this.nuevaCita = {
      paciente: '',
      especie: 'Canino',
      tutor: '',
      telefono: '',
      servicio: 'Consulta Médica General',
      profesional: 'Dr. Carlos Mendoza',
      fecha: '2026-11-17',
      hora: '10:00'
    };
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarCita(): void {
    const item: CitaAdminDetalle = {
      id: Date.now(),
      codigo: `CIT-2026-00${this.citas.length + 1}`,
      paciente: this.nuevaCita.paciente,
      especie: this.nuevaCita.especie,
      tutor: this.nuevaCita.tutor,
      telefono: this.nuevaCita.telefono,
      servicio: this.nuevaCita.servicio,
      profesional: this.nuevaCita.profesional,
      fecha: this.nuevaCita.fecha,
      hora: this.nuevaCita.hora,
      montoSoles: 60.00,
      estado: 'CONFIRMADA'
    };

    this.citas.unshift(item);
    this.modalAbierto = false;
  }

  verDetalle(cita: CitaAdminDetalle): void {
    alert(`Cita ${cita.codigo}: ${cita.paciente} (${cita.especie}) - Tutor: ${cita.tutor} - Monto: S/ ${cita.montoSoles.toFixed(2)} - Estado: ${cita.estado}`);
  }

  cancelarCita(cita: CitaAdminDetalle): void {
    if (confirm(`¿Desea cancelar la cita ${cita.codigo} de ${cita.paciente}?`)) {
      cita.estado = 'CANCELADA';
    }
  }
}
