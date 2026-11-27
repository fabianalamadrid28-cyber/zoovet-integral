import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-recepcion-agenda',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="agenda-view">
      <!-- CABECERA -->
      <div class="view-header">
        <div>
          <span class="header-tag">Control de Turnos</span>
          <h1 class="header-title">Agenda Diaria de Consultas</h1>
          <p class="header-desc">Filtra, asigna doctores y gestiona los estados de los pacientes en sala.</p>
        </div>
        <button type="button" class="btn-new-appointment" (click)="abrirModal()">
          <span class="plus-icon">+</span>
          <span>Nueva Cita</span>
        </button>
      </div>

      <!-- BARRA DE FILTROS POR ESTADO -->
      <div class="filters-bar">
        <div class="filter-chips">
          @for (f of filtros; track f) {
            <button
              type="button"
              class="chip-btn"
              [class.active]="filtroSeleccionado === f"
              (click)="seleccionarFiltro(f)"
            >
              {{ f }} ({{ contarCitasPorFiltro(f) }})
            </button>
          }
        </div>
      </div>

      <!-- LISTADO DETALLADO DE CITAS DEL DÍA -->
      <div class="agenda-list">
        @for (c of citasFiltradas; track c.id) {
          <div class="agenda-card">
            <div class="time-col">
              <span class="h-val">{{ c.hora }}</span>
              <span class="order-badge">Turno #{{ c.id }}</span>
            </div>

            <div class="info-col">
              <div class="patient-title-row">
                <h3 class="patient-name">🐾 {{ c.paciente }}</h3>
                <span class="breed-badge">{{ c.especie }} • {{ c.raza }}</span>
              </div>
              <p class="owner-details">
                <strong>Propietario:</strong> {{ c.propietario }} | <strong>Teléfono:</strong> {{ c.telefono }}
              </p>
              <div class="service-pill-row">
                <span class="service-badge">🩺 {{ c.servicio }}</span>
                <span class="doc-badge">👨‍⚕️ {{ c.doctor }}</span>
                <span class="cost-badge">S/ {{ c.costo.toFixed(2) }}</span>
              </div>
            </div>

            <div class="action-col">
              <span class="status-pill" [ngClass]="obtenerClaseEstado(c.estado)">
                {{ c.estado }}
              </span>
              <button type="button" class="btn-manage" (click)="gestionarCita(c)">
                ⚙️ Gestionar
              </button>
            </div>
          </div>
        }
      </div>

      <!-- MODAL GESTIONAR ESTADO -->
      @if (citaSeleccionadaParaGestion) {
        <div class="modal-backdrop" (click)="cerrarGestion()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3 class="modal-title">Gestionar Turno #{{ citaSeleccionadaParaGestion.id }} - {{ citaSeleccionadaParaGestion.paciente }}</h3>
              <button type="button" class="modal-close-btn" (click)="cerrarGestion()">✕</button>
            </div>
            <p class="modal-desc">Cambia el estado de atención o reasigna el médico veterinario a cargo.</p>

            <div class="status-options-grid">
              <button type="button" class="btn-opt espera" (click)="cambiarEstadoDirecto('En espera')">
                ⏳ Marcar "En espera" (Sala de Triaje)
              </button>
              <button type="button" class="btn-opt consulta" (click)="cambiarEstadoDirecto('En consulta')">
                🩺 Pasar a "En consulta" (Con Doctor)
              </button>
              <button type="button" class="btn-opt confirmada" (click)="cambiarEstadoDirecto('Confirmada')">
                ✅ Marcar "Confirmada / Atendida"
              </button>
              <button type="button" class="btn-opt pendiente" (click)="cambiarEstadoDirecto('Pendiente')">
                ⚠️ Marcar como "Pendiente"
              </button>
            </div>
          </div>
        </div>
      }

      <!-- MODAL NUEVA CITA -->
      @if (modalNuevaCita) {
        <div class="modal-backdrop" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3 class="modal-title">Registrar Turno en Agenda</h3>
              <button type="button" class="modal-close-btn" (click)="cerrarModal()">✕</button>
            </div>

            <form [formGroup]="formCita" (ngSubmit)="guardarNuevaCita()" class="agenda-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Nombre del Paciente *</label>
                  <input type="text" formControlName="paciente" placeholder="Ej. Toby" />
                </div>
                <div class="form-group">
                  <label>Propietario *</label>
                  <input type="text" formControlName="propietario" placeholder="Ej. Juan Pérez" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Servicio Clínico *</label>
                  <select formControlName="servicio">
                    <option value="Consulta Veterinaria General">Consulta Veterinaria General (S/ 65.00)</option>
                    <option value="Vacunación">Vacunación (S/ 75.00)</option>
                    <option value="Urgencia 24h">Urgencia 24h (S/ 90.00)</option>
                    <option value="Cirugía y Quirófano">Cirugía y Quirófano (S/ 280.00)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Veterinario Asignado *</label>
                  <select formControlName="doctor">
                    <option value="Dr. Carlos Mendoza">Dr. Carlos Mendoza</option>
                    <option value="Dra. Patricia Wong">Dra. Patricia Wong</option>
                    <option value="Dr. Manuel Valdivia">Dr. Manuel Valdivia</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Hora programada *</label>
                  <input type="time" formControlName="hora" />
                </div>
                <div class="form-group">
                  <label>Estado Inicial *</label>
                  <select formControlName="estado">
                    <option value="En espera">En espera</option>
                    <option value="Confirmada">Confirmada</option>
                    <option value="Pendiente">Pendiente</option>
                  </select>
                </div>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save" [disabled]="formCita.invalid">Registrar Cita</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .agenda-view {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .view-header {
      display: flex;
      justify-content: space-between;
      align-items: center;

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

      .header-title { font-size: 1.85rem; font-weight: 800; color: #163A2C; margin: 0 0 0.25rem; }
      .header-desc { font-size: 0.95rem; color: #64748B; margin: 0; }

      .btn-new-appointment {
        background: #163A2C;
        color: #FFFFFF;
        padding: 0.8rem 1.6rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.95rem;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        &:hover { background: #00875A; }
      }
    }

    /* FILTROS */
    .filters-bar {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 0.85rem 1.25rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.02);

      .filter-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem;

        .chip-btn {
          background: #F9F8F6;
          border: 1.5px solid #E2E8F0;
          color: #475569;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 0.5rem 1.15rem;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            border-color: #00875A;
            color: #163A2C;
          }

          &.active {
            background: #163A2C;
            border-color: #163A2C;
            color: #FFFFFF;
          }
        }
      }
    }

    /* AGENDA CARDS */
    .agenda-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .agenda-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.35rem 1.75rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
      box-shadow: 0 4px 16px rgba(0,0,0,0.03);
      transition: all 0.2s ease;

      &:hover {
        transform: translateY(-2px);
        border-color: #86EFAC;
      }

      .time-col {
        min-width: 90px;
        display: flex;
        flex-direction: column;
        align-items: center;
        border-right: 1px solid #E2E8F0;
        padding-right: 1.5rem;

        .h-val { font-size: 1.25rem; font-weight: 800; color: #163A2C; }
        .order-badge { font-size: 0.7rem; color: #64748B; font-weight: 600; }
      }

      .info-col {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.35rem;

        .patient-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;

          .patient-name { font-size: 1.15rem; font-weight: 800; color: #1E293B; margin: 0; }
          .breed-badge { font-size: 0.75rem; color: #64748B; background: #F1F5F9; padding: 0.2rem 0.6rem; border-radius: 50px; }
        }

        .owner-details {
          font-size: 0.85rem;
          color: #475569;
          margin: 0;
        }

        .service-pill-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.35rem;

          .service-badge { font-size: 0.78rem; font-weight: 700; color: #00875A; background: #DCFCE7; padding: 0.25rem 0.65rem; border-radius: 6px; }
          .doc-badge { font-size: 0.78rem; color: #475569; }
          .cost-badge { font-size: 0.82rem; font-weight: 800; color: #163A2C; }
        }
      }

      .action-col {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.6rem;

        .status-pill {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.3rem 0.85rem;
          border-radius: 50px;

          &.status-espera { background: #FEF3C7; color: #92400E; }
          &.status-consulta { background: #E0F2FE; color: #0369A1; }
          &.status-confirmada { background: #DCFCE7; color: #14532D; }
          &.status-pendiente { background: #F1F5F9; color: #475569; }
        }

        .btn-manage {
          background: #F9F8F6;
          border: 1px solid #CBD5E1;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #163A2C;
          cursor: pointer;
          &:hover { background: #163A2C; color: #FFFFFF; border-color: #163A2C; }
        }
      }
    }

    /* MODAL */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(15, 23, 42, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }

    .modal-card {
      background: #FFFFFF;
      border-radius: 16px;
      width: 100%;
      max-width: 540px;
      padding: 2rem;

      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;

        .modal-title { font-size: 1.35rem; font-weight: 800; color: #163A2C; margin: 0; }
        .modal-close-btn { background: none; border: none; font-size: 1.25rem; cursor: pointer; }
      }

      .modal-desc {
        font-size: 0.88rem;
        color: #64748B;
        margin: 0 0 1.5rem;
      }

      .status-options-grid {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;

        .btn-opt {
          width: 100%;
          text-align: left;
          padding: 0.85rem 1.25rem;
          border-radius: 12px;
          border: 1.5px solid transparent;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          transition: all 0.2s ease;

          &.espera { background: #FEF3C7; color: #92400E; &:hover { border-color: #F59E0B; } }
          &.consulta { background: #E0F2FE; color: #0369A1; &:hover { border-color: #0284C7; } }
          &.confirmada { background: #DCFCE7; color: #14532D; &:hover { border-color: #00875A; } }
          &.pendiente { background: #F1F5F9; color: #475569; &:hover { border-color: #94A3B8; } }
        }
      }

      .agenda-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;

          label { font-size: 0.82rem; font-weight: 600; color: #1E293B; }
          input, select {
            padding: 0.75rem 0.9rem;
            border: 1.5px solid #E2E8F0;
            border-radius: 10px;
            font-size: 0.9rem;
            &:focus { outline: none; border-color: #00875A; }
          }
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1rem;

          .btn-cancel { background: none; border: none; color: #64748B; font-weight: 600; cursor: pointer; }
          .btn-save {
            background: #00875A;
            color: #FFFFFF;
            padding: 0.75rem 1.6rem;
            border-radius: 50px;
            font-weight: 700;
            border: none;
            cursor: pointer;
            &:hover { background: #006644; }
          }
        }
      }
    }

    @media (max-width: 768px) {
      .agenda-card { flex-direction: column; align-items: flex-start; }
      .agenda-card .time-col { border-right: none; padding-right: 0; border-bottom: 1px solid #E2E8F0; width: 100%; padding-bottom: 0.75rem; }
      .agenda-card .action-col { align-items: flex-start; width: 100%; flex-direction: row; justify-content: space-between; }
    }
  `]
})
export class RecepcionAgendaComponent implements OnInit {
  filtros = ['Todas', 'Confirmada', 'En espera', 'En consulta', 'Pendiente'];
  filtroSeleccionado = 'Todas';

  citas = [
    { id: 1, hora: '09:00 AM', paciente: 'Max', especie: 'Canino', raza: 'Golden Retriever', propietario: 'María Fernández', telefono: '987654321', servicio: 'Consulta Médica General', doctor: 'Dr. Carlos Mendoza', costo: 65.00, estado: 'En espera' },
    { id: 2, hora: '10:30 AM', paciente: 'Thor', especie: 'Canino', raza: 'Pastor Alemán', propietario: 'Juan Pérez', telefono: '981122334', servicio: 'Vacunación Séxtuple', doctor: 'Dr. Carlos Mendoza', costo: 75.00, estado: 'En consulta' },
    { id: 3, hora: '11:15 AM', paciente: 'Luna', especie: 'Felino', raza: 'Siamés', propietario: 'María Fernández', telefono: '987654321', servicio: 'Control Antiparasitario', doctor: 'Dra. Patricia Wong', costo: 45.00, estado: 'Confirmada' },
    { id: 4, hora: '12:00 PM', paciente: 'Michi', especie: 'Felino', raza: 'Persa', propietario: 'Lucía Gómez', telefono: '972233445', servicio: 'Baño Dermatológico', doctor: 'Dra. Patricia Wong', costo: 55.00, estado: 'Pendiente' },
    { id: 5, hora: '03:30 PM', paciente: 'Rocky', especie: 'Canino', raza: 'Bulldog Francés', propietario: 'María Fernández', telefono: '987654321', servicio: 'Evaluación Respiratoria', doctor: 'Dr. Carlos Mendoza', costo: 65.00, estado: 'Confirmada' }
  ];

  citasFiltradas = [...this.citas];
  citaSeleccionadaParaGestion: any = null;
  modalNuevaCita = false;
  formCita!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.formCita = this.fb.group({
      paciente: ['', Validators.required],
      propietario: ['', Validators.required],
      servicio: ['Consulta Veterinaria General', Validators.required],
      doctor: ['Dr. Carlos Mendoza', Validators.required],
      hora: ['14:00', Validators.required],
      estado: ['En espera', Validators.required]
    });
  }

  seleccionarFiltro(f: string): void {
    this.filtroSeleccionado = f;
    if (f === 'Todas') {
      this.citasFiltradas = [...this.citas];
    } else {
      this.citasFiltradas = this.citas.filter(c => c.estado === f);
    }
  }

  contarCitasPorFiltro(f: string): number {
    if (f === 'Todas') return this.citas.length;
    return this.citas.filter(c => c.estado === f).length;
  }

  obtenerClaseEstado(estado: string): string {
    switch (estado) {
      case 'En espera': return 'status-espera';
      case 'En consulta': return 'status-consulta';
      case 'Confirmada': return 'status-confirmada';
      case 'Pendiente': return 'status-pendiente';
      default: return '';
    }
  }

  gestionarCita(c: any): void {
    this.citaSeleccionadaParaGestion = c;
  }

  cerrarGestion(): void {
    this.citaSeleccionadaParaGestion = null;
  }

  cambiarEstadoDirecto(nuevoEstado: string): void {
    if (this.citaSeleccionadaParaGestion) {
      this.citaSeleccionadaParaGestion.estado = nuevoEstado;
      this.seleccionarFiltro(this.filtroSeleccionado);
      this.cerrarGestion();
    }
  }

  abrirModal(): void {
    this.modalNuevaCita = true;
  }

  cerrarModal(): void {
    this.modalNuevaCita = false;
  }

  guardarNuevaCita(): void {
    if (this.formCita.invalid) return;
    const v = this.formCita.value;
    const nueva = {
      id: this.citas.length + 1,
      hora: v.hora,
      paciente: v.paciente,
      especie: 'Canino',
      raza: 'Mestizo',
      propietario: v.propietario,
      telefono: '999888777',
      servicio: v.servicio,
      doctor: v.doctor,
      costo: 65.00,
      estado: v.estado
    };
    this.citas.push(nueva);
    this.seleccionarFiltro(this.filtroSeleccionado);
    this.cerrarModal();
  }
}

