import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';

interface EvolucionClinica {
  id: number;
  fecha: string;
  veterinario: string;
  diagnostico: string;
  constantes: { peso: string; temp: string; fc: string; fr: string };
  tratamiento: string;
  notas: string;
}

@Component({
  selector: 'app-veterinario-historias',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="historias-container">
      <!-- HEADER -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Historia Clínica & Evolución</h1>
          <p class="page-subtitle">Registro de anamnesis, examen físico, diagnóstico y evolución médica por consulta.</p>
        </div>
        <div class="header-tools">
          <div class="patient-select-wrap">
            <label for="selectPaciente">Paciente Activo:</label>
            <select id="selectPaciente" [(ngModel)]="pacienteSeleccionadoId" (change)="alCambiarPaciente()" class="patient-select">
              <option [value]="1">Max (Golden Retriever) - HC-1048</option>
              <option [value]="2">Michi (Siamés) - HC-1049</option>
              <option [value]="3">Rocky (Bulldog Francés) - HC-1050</option>
            </select>
          </div>
        </div>
      </div>

      <!-- BANNER DE DATOS GENERALES DEL PACIENTE -->
      <div class="patient-banner">
        <div class="banner-avatar">🐶</div>
        <div class="banner-info">
          <div class="banner-title-row">
            <h2>{{ paciente.nombre }}</h2>
            <span class="hc-tag">{{ paciente.hc }}</span>
            @if (paciente.alerta) {
              <span class="alert-pill">⚠️ {{ paciente.alerta }}</span>
            }
          </div>
          <div class="banner-meta">
            <span><strong>Especie/Raza:</strong> {{ paciente.especie }} • {{ paciente.raza }}</span>
            <span class="bullet">•</span>
            <span><strong>Edad:</strong> {{ paciente.edad }}</span>
            <span class="bullet">•</span>
            <span><strong>Sexo:</strong> {{ paciente.sexo }}</span>
            <span class="bullet">•</span>
            <span><strong>Tutor:</strong> {{ paciente.tutor }} ({{ paciente.telefono }})</span>
          </div>
        </div>
      </div>

      <!-- CUERPO PRINCIPAL: FORMULARIO DE EVOLUCIÓN + HISTORIAL PREVIO -->
      <div class="historias-layout">
        <!-- COLUMNA IZQUIERDA: FORMULARIO DE NUEVA CONSULTA -->
        <div class="form-column">
          <div class="card-box">
            <div class="card-title-row">
              <h3>📝 Nueva Evolución Médica</h3>
              <span class="fecha-chip">📅 Consulta: {{ fechaConsulta }}</span>
            </div>

            @if (mensajeGuardado) {
              <div class="success-alert">
                <span>✓ Evolución clínica guardada exitosamente en la Historia Clínica digital.</span>
              </div>
            }

            <form (ngSubmit)="guardarEvolucion()" class="evolucion-form">
              <!-- 4 CONSTANTES VITALES -->
              <div class="section-block">
                <span class="section-title">1. Constantes Vitales & Triaje</span>
                <div class="vitals-inputs-grid">
                  <div class="vital-field">
                    <label>Peso (kg)</label>
                    <div class="input-unit">
                      <input type="number" step="0.1" [(ngModel)]="nuevaEvolucion.peso" name="peso" required />
                      <span class="unit">kg</span>
                    </div>
                  </div>

                  <div class="vital-field">
                    <label>Temperatura</label>
                    <div class="input-unit">
                      <input type="number" step="0.1" [(ngModel)]="nuevaEvolucion.temperatura" name="temperatura" required />
                      <span class="unit">°C</span>
                    </div>
                  </div>

                  <div class="vital-field">
                    <label>Frecuencia Cardíaca</label>
                    <div class="input-unit">
                      <input type="number" [(ngModel)]="nuevaEvolucion.fc" name="fc" required />
                      <span class="unit">lpm</span>
                    </div>
                  </div>

                  <div class="vital-field">
                    <label>Frecuencia Resp.</label>
                    <div class="input-unit">
                      <input type="number" [(ngModel)]="nuevaEvolucion.fr" name="fr" required />
                      <span class="unit">rpm</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- ANAMNESIS Y MOTIVO -->
              <div class="section-block">
                <span class="section-title">2. Anamnesis y Examen Físico</span>
                <div class="form-group">
                  <label>Anamnesis / Síntomas referidos por el tutor:</label>
                  <textarea
                    rows="3"
                    [(ngModel)]="nuevaEvolucion.anamnesis"
                    name="anamnesis"
                    placeholder="Describa el motivo de consulta, apetito, estado general y hallazgos a la palpación..."
                    required
                  ></textarea>
                </div>
              </div>

              <!-- DIAGNÓSTICO -->
              <div class="section-block">
                <span class="section-title">3. Diagnóstico Clínico</span>
                <div class="form-group">
                  <label>Diagnóstico definitivo o presuntivo:</label>
                  <input
                    type="text"
                    [(ngModel)]="nuevaEvolucion.diagnostico"
                    name="diagnostico"
                    placeholder="Ej. Cicatrización adecuada herida quirúrgica / Sin signos de infección"
                    required
                  />
                </div>
              </div>

              <!-- TRATAMIENTO Y PLAN -->
              <div class="section-block">
                <span class="section-title">4. Plan Terapéutico y Tratamiento</span>
                <div class="form-group">
                  <label>Tratamiento aplicado en clínica y recomendaciones domiciliarias:</label>
                  <textarea
                    rows="3"
                    [(ngModel)]="nuevaEvolucion.tratamiento"
                    name="tratamiento"
                    placeholder="Detalle de medicación aplicada, cuidados tópicos y fecha de próxima reevaluación..."
                    required
                  ></textarea>
                </div>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-submit">
                  <span>💾 Guardar evolución médica</span>
                </button>
                <a
                  routerLink="/veterinario/recetas"
                  [queryParams]="{ paciente: paciente.nombre, tutor: paciente.tutor }"
                  class="btn-emit-rx-secondary"
                >
                  <span>💊 Ir a Recetar Medicamentos</span>
                </a>
              </div>
            </form>
          </div>
        </div>

        <!-- COLUMNA DERECHA: ANTECEDENTES Y HISTORIAL PREVIO -->
        <div class="history-column">
          <div class="card-box">
            <h3 class="box-title">Historial de Evoluciones Previas</h3>
            <p class="box-subtitle">Registros anteriores en la historia clínica del paciente.</p>

            <div class="timeline-list">
              @for (evo of evolucionesPrevias; track evo.id) {
                <div class="timeline-item">
                  <div class="timeline-marker"></div>
                  <div class="timeline-content">
                    <div class="timeline-header">
                      <strong class="timeline-date">{{ evo.fecha }}</strong>
                      <span class="timeline-vet">{{ evo.veterinario }}</span>
                    </div>

                    <div class="timeline-vitals">
                      <span>⚖️ {{ evo.constantes.peso }}</span>
                      <span>🌡️ {{ evo.constantes.temp }}</span>
                      <span>❤️ {{ evo.constantes.fc }}</span>
                      <span>🫁 {{ evo.constantes.fr }}</span>
                    </div>

                    <div class="timeline-dx">
                      <strong>Dx:</strong> {{ evo.diagnostico }}
                    </div>

                    <div class="timeline-tx">
                      <strong>Tx:</strong> {{ evo.tratamiento }}
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .historias-container {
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

      .patient-select-wrap {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        padding: 0.4rem 0.8rem;
        border-radius: 12px;

        label {
          font-size: 0.82rem;
          color: #64748B;
          font-weight: 600;
        }

        .patient-select {
          border: none;
          background: transparent;
          font-weight: 700;
          color: #163A2C;
          outline: none;
          cursor: pointer;
        }
      }
    }

    /* BANNER PACIENTE */
    .patient-banner {
      background: #163A2C;
      color: #FFFFFF;
      border-radius: 16px;
      padding: 1.25rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.25rem;
      box-shadow: 0 4px 14px rgba(22, 58, 44, 0.2);

      .banner-avatar {
        font-size: 2.2rem;
        background: rgba(255, 255, 255, 0.12);
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 14px;
        border: 2px solid rgba(74, 222, 128, 0.4);
      }

      .banner-info {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;

        .banner-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;

          h2 {
            margin: 0;
            font-size: 1.4rem;
            font-weight: 800;
          }

          .hc-tag {
            background: #00875A;
            font-size: 0.75rem;
            font-weight: 700;
            padding: 0.2rem 0.6rem;
            border-radius: 6px;
          }

          .alert-pill {
            background: #DC2626;
            color: #FFFFFF;
            font-size: 0.75rem;
            font-weight: 700;
            padding: 0.2rem 0.6rem;
            border-radius: 20px;
          }
        }

        .banner-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.8);
          flex-wrap: wrap;

          .bullet { color: rgba(255, 255, 255, 0.3); }
          strong { color: #FFFFFF; }
        }
      }
    }

    /* LAYOUT FORMULARIO + HISTORIAL */
    .historias-layout {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 1.5rem;
      align-items: start;
    }

    .card-box {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);

      .card-title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.25rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid #E2E8F0;

        h3 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #163A2C;
        }

        .fecha-chip {
          font-size: 0.82rem;
          font-weight: 600;
          color: #00875A;
          background: #E8F5E9;
          padding: 0.25rem 0.65rem;
          border-radius: 20px;
        }
      }

      .box-title {
        margin: 0;
        font-size: 1.1rem;
        font-weight: 800;
        color: #163A2C;
      }

      .box-subtitle {
        margin: 0.2rem 0 1.25rem 0;
        font-size: 0.82rem;
        color: #64748B;
      }
    }

    .success-alert {
      background: #DCFCE7;
      color: #15803D;
      padding: 0.75rem 1rem;
      border-radius: 10px;
      font-size: 0.85rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .evolucion-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .section-block {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;

      .section-title {
        font-size: 0.85rem;
        font-weight: 700;
        color: #00875A;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
    }

    .vitals-inputs-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.75rem;

      .vital-field {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;

        label {
          font-size: 0.75rem;
          font-weight: 600;
          color: #475569;
        }

        .input-unit {
          display: flex;
          align-items: center;
          border: 1px solid #CBD5E1;
          border-radius: 8px;
          background: #F8FAFC;
          overflow: hidden;

          input {
            width: 100%;
            border: none;
            background: transparent;
            padding: 0.5rem 0.6rem;
            font-size: 0.95rem;
            font-weight: 700;
            color: #163A2C;
            outline: none;
          }

          .unit {
            padding: 0.5rem 0.6rem;
            background: #E2E8F0;
            color: #475569;
            font-size: 0.75rem;
            font-weight: 700;
          }
        }
      }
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

    .form-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-top: 0.5rem;
      flex-wrap: wrap;

      .btn-submit {
        background: #00875A;
        color: #FFFFFF;
        border: none;
        padding: 0.85rem 1.6rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.92rem;
        cursor: pointer;
        transition: all 0.2s;
        box-shadow: 0 4px 12px rgba(0, 135, 90, 0.35);

        &:hover {
          background: #00A36C;
          transform: translateY(-2px);
        }
      }

      .btn-emit-rx-secondary {
        background: #F1F5F9;
        color: #163A2C;
        text-decoration: none;
        padding: 0.85rem 1.4rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.88rem;
        border: 1px solid #CBD5E1;
        transition: all 0.2s;

        &:hover {
          background: #E2E8F0;
        }
      }
    }

    /* TIMELINE HISTORIAL */
    .timeline-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 8px;
        bottom: 8px;
        left: 8px;
        width: 2px;
        background: #E2E8F0;
      }
    }

    .timeline-item {
      display: flex;
      gap: 1rem;
      position: relative;

      .timeline-marker {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #00875A;
        border: 3px solid #E8F5E9;
        margin-top: 2px;
        flex-shrink: 0;
        z-index: 1;
      }

      .timeline-content {
        flex: 1;
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;

        .timeline-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;

          .timeline-date {
            color: #163A2C;
          }

          .timeline-vet {
            color: #64748B;
          }
        }

        .timeline-vitals {
          display: flex;
          gap: 0.6rem;
          font-size: 0.75rem;
          color: #475569;
          background: #FFFFFF;
          padding: 0.3rem 0.5rem;
          border-radius: 6px;
          border: 1px solid #E2E8F0;
          width: fit-content;
        }

        .timeline-dx {
          font-size: 0.82rem;
          color: #1E293B;

          strong {
            color: #00875A;
          }
        }

        .timeline-tx {
          font-size: 0.8rem;
          color: #64748B;
        }
      }
    }

    @media (max-width: 1024px) {
      .historias-layout {
        grid-template-columns: 1fr;
      }
      .vitals-inputs-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class VeterinarioHistoriasComponent implements OnInit {
  fechaConsulta = '16 de Noviembre, 2026';
  pacienteSeleccionadoId = 1;
  mensajeGuardado = false;

  paciente = {
    id: 1,
    nombre: 'Max',
    hc: 'HC-1048',
    especie: 'Canino',
    raza: 'Golden Retriever',
    edad: '3 años',
    sexo: 'Macho',
    tutor: 'María Fernández',
    telefono: '987 654 321',
    alerta: 'Alérgico a Penicilina'
  };

  nuevaEvolucion = {
    peso: 28.5,
    temperatura: 38.6,
    fc: 94,
    fr: 24,
    anamnesis: 'Paciente acude a control postquirúrgico a los 10 días de herniorrafia umbilical. Come con normalidad, ánimo activo.',
    diagnostico: 'Evolución postquirúrgica favorable, herida en fase final de cicatrización sin exudados ni fístulas.',
    tratamiento: 'Retiro completo de puntos de sutura de nylon. Antisepsia tópica con clorhexidina al 2%. Alta quirúrgica.'
  };

  evolucionesPrevias: EvolucionClinica[] = [
    {
      id: 101,
      fecha: '06/11/2026',
      veterinario: 'Dr. Carlos Mendoza',
      diagnostico: 'Hernia umbilical reducible no complicada / Programación quirúrgica',
      constantes: { peso: '28.2 kg', temp: '38.5 °C', fc: '92 lpm', fr: '22 rpm' },
      tratamiento: 'Herniorrafia umbilical programada. Protocolo anestésico libre de penicilinas.',
      notas: 'Cirugía exitosa sin incidentes.'
    },
    {
      id: 102,
      fecha: '15/09/2026',
      veterinario: 'Dra. Andrea Beltrán',
      diagnostico: 'Otitis externa eritemato-ceruminosa bilateral',
      constantes: { peso: '27.9 kg', temp: '38.7 °C', fc: '96 lpm', fr: '26 rpm' },
      tratamiento: 'Limpieza de conducto auditivo con ótico ceruminolítico + gotas óticas cada 12h x 7 días.',
      notas: 'Resolución completa al control.'
    }
  ];

  ngOnInit(): void {
    const hoy = new Date();
    this.fechaConsulta = hoy.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  alCambiarPaciente(): void {
    if (this.pacienteSeleccionadoId === 1) {
      this.paciente = {
        id: 1,
        nombre: 'Max',
        hc: 'HC-1048',
        especie: 'Canino',
        raza: 'Golden Retriever',
        edad: '3 años',
        sexo: 'Macho',
        tutor: 'María Fernández',
        telefono: '987 654 321',
        alerta: 'Alérgico a Penicilina'
      };
      this.nuevaEvolucion.peso = 28.5;
    } else if (this.pacienteSeleccionadoId === 2) {
      this.paciente = {
        id: 2,
        nombre: 'Michi',
        hc: 'HC-1049',
        especie: 'Felino',
        raza: 'Siamés',
        edad: '2 años',
        sexo: 'Hembra',
        tutor: 'Carlos Ramos',
        telefono: '912 345 678',
        alerta: ''
      };
      this.nuevaEvolucion.peso = 3.8;
      this.nuevaEvolucion.temperatura = 38.3;
      this.nuevaEvolucion.anamnesis = 'Control preventivo anual y desparasitación.';
      this.nuevaEvolucion.diagnostico = 'Paciente clínicamente sano apto para inmunización.';
      this.nuevaEvolucion.tratamiento = 'Administración vacuna Triple Felina + pipeta selamectina.';
    } else {
      this.paciente = {
        id: 3,
        nombre: 'Rocky',
        hc: 'HC-1050',
        especie: 'Canino',
        raza: 'Bulldog Francés',
        edad: '4 años',
        sexo: 'Macho',
        tutor: 'Lucía Morales',
        telefono: '945 123 789',
        alerta: 'Sensibilidad a corticoides orales'
      };
      this.nuevaEvolucion.peso = 12.4;
      this.nuevaEvolucion.anamnesis = 'Prurito interdigital y eritema en pliegues faciales.';
      this.nuevaEvolucion.diagnostico = 'Dermatitis atópica estacional / Pododermatitis bacteriana secundaria.';
      this.nuevaEvolucion.tratamiento = 'Champúterapia con clorhexidina al 3% + Oclacitinib 5.4mg vía oral.';
    }
    this.mensajeGuardado = false;
  }

  guardarEvolucion(): void {
    const nueva: EvolucionClinica = {
      id: Date.now(),
      fecha: this.fechaConsulta,
      veterinario: 'Dr. Carlos Mendoza',
      diagnostico: this.nuevaEvolucion.diagnostico,
      constantes: {
        peso: `${this.nuevaEvolucion.peso} kg`,
        temp: `${this.nuevaEvolucion.temperatura} °C`,
        fc: `${this.nuevaEvolucion.fc} lpm`,
        fr: `${this.nuevaEvolucion.fr} rpm`
      },
      tratamiento: this.nuevaEvolucion.tratamiento,
      notas: 'Evolución registrada desde el panel de consulta médica.'
    };

    this.evolucionesPrevias.unshift(nueva);
    this.mensajeGuardado = true;
    setTimeout(() => {
      this.mensajeGuardado = false;
    }, 4000);
  }
}
