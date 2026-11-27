import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface ItemReceta {
  id: number;
  codigo: string;
  paciente: string;
  especie: string;
  tutor: string;
  medicamentos: string;
  indicaciones: string;
  fechaEmision: string;
  vigencia: string;
  estado: 'VIGENTE' | 'FINALIZADA';
}

@Component({
  selector: 'app-veterinario-recetas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="recetas-container">
      <!-- HEADER -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Emisión de Recetas Médicas</h1>
          <p class="page-subtitle">Prescripción farmacológica veterinaria con firma digital y registro de posología.</p>
        </div>
        <div class="header-badge">
          <span class="colegiatura-badge">🩺 CMVP Nº 08452 • Dr. Carlos Mendoza</span>
        </div>
      </div>

      <!-- FORMULARIO CENTRADO PARA EMITIR RECETA -->
      <div class="form-wrapper">
        <div class="card-box form-card">
          <div class="card-title-row">
            <div class="title-with-icon">
              <span class="icon">💊</span>
              <div>
                <h3>Nueva Prescripción Médica Veterinaria</h3>
                <p>Complete los datos para generar la orden farmacológica oficial.</p>
              </div>
            </div>
            <span class="rx-code-preview">RX-2026-0{{ recetas.length + 1 }}</span>
          </div>

          @if (mensajeExito) {
            <div class="alert-success">
              <span>✓ Receta médica emitida y guardada con éxito. Lista para impresión o entrega al tutor.</span>
            </div>
          }

          <form (ngSubmit)="emitirReceta()" class="rx-form">
            <div class="form-row-2">
              <div class="form-group">
                <label>Paciente / Mascota:</label>
                <input
                  type="text"
                  [(ngModel)]="nuevaRx.paciente"
                  name="paciente"
                  placeholder="Ej. Max (Golden Retriever)"
                  required
                />
              </div>

              <div class="form-group">
                <label>Nombre del Propietario / Tutor:</label>
                <input
                  type="text"
                  [(ngModel)]="nuevaRx.tutor"
                  name="tutor"
                  placeholder="Ej. María Fernández"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label>Medicamento(s) y Concentración:</label>
              <input
                type="text"
                [(ngModel)]="nuevaRx.medicamento"
                name="medicamento"
                placeholder="Ej. Cefalexina 500 mg comprimidos + Meloxicam 1.5 mg/ml suspensión"
                required
              />
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label>Dosis y Vía de Administración:</label>
                <input
                  type="text"
                  [(ngModel)]="nuevaRx.dosis"
                  name="dosis"
                  placeholder="Ej. 1 comprimido cada 12 horas vía oral con alimento"
                  required
                />
              </div>

              <div class="form-group">
                <label>Duración del Tratamiento:</label>
                <input
                  type="text"
                  [(ngModel)]="nuevaRx.duracion"
                  name="duracion"
                  placeholder="Ej. Por 7 días consecutivos"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label>Indicaciones Adicionales y Cuidados:</label>
              <textarea
                rows="3"
                [(ngModel)]="nuevaRx.indicaciones"
                name="indicaciones"
                placeholder="Ej. No suspender el tratamiento antes del tiempo indicado. Si observa vómitos o diarrea, suspender y comunicarse de inmediato con la clínica."
              ></textarea>
            </div>

            <div class="form-submit-row">
              <button type="submit" class="btn-submit-rx">
                <span>💊 Emitir y Guardar Receta Médica</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- LISTADO DE RECETAS ACTIVAS RECIENTES -->
      <div class="card-box list-card">
        <div class="list-header">
          <div>
            <h3 class="list-title">Recetas Emitidas Recientemente</h3>
            <p class="list-subtitle">Historial de órdenes farmacológicas vigentes y archivadas.</p>
          </div>
          <span class="count-chip">{{ recetas.length }} emitidas</span>
        </div>

        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Paciente</th>
                <th>Tutor</th>
                <th>Medicamentos & Dosis</th>
                <th>Fecha Emisión</th>
                <th>Estado</th>
                <th class="text-right">Acción</th>
              </tr>
            </thead>
            <tbody>
              @for (rx of recetas; track rx.id) {
                <tr>
                  <td>
                    <span class="code-pill">{{ rx.codigo }}</span>
                  </td>
                  <td>
                    <div class="patient-cell">
                      <strong>{{ rx.paciente }}</strong>
                      <span class="species-tag">{{ rx.especie }}</span>
                    </div>
                  </td>
                  <td>{{ rx.tutor }}</td>
                  <td>
                    <div class="meds-cell">
                      <strong>{{ rx.medicamentos }}</strong>
                      <span class="notes">{{ rx.indicaciones }}</span>
                    </div>
                  </td>
                  <td>{{ rx.fechaEmision }}</td>
                  <td>
                    <span class="status-badge" [class.badge-active]="rx.estado === 'VIGENTE'">
                      {{ rx.estado === 'VIGENTE' ? 'Vigente' : 'Completada' }}
                    </span>
                  </td>
                  <td class="text-right">
                    <button class="btn-print" (click)="imprimirReceta(rx)" title="Imprimir Receta">
                      🖨️ Imprimir
                    </button>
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
    .recetas-container {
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

      .colegiatura-badge {
        background: #E8F5E9;
        color: #00875A;
        font-weight: 700;
        padding: 0.45rem 1rem;
        border-radius: 50px;
        font-size: 0.85rem;
        border: 1px solid #BBF7D0;
      }
    }

    .form-wrapper {
      max-width: 860px;
      margin: 0 auto;
      width: 100%;
    }

    .card-box {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }

    .form-card {
      .card-title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #E2E8F0;
        flex-wrap: wrap;
        gap: 0.75rem;

        .title-with-icon {
          display: flex;
          align-items: center;
          gap: 0.75rem;

          .icon {
            font-size: 1.8rem;
            background: #E8F5E9;
            width: 46px;
            height: 46px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
          }

          h3 {
            margin: 0;
            font-size: 1.15rem;
            font-weight: 800;
            color: #163A2C;
          }

          p {
            margin: 0.15rem 0 0 0;
            font-size: 0.82rem;
            color: #64748B;
          }
        }

        .rx-code-preview {
          background: #163A2C;
          color: #4ADE80;
          font-weight: 800;
          font-size: 0.85rem;
          padding: 0.35rem 0.8rem;
          border-radius: 8px;
          letter-spacing: 0.05em;
        }
      }
    }

    .alert-success {
      background: #DCFCE7;
      color: #15803D;
      padding: 0.75rem 1rem;
      border-radius: 10px;
      font-size: 0.88rem;
      font-weight: 700;
      margin-bottom: 1.25rem;
    }

    .rx-form {
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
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

      label {
        font-size: 0.82rem;
        font-weight: 600;
        color: #475569;
      }

      input, textarea {
        border: 1px solid #CBD5E1;
        border-radius: 10px;
        padding: 0.65rem 0.85rem;
        font-size: 0.9rem;
        font-family: inherit;
        background: #F8FAFC;
        color: #1E293B;
        outline: none;
        transition: border 0.2s;

        &:focus {
          border-color: #00875A;
          background: #FFFFFF;
        }
      }
    }

    .form-submit-row {
      display: flex;
      justify-content: flex-end;
      margin-top: 0.5rem;

      .btn-submit-rx {
        background: #00875A;
        color: #FFFFFF;
        border: none;
        padding: 0.85rem 1.8rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.92rem;
        cursor: pointer;
        transition: all 0.2s;
        box-shadow: 0 4px 14px rgba(0, 135, 90, 0.35);

        &:hover {
          background: #00A36C;
          transform: translateY(-2px);
        }
      }
    }

    /* LISTADO DE RECETAS */
    .list-card {
      .list-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.25rem;

        .list-title {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #163A2C;
        }

        .list-subtitle {
          margin: 0.2rem 0 0 0;
          font-size: 0.82rem;
          color: #64748B;
        }

        .count-chip {
          background: #F1F5F9;
          color: #475569;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 0.25rem 0.65rem;
          border-radius: 20px;
        }
      }
    }

    .rx-table-wrap {
      overflow-x: auto;
    }

    .rx-table {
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

      .patient-cell {
        display: flex;
        flex-direction: column;

        strong { color: #163A2C; }
        .species-tag { font-size: 0.75rem; color: #64748B; }
      }

      .meds-cell {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        max-width: 320px;

        strong { color: #1E293B; font-size: 0.85rem; }
        .notes { font-size: 0.78rem; color: #64748B; }
      }

      .status-badge {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;
        background: #F1F5F9;
        color: #64748B;

        &.badge-active {
          background: #DCFCE7;
          color: #15803D;
        }
      }

      .btn-print {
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
          border-color: #94A3B8;
        }
      }
    }

    @media (max-width: 768px) {
      .form-row-2 {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class VeterinarioRecetasComponent implements OnInit {
  mensajeExito = false;

  nuevaRx = {
    paciente: 'Max (Golden Retriever)',
    tutor: 'María Fernández',
    medicamento: 'Meloxicam 1.5 mg/ml suspensión oral',
    dosis: '0.1 mg/kg (2 ml) cada 24 horas con el alimento',
    duracion: 'Por 5 días consecutivos',
    indicaciones: 'Administrar preferentemente en la mañana. No combinar con otros AINEs ni corticoides.'
  };

  recetas: ItemReceta[] = [
    {
      id: 1,
      codigo: 'RX-2026-081',
      paciente: 'Max',
      especie: 'Canino (Golden)',
      tutor: 'María Fernández',
      medicamentos: 'Cefalexina 500 mg comprimidos',
      indicaciones: '1 comprimido cada 12h x 7 días con alimento.',
      fechaEmision: '16/11/2026',
      vigencia: '23/11/2026',
      estado: 'VIGENTE'
    },
    {
      id: 2,
      codigo: 'RX-2026-082',
      paciente: 'Michi',
      especie: 'Felino (Siamés)',
      tutor: 'Carlos Ramos',
      medicamentos: 'Selamectina Spot-on (Pipeta)',
      indicaciones: 'Aplicar en la nuca, repetir cada 30 días.',
      fechaEmision: '16/11/2026',
      vigencia: '16/12/2026',
      estado: 'VIGENTE'
    },
    {
      id: 3,
      codigo: 'RX-2026-083',
      paciente: 'Rocky',
      especie: 'Canino (Bulldog)',
      tutor: 'Lucía Morales',
      medicamentos: 'Oclacitinib 5.4 mg + Clorhexidina champú 3%',
      indicaciones: '1 tableta diaria x 14 días + baños 2 veces por semana.',
      fechaEmision: '12/11/2026',
      vigencia: '26/11/2026',
      estado: 'VIGENTE'
    }
  ];

  ngOnInit(): void {}

  emitirReceta(): void {
    const rx: ItemReceta = {
      id: Date.now(),
      codigo: `RX-2026-0${this.recetas.length + 1}`,
      paciente: this.nuevaRx.paciente,
      especie: 'Canino / Felino',
      tutor: this.nuevaRx.tutor,
      medicamentos: this.nuevaRx.medicamento,
      indicaciones: `${this.nuevaRx.dosis} • ${this.nuevaRx.duracion}. ${this.nuevaRx.indicaciones}`,
      fechaEmision: new Date().toLocaleDateString('es-PE'),
      vigencia: '30 días',
      estado: 'VIGENTE'
    };

    this.recetas.unshift(rx);
    this.mensajeExito = true;
    setTimeout(() => {
      this.mensajeExito = false;
    }, 4000);
  }

  imprimirReceta(rx: ItemReceta): void {
    alert(`Generando documento de impresión oficial para la receta ${rx.codigo} (${rx.paciente}).`);
  }
}
