import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-cliente-citas',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="citas-view">
      <!-- CABECERA -->
      <div class="view-header">
        <div>
          <span class="view-tag">Agenda Médica y Campo</span>
          <h1 class="view-title">Mis Citas</h1>
          <p class="view-desc">Consulta tus citas programadas, historial clínico y costos en soles (S/).</p>
        </div>
        <button type="button" class="btn-book-main" (click)="abrirModalAgendar()">
          <span class="plus-icon">+</span>
          <span>Solicitar Nueva Cita</span>
        </button>
      </div>

      <!-- SECCIÓN: CITAS PRÓXIMAS -->
      <section class="upcoming-section">
        <h2 class="section-title">Citas Próximas</h2>
        <div class="upcoming-grid">
          @for (cita of citasProximas; track cita.id) {
            <div class="upcoming-card">
              <div class="card-status-bar" [class.confirmed]="cita.estado === 'Confirmada'"></div>
              <div class="upcoming-body">
                <div class="upcoming-top">
                  <span class="badge-code">{{ cita.codigo }}</span>
                  <span class="badge-state" [class.confirmed]="cita.estado === 'Confirmada'">
                    {{ cita.estado }}
                  </span>
                </div>

                <h3 class="upcoming-service">{{ cita.servicio }}</h3>
                <div class="upcoming-pet-row">
                  <span class="pet-icon">🐾</span>
                  <strong>{{ cita.mascota }}</strong>
                  <span class="dot">•</span>
                  <span>{{ cita.doctor }}</span>
                </div>

                <div class="upcoming-date-box">
                  <div class="date-item">
                    <span class="lbl">Fecha</span>
                    <strong class="val">{{ cita.fecha }}</strong>
                  </div>
                  <div class="date-item">
                    <span class="lbl">Hora</span>
                    <strong class="val">{{ cita.hora }}</strong>
                  </div>
                  <div class="date-item cost-item">
                    <span class="lbl">Costo</span>
                    <strong class="val cost">S/ {{ cita.costo.toFixed(2) }}</strong>
                  </div>
                </div>

                <div class="card-footer-actions">
                  <button type="button" class="btn-sub-action" (click)="reprogramar(cita)">Reprogramar</button>
                  <button type="button" class="btn-sub-danger" (click)="cancelar(cita)">Cancelar</button>
                </div>
              </div>
            </div>
          }
        </div>
      </section>

      <!-- SECCIÓN: TABLA HISTORIAL DE CITAS -->
      <section class="history-table-section">
        <div class="table-header-box">
          <h2 class="section-title">Historial de Citas</h2>
          <span class="records-count">{{ historialCitas.length }} registros en total</span>
        </div>

        <div class="table-responsive">
          <table class="citas-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Mascota</th>
                <th>Servicio</th>
                <th>Veterinario / Zootecnista</th>
                <th>Fecha y Hora</th>
                <th>Costo</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              @for (h of historialCitas; track h.id) {
                <tr>
                  <td><span class="code-pill">{{ h.codigo }}</span></td>
                  <td><strong>🐾 {{ h.mascota }}</strong></td>
                  <td>{{ h.servicio }}</td>
                  <td>{{ h.doctor }}</td>
                  <td>{{ h.fecha }} <small class="text-muted">({{ h.hora }})</small></td>
                  <td><strong class="price-soles">S/ {{ h.costo.toFixed(2) }}</strong></td>
                  <td>
                    <span class="status-pill" [ngClass]="h.estado.toLowerCase()">
                      {{ h.estado }}
                    </span>
                  </td>
                  <td>
                    <button type="button" class="btn-view-ticket" (click)="verDetalle(h)">Ver Ficha</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <!-- MODAL DE AGENDAR CITA -->
      @if (modalAgendarAbierto) {
        <div class="modal-backdrop" (click)="cerrarModalAgendar()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3 class="modal-title">Agendar Nueva Cita</h3>
              <button type="button" class="modal-close-btn" (click)="cerrarModalAgendar()">✕</button>
            </div>

            <form [formGroup]="citaForm" (ngSubmit)="guardarCita()" class="cita-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Mascota *</label>
                  <select formControlName="mascota">
                    <option value="Max (Golden Retriever)">Max (Golden Retriever)</option>
                    <option value="Luna (Siamés)">Luna (Siamés)</option>
                    <option value="Rocky (Bulldog Francés)">Rocky (Bulldog Francés)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Servicio *</label>
                  <select formControlName="servicio">
                    <option value="Consulta Veterinaria General (S/ 65.00)">Consulta Veterinaria General (S/ 65.00)</option>
                    <option value="Vacunación Integral (S/ 75.00)">Vacunación Integral (S/ 75.00)</option>
                    <option value="Baño Dermatológico (S/ 55.00)">Baño Dermatológico (S/ 55.00)</option>
                    <option value="Profilaxis Dental (S/ 140.00)">Profilaxis Dental (S/ 140.00)</option>
                    <option value="Asesoría Zootécnica en Campo (S/ 320.00)">Asesoría Zootécnica en Campo (S/ 320.00)</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Fecha deseada *</label>
                  <input type="date" formControlName="fecha" />
                </div>
                <div class="form-group">
                  <label>Horario preferido *</label>
                  <select formControlName="hora">
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="03:30 PM">03:30 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label>Motivo o síntomas principales *</label>
                <textarea rows="2" formControlName="motivo" placeholder="Describe brevemente el motivo..."></textarea>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModalAgendar()">Cancelar</button>
                <button type="submit" class="btn-confirm" [disabled]="citaForm.invalid">Confirmar Reserva</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .citas-view {
      display: flex;
      flex-direction: column;
      gap: 2.25rem;
    }

    .view-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .view-tag {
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

      .view-title {
        font-size: 1.85rem;
        font-weight: 800;
        color: #163A2C;
        margin: 0 0 0.3rem;
      }

      .view-desc {
        font-size: 0.95rem;
        color: #64748B;
        margin: 0;
      }

      .btn-book-main {
        background: #00875A;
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
        box-shadow: 0 4px 14px rgba(0, 135, 90, 0.3);
        transition: all 0.2s ease;

        &:hover {
          background: #006644;
          transform: translateY(-2px);
        }
      }
    }

    .section-title {
      font-size: 1.35rem;
      font-weight: 800;
      color: #163A2C;
      margin: 0 0 1rem;
    }

    /* CITAS PRÓXIMAS */
    .upcoming-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .upcoming-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);

      .card-status-bar {
        width: 8px;
        background: #94A3B8;

        &.confirmed {
          background: #00875A;
        }
      }

      .upcoming-body {
        padding: 1.5rem;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.85rem;

        .upcoming-top {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .badge-code {
            font-size: 0.75rem;
            color: #64748B;
            font-weight: 700;
            background: #F1F5F9;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
          }

          .badge-state {
            font-size: 0.75rem;
            font-weight: 700;
            padding: 0.25rem 0.65rem;
            border-radius: 50px;
            background: #F1F5F9;
            color: #475569;

            &.confirmed {
              background: #DCFCE7;
              color: #14532D;
            }
          }
        }

        .upcoming-service {
          font-size: 1.15rem;
          font-weight: 800;
          color: #1E293B;
          margin: 0;
        }

        .upcoming-pet-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: #475569;

          .dot { color: #CBD5E1; }
        }

        .upcoming-date-box {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: #F9F8F6;
          padding: 0.75rem 1rem;
          border-radius: 10px;

          .date-item {
            display: flex;
            flex-direction: column;

            .lbl {
              font-size: 0.68rem;
              text-transform: uppercase;
              color: #64748B;
              font-weight: 700;
            }

            .val {
              font-size: 0.88rem;
              color: #1E293B;
              font-weight: 700;

              &.cost {
                color: #00875A;
              }
            }
          }
        }

        .card-footer-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
          margin-top: 0.25rem;

          .btn-sub-action {
            background: transparent;
            border: 1px solid #CBD5E1;
            padding: 0.4rem 0.9rem;
            border-radius: 50px;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            &:hover { background: #F1F5F9; }
          }

          .btn-sub-danger {
            background: transparent;
            border: 1px solid #FCA5A5;
            color: #DC2626;
            padding: 0.4rem 0.9rem;
            border-radius: 50px;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            &:hover { background: #FEF2F2; }
          }
        }
      }
    }

    /* HISTORIAL TABLA */
    .history-table-section {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);

      .table-header-box {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.25rem;

        .records-count {
          font-size: 0.82rem;
          color: #64748B;
          font-weight: 600;
        }
      }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .citas-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.88rem;

      th {
        padding: 0.85rem 1rem;
        background: #F9F8F6;
        color: #475569;
        font-weight: 700;
        font-size: 0.78rem;
        text-transform: uppercase;
        border-bottom: 1.5px solid #E2E8F0;
      }

      td {
        padding: 1rem;
        border-bottom: 1px solid #F1F5F9;
        color: #1E293B;
      }

      tr:hover td {
        background: #F8FAFC;
      }

      .code-pill {
        font-family: monospace;
        font-size: 0.82rem;
        font-weight: 700;
        color: #00875A;
      }

      .price-soles {
        color: #163A2C;
      }

      .status-pill {
        display: inline-block;
        padding: 0.25rem 0.65rem;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 700;

        &.atendida { background: #DCFCE7; color: #14532D; }
        &.confirmada { background: #E0F2FE; color: #0369A1; }
        &.cancelada { background: #FEE2E2; color: #991B1B; }
        &.pendiente { background: #FEF3C7; color: #92400E; }
      }

      .btn-view-ticket {
        background: #F1F5F9;
        border: none;
        padding: 0.4rem 0.75rem;
        border-radius: 6px;
        font-size: 0.78rem;
        font-weight: 600;
        color: #334155;
        cursor: pointer;
        &:hover { background: #E2E8F0; }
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
        margin-bottom: 1.5rem;

        .modal-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: #163A2C;
          margin: 0;
        }

        .modal-close-btn {
          background: none;
          border: none;
          font-size: 1.25rem;
          cursor: pointer;
        }
      }

      .cita-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;

          label {
            font-size: 0.82rem;
            font-weight: 600;
            color: #1E293B;
          }

          input, select, textarea {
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

          .btn-cancel {
            background: none;
            border: none;
            color: #64748B;
            font-weight: 600;
            cursor: pointer;
          }

          .btn-confirm {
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

    @media (max-width: 900px) {
      .upcoming-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ClienteCitasComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  modalAgendarAbierto = false;
  citaForm!: FormGroup;

  citasProximas = [
    {
      id: 1,
      codigo: 'CIT-2026-001',
      mascota: 'Max',
      servicio: 'Consulta Médica General',
      doctor: 'Dr. Carlos Mendoza',
      fecha: 'Hoy, 18 Nov',
      hora: '09:00 AM',
      costo: 65.00,
      estado: 'Confirmada'
    },
    {
      id: 2,
      codigo: 'CIT-2026-006',
      mascota: 'Max',
      servicio: 'Profilaxis y Limpieza Dental',
      doctor: 'Dr. Carlos Mendoza',
      fecha: '25 Nov 2026',
      hora: '10:00 AM',
      costo: 140.00,
      estado: 'Confirmada'
    }
  ];

  historialCitas = [
    { id: 101, codigo: 'CIT-2026-098', mascota: 'Max', servicio: 'Vacunación Séxtuple', doctor: 'Dr. Carlos Mendoza', fecha: '28/10/2026', hora: '10:30', costo: 75.00, estado: 'Atendida' },
    { id: 102, codigo: 'CIT-2026-085', mascota: 'Luna', servicio: 'Control Antiparasitario', doctor: 'Dra. Patricia Wong', fecha: '14/09/2026', hora: '16:00', costo: 45.00, estado: 'Atendida' },
    { id: 103, codigo: 'CIT-2026-072', mascota: 'Rocky', servicio: 'Evaluación Respiratoria', doctor: 'Dr. Carlos Mendoza', fecha: '02/08/2026', hora: '11:15', costo: 65.00, estado: 'Atendida' },
    { id: 104, codigo: 'CIT-2026-054', mascota: 'Luna', servicio: 'Esterilización / Cirugía Menor', doctor: 'Dra. Patricia Wong', fecha: '15/06/2026', hora: '08:30', costo: 280.00, estado: 'Atendida' }
  ];

  ngOnInit(): void {
    this.citaForm = this.fb.group({
      mascota: ['Max (Golden Retriever)', Validators.required],
      servicio: ['Consulta Veterinaria General (S/ 65.00)', Validators.required],
      fecha: ['', Validators.required],
      hora: ['09:00 AM', Validators.required],
      motivo: ['', Validators.required]
    });

    this.route.queryParams.subscribe(params => {
      if (params['agendar'] === 'true') {
        this.abrirModalAgendar();
      }
    });
  }

  abrirModalAgendar(): void {
    this.modalAgendarAbierto = true;
  }

  cerrarModalAgendar(): void {
    this.modalAgendarAbierto = false;
  }

  guardarCita(): void {
    if (this.citaForm.invalid) return;
    const v = this.citaForm.value;
    const nueva = {
      id: this.citasProximas.length + 10,
      codigo: 'CIT-2026-0' + (this.citasProximas.length + 7),
      mascota: v.mascota.split(' ')[0],
      servicio: v.servicio.split(' (')[0],
      doctor: 'Dr. Carlos Mendoza',
      fecha: v.fecha || 'Próxima semana',
      hora: v.hora,
      costo: 65.00,
      estado: 'Confirmada'
    };
    this.citasProximas.unshift(nueva);
    this.cerrarModalAgendar();
    alert('¡Cita registrada con éxito! Aparece ahora en tus citas próximas.');
  }

  reprogramar(cita: any): void {
    alert(`Reprogramar cita ${cita.codigo}: Selecciona nueva fecha en el calendario.`);
  }

  cancelar(cita: any): void {
    if (confirm(`¿Cancelar cita ${cita.codigo}?`)) {
      this.citasProximas = this.citasProximas.filter(c => c.id !== cita.id);
    }
  }

  verDetalle(h: any): void {
    alert(`Ficha de atención médica ${h.codigo} para ${h.mascota} - Total S/ ${h.costo.toFixed(2)}.`);
  }
}

