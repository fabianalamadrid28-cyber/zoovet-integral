import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-cliente-mascotas',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="mascotas-view">
      <!-- CABECERA -->
      <div class="view-header">
        <div>
          <span class="view-tag">Mis Animales</span>
          <h1 class="view-title">Mis Mascotas Registradas</h1>
          <p class="view-desc">Gestiona las fichas clínicas, peso, vacunas y citas de tus mascotas.</p>
        </div>
        <button type="button" class="btn-add-pet" (click)="abrirModal()">
          <span class="plus-icon">+</span>
          <span>Agregar Mascota</span>
        </button>
      </div>

      <!-- CUADRÍCULA DE TARJETAS POR MASCOTA -->
      <div class="pets-grid">
        @for (m of mascotas; track m.id) {
          <div class="pet-card">
            <div class="card-top">
              <div class="pet-avatar-big">
                {{ m.especie === 'Canino' ? '🐕' : (m.especie === 'Felino' ? '🐈' : '🐾') }}
              </div>
              <div class="pet-main-data">
                <span class="pet-specie-badge">{{ m.especie }} • {{ m.sexo }}</span>
                <h3 class="pet-name">{{ m.nombre }}</h3>
                <span class="pet-breed">{{ m.raza }}</span>
              </div>
            </div>

            <div class="pet-metrics-grid">
              <div class="metric-box">
                <span class="metric-label">Edad</span>
                <strong class="metric-value">{{ m.edadAnios }} años</strong>
              </div>
              <div class="metric-box">
                <span class="metric-label">Peso</span>
                <strong class="metric-value">{{ m.pesoKg }} kg</strong>
              </div>
              <div class="metric-box">
                <span class="metric-label">Última Visita</span>
                <strong class="metric-value">{{ m.ultimaVisita }}</strong>
              </div>
              <div class="metric-box highlight">
                <span class="metric-label">Próxima Vacuna</span>
                <strong class="metric-value">{{ m.proximaVacuna }}</strong>
              </div>
            </div>

            @if (m.notas) {
              <div class="pet-notes">
                <span>📝 <em>{{ m.notas }}</em></span>
              </div>
            }

            <div class="pet-card-actions">
              <a routerLink="/cliente/citas" [queryParams]="{ mascota: m.nombre, agendar: 'true' }" class="btn-card-action primary">
                📅 Agendar
              </a>
              <button type="button" class="btn-card-action secondary" (click)="verHistorial(m)">
                📋 Historial
              </button>
            </div>
          </div>
        }
      </div>

      <!-- MODAL PARA AGREGAR MASCOTA -->
      @if (modalAbierto) {
        <div class="modal-backdrop" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3 class="modal-title">Registrar Nueva Mascota</h3>
              <button type="button" class="modal-close-btn" (click)="cerrarModal()">✕</button>
            </div>

            <form [formGroup]="petForm" (ngSubmit)="guardarMascota()" class="pet-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Nombre de la mascota *</label>
                  <input type="text" formControlName="nombre" placeholder="Ej. Toby" />
                </div>
                <div class="form-group">
                  <label>Especie *</label>
                  <select formControlName="especie">
                    <option value="Canino">Canino (Perro)</option>
                    <option value="Felino">Felino (Gato)</option>
                    <option value="Otro">Otro animal de compañía</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Raza *</label>
                  <input type="text" formControlName="raza" placeholder="Ej. Labrador" />
                </div>
                <div class="form-group">
                  <label>Sexo *</label>
                  <select formControlName="sexo">
                    <option value="MACHO">Macho</option>
                    <option value="HEMBRA">Hembra</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Edad (Años) *</label>
                  <input type="number" formControlName="edadAnios" min="0" max="30" />
                </div>
                <div class="form-group">
                  <label>Peso aproximado (kg) *</label>
                  <input type="number" step="0.1" formControlName="pesoKg" />
                </div>
              </div>

              <div class="form-group">
                <label>Notas de salud o alergias</label>
                <textarea rows="2" formControlName="notas" placeholder="Ej. Alergia a picadura de pulgas..."></textarea>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save" [disabled]="petForm.invalid">Guardar Mascota</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .mascotas-view {
      display: flex;
      flex-direction: column;
      gap: 2rem;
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

      .btn-add-pet {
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
        transition: all 0.25s ease;

        &:hover {
          background: #00875A;
          transform: translateY(-2px);
        }
      }
    }

    .pets-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.75rem;
    }

    .pet-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.25s ease;

      &:hover {
        transform: translateY(-4px);
        border-color: #86EFAC;
        box-shadow: 0 10px 25px rgba(0, 135, 90, 0.1);
      }

      .card-top {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.25rem;

        .pet-avatar-big {
          width: 58px;
          height: 58px;
          border-radius: 16px;
          background: #F0FDF4;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          border: 1px solid #BBF7D0;
        }

        .pet-main-data {
          .pet-specie-badge {
            font-size: 0.72rem;
            font-weight: 700;
            color: #00875A;
            text-transform: uppercase;
          }

          .pet-name {
            font-size: 1.35rem;
            font-weight: 800;
            color: #1E293B;
            margin: 0;
            line-height: 1.2;
          }

          .pet-breed {
            font-size: 0.82rem;
            color: #64748B;
          }
        }
      }

      .pet-metrics-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
        background: #F9F8F6;
        padding: 1rem;
        border-radius: 12px;
        margin-bottom: 1rem;

        .metric-box {
          display: flex;
          flex-direction: column;

          .metric-label {
            font-size: 0.7rem;
            color: #64748B;
            text-transform: uppercase;
            font-weight: 700;
          }

          .metric-value {
            font-size: 0.88rem;
            color: #1E293B;
            font-weight: 700;
          }

          &.highlight .metric-value {
            color: #059669;
          }
        }
      }

      .pet-notes {
        font-size: 0.78rem;
        color: #475569;
        margin-bottom: 1.25rem;
        line-height: 1.4;
      }

      .pet-card-actions {
        display: flex;
        gap: 0.75rem;

        .btn-card-action {
          flex: 1;
          padding: 0.65rem 1rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
          text-align: center;
          text-decoration: none;
          cursor: pointer;
          border: none;
          transition: all 0.2s ease;

          &.primary {
            background: #163A2C;
            color: #FFFFFF;
            &:hover { background: #00875A; }
          }

          &.secondary {
            background: #F1F5F9;
            color: #334155;
            &:hover { background: #E2E8F0; }
          }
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
        align-items: center;
        justify-content: space-between;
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
          font-size: 1.2rem;
          cursor: pointer;
        }
      }

      .pet-form {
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
            &:focus { outline: none; border-color: #163A2C; }
          }
        }

        .modal-actions {
          display: flex;
          align-items: center;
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

    @media (max-width: 1024px) {
      .pets-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .pets-grid { grid-template-columns: 1fr; }
      .view-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
    }
  `]
})
export class ClienteMascotasComponent implements OnInit {
  modalAbierto = false;

  mascotas = [
    {
      id: 1,
      nombre: 'Max',
      especie: 'Canino',
      raza: 'Golden Retriever',
      sexo: 'Macho',
      edadAnios: 3,
      pesoKg: 28.5,
      ultimaVisita: '28 Oct 2026',
      proximaVacuna: '20 Nov 2026',
      notas: 'Alérgico a ciertos alimentos de maíz. Vacuna séxtuple al día.'
    },
    {
      id: 2,
      nombre: 'Luna',
      especie: 'Felino',
      raza: 'Siamés',
      sexo: 'Hembra',
      edadAnios: 2,
      pesoKg: 4.2,
      ultimaVisita: '14 Sep 2026',
      proximaVacuna: '05 Dic 2026',
      notas: 'Esterilizada. Dócil en consulta.'
    },
    {
      id: 3,
      nombre: 'Rocky',
      especie: 'Canino',
      raza: 'Bulldog Francés',
      sexo: 'Macho',
      edadAnios: 1,
      pesoKg: 11.8,
      ultimaVisita: '02 Nov 2026',
      proximaVacuna: '25 Nov 2026',
      notas: 'Control preventivo por vías respiratorias braquicéfalas.'
    }
  ];

  petForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.petForm = this.fb.group({
      nombre: ['', Validators.required],
      especie: ['Canino', Validators.required],
      raza: ['', Validators.required],
      sexo: ['MACHO', Validators.required],
      edadAnios: [1, [Validators.required, Validators.min(0)]],
      pesoKg: [5.0, [Validators.required, Validators.min(0.1)]],
      notas: ['']
    });
  }

  abrirModal(): void {
    this.petForm.reset({ especie: 'Canino', sexo: 'MACHO', edadAnios: 1, pesoKg: 5.0 });
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarMascota(): void {
    if (this.petForm.invalid) return;
    const val = this.petForm.value;
    const nueva = {
      id: this.mascotas.length + 1,
      nombre: val.nombre,
      especie: val.especie,
      raza: val.raza,
      sexo: val.sexo === 'MACHO' ? 'Macho' : 'Hembra',
      edadAnios: val.edadAnios,
      pesoKg: val.pesoKg,
      ultimaVisita: 'Pendiente',
      proximaVacuna: 'Por programar',
      notas: val.notas || 'Nueva mascota registrada en el sistema.'
    };
    this.mascotas.unshift(nueva);
    this.cerrarModal();
  }

  verHistorial(pet: any): void {
    alert(`Historial Clínico completo de ${pet.nombre}: 4 atenciones registradas.`);
  }
}

