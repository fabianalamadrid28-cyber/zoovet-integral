import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface PacienteClinico {
  id: number;
  codigoHC: string;
  nombre: string;
  especie: string;
  raza: string;
  sexo: 'Macho' | 'Hembra';
  edad: string;
  peso: string;
  tutor: string;
  telefono: string;
  email: string;
  ultimaVisita: string;
  motivoReciente: string;
  alertaMedica?: string;
  vacunacionAlDia: boolean;
}

@Component({
  selector: 'app-veterinario-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="pacientes-container">
      <!-- HEADER CON BUSCADOR -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Pacientes Registrados</h1>
          <p class="page-subtitle">Padrón clínico de mascotas con acceso directo a historias clínicas y antecedentes.</p>
        </div>
        <div class="header-stats">
          <span class="count-badge">{{ pacientesFiltrados.length }} pacientes encontrados</span>
        </div>
      </div>

      <!-- BARRA DE HERRAMIENTAS: BÚSQUEDA Y FILTROS -->
      <div class="toolbar-card">
        <div class="search-input-wrap">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            [(ngModel)]="terminoBusqueda"
            placeholder="Buscar por código HC, nombre de mascota o nombre del tutor..."
            class="search-input"
          />
          @if (terminoBusqueda) {
            <button class="clear-btn" (click)="terminoBusqueda = ''">✕</button>
          }
        </div>

        <div class="species-filter">
          <button class="filter-tab" [class.active]="especieFiltro === 'TODAS'" (click)="especieFiltro = 'TODAS'">Todas</button>
          <button class="filter-tab" [class.active]="especieFiltro === 'Canino'" (click)="especieFiltro = 'Canino'">🐶 Caninos</button>
          <button class="filter-tab" [class.active]="especieFiltro === 'Felino'" (click)="especieFiltro = 'Felino'">🐱 Felinos</button>
          <button class="filter-tab" [class.active]="especieFiltro === 'ALERTAS'" (click)="especieFiltro = 'ALERTAS'">⚠️ Con Alerta</button>
        </div>
      </div>

      <!-- CUADRÍCULA DE PACIENTES -->
      <div class="patients-grid">
        @for (paciente of pacientesFiltrados; track paciente.id) {
          <div class="patient-card">
            <div class="card-top">
              <span class="hc-badge">{{ paciente.codigoHC }}</span>
              @if (paciente.alertaMedica) {
                <span class="alert-badge" title="Alerta médica activa">⚠️ ALERTA</span>
              } @else {
                <span class="status-ok-badge">Sano</span>
              }
            </div>

            <div class="patient-identity">
              <div class="patient-avatar">
                {{ paciente.especie === 'Canino' ? '🐶' : (paciente.especie === 'Felino' ? '🐱' : '🐾') }}
              </div>
              <div class="patient-titles">
                <h3 class="patient-name">{{ paciente.nombre }}</h3>
                <p class="patient-breed">{{ paciente.especie }} • {{ paciente.raza }}</p>
                <div class="meta-chips">
                  <span>{{ paciente.sexo }}</span>
                  <span class="bullet">•</span>
                  <span>{{ paciente.edad }}</span>
                  <span class="bullet">•</span>
                  <strong class="weight">{{ paciente.peso }}</strong>
                </div>
              </div>
            </div>

            @if (paciente.alertaMedica) {
              <div class="alert-notice">
                <span class="alert-icon">⚠️</span>
                <span class="alert-text">{{ paciente.alertaMedica }}</span>
              </div>
            }

            <div class="tutor-box">
              <div class="tutor-row">
                <span class="t-label">Tutor:</span>
                <strong class="t-val">{{ paciente.tutor }}</strong>
              </div>
              <div class="tutor-row">
                <span class="t-label">Teléfono:</span>
                <span class="t-val">{{ paciente.telefono }}</span>
              </div>
              <div class="tutor-row">
                <span class="t-label">Última visita:</span>
                <span class="t-val">{{ paciente.ultimaVisita }}</span>
              </div>
              <div class="tutor-row">
                <span class="t-label">Motivo:</span>
                <span class="t-val text-truncate">{{ paciente.motivoReciente }}</span>
              </div>
            </div>

            <div class="card-footer-actions">
              <a
                routerLink="/veterinario/historias"
                [queryParams]="{ hc: paciente.codigoHC, nombre: paciente.nombre }"
                class="btn-view-hc"
              >
                <span>📖 Ver historia</span>
              </a>
              <a
                routerLink="/veterinario/recetas"
                [queryParams]="{ paciente: paciente.nombre, tutor: paciente.tutor }"
                class="btn-rx"
                title="Emitir receta médica"
              >
                💊 Receta
              </a>
            </div>
          </div>
        } @empty {
          <div class="empty-state">
            <span class="empty-icon">🔍</span>
            <h3>No se encontraron pacientes</h3>
            <p>Intenta con otro término de búsqueda o limpia los filtros.</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .pacientes-container {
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

      .count-badge {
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
      box-shadow: 0 2px 8px rgba(0,0,0,0.02);

      .search-input-wrap {
        display: flex;
        align-items: center;
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        border-radius: 50px;
        padding: 0.5rem 1rem;
        flex: 1;
        min-width: 280px;

        .search-icon {
          font-size: 1rem;
          color: #94A3B8;
          margin-right: 0.6rem;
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
          padding: 0 0.2rem;
        }
      }

      .species-filter {
        display: flex;
        gap: 0.4rem;

        .filter-tab {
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

    /* GRID DE TARJETAS */
    .patients-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.25rem;
    }

    .patient-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 12px rgba(0,0,0,0.03);
      transition: all 0.2s ease;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.06);
        border-color: #CBD5E1;
      }
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.85rem;

      .hc-badge {
        font-size: 0.75rem;
        font-weight: 800;
        background: #E8F5E9;
        color: #00875A;
        padding: 0.2rem 0.6rem;
        border-radius: 6px;
        letter-spacing: 0.05em;
      }

      .alert-badge {
        font-size: 0.68rem;
        font-weight: 800;
        background: #FEE2E2;
        color: #DC2626;
        padding: 0.2rem 0.55rem;
        border-radius: 20px;
        letter-spacing: 0.05em;
      }

      .status-ok-badge {
        font-size: 0.68rem;
        font-weight: 700;
        background: #F1F5F9;
        color: #64748B;
        padding: 0.2rem 0.55rem;
        border-radius: 20px;
      }
    }

    .patient-identity {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-bottom: 0.85rem;

      .patient-avatar {
        width: 52px;
        height: 52px;
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.8rem;
      }

      .patient-titles {
        display: flex;
        flex-direction: column;

        .patient-name {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #163A2C;
        }

        .patient-breed {
          margin: 0.15rem 0 0.25rem 0;
          font-size: 0.82rem;
          color: #64748B;
        }

        .meta-chips {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.78rem;
          color: #475569;

          .bullet { color: #CBD5E1; }
          .weight { color: #00875A; font-weight: 700; }
        }
      }
    }

    .alert-notice {
      background: #FEF2F2;
      border: 1px solid #FECACA;
      border-radius: 8px;
      padding: 0.5rem 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.85rem;

      .alert-icon { font-size: 0.95rem; }
      .alert-text {
        font-size: 0.78rem;
        color: #991B1B;
        font-weight: 700;
      }
    }

    .tutor-box {
      background: #F8FAFC;
      border-radius: 10px;
      padding: 0.75rem 0.85rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      margin-bottom: 1.1rem;

      .tutor-row {
        display: flex;
        justify-content: space-between;
        font-size: 0.78rem;

        .t-label {
          color: #64748B;
        }

        .t-val {
          color: #1E293B;
          text-align: right;
          max-width: 170px;

          &.text-truncate {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
      }
    }

    .card-footer-actions {
      display: flex;
      gap: 0.5rem;
      margin-top: auto;

      .btn-view-hc {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.4rem;
        background: #00875A;
        color: #FFFFFF;
        text-decoration: none;
        padding: 0.6rem 0.85rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.82rem;
        transition: all 0.2s;

        &:hover {
          background: #00A36C;
        }
      }

      .btn-rx {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.3rem;
        background: #F1F5F9;
        color: #163A2C;
        border: 1px solid #CBD5E1;
        text-decoration: none;
        padding: 0.6rem 0.85rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.82rem;
        transition: all 0.2s;

        &:hover {
          background: #E2E8F0;
        }
      }
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem 1rem;
      background: #FFFFFF;
      border-radius: 16px;
      border: 1px dashed #CBD5E1;

      .empty-icon { font-size: 2.5rem; }
      h3 { margin: 0.5rem 0 0.25rem 0; color: #163A2C; font-size: 1.15rem; }
      p { margin: 0; color: #64748B; font-size: 0.88rem; }
    }
  `]
})
export class VeterinarioPacientesComponent implements OnInit {
  terminoBusqueda = '';
  especieFiltro: 'TODAS' | 'Canino' | 'Felino' | 'ALERTAS' = 'TODAS';

  pacientes: PacienteClinico[] = [
    {
      id: 1,
      codigoHC: 'HC-1048',
      nombre: 'Max',
      especie: 'Canino',
      raza: 'Golden Retriever',
      sexo: 'Macho',
      edad: '3 años',
      peso: '28.5 kg',
      tutor: 'María Fernández',
      telefono: '987 654 321',
      email: 'maria.fernandez@gmail.com',
      ultimaVisita: 'Hoy, 09:00',
      motivoReciente: 'Control postquirúrgico y retiro de puntos',
      alertaMedica: 'Alérgico a Penicilina (reacción anafiláctica previa)',
      vacunacionAlDia: true
    },
    {
      id: 2,
      codigoHC: 'HC-1049',
      nombre: 'Michi',
      especie: 'Felino',
      raza: 'Siamés',
      sexo: 'Hembra',
      edad: '2 años',
      peso: '3.8 kg',
      tutor: 'Carlos Ramos',
      telefono: '912 345 678',
      email: 'carlos.ramos@gmail.com',
      ultimaVisita: 'Hoy, 09:45',
      motivoReciente: 'Vacunación Triple Felina + Pipeta antipulgas',
      vacunacionAlDia: true
    },
    {
      id: 3,
      codigoHC: 'HC-1050',
      nombre: 'Rocky',
      especie: 'Canino',
      raza: 'Bulldog Francés',
      sexo: 'Macho',
      edad: '4 años',
      peso: '12.4 kg',
      tutor: 'Lucía Morales',
      telefono: '945 123 789',
      email: 'lucia.morales@hotmail.com',
      ultimaVisita: '12/11/2026',
      motivoReciente: 'Dermatitis atópica con eritema interdigital',
      alertaMedica: 'Sensibilidad severa a corticoides orales',
      vacunacionAlDia: true
    },
    {
      id: 4,
      codigoHC: 'HC-1051',
      nombre: 'Luna',
      especie: 'Canino',
      raza: 'Labrador Retriever',
      sexo: 'Hembra',
      edad: '1 año',
      peso: '22.0 kg',
      tutor: 'Jorge Silva',
      telefono: '978 456 123',
      email: 'jorge.silva@outlook.com',
      ultimaVisita: '10/11/2026',
      motivoReciente: 'Evaluación pre-quirúrgica de ovariohisterectomía',
      vacunacionAlDia: true
    },
    {
      id: 5,
      codigoHC: 'HC-1052',
      nombre: 'Simba',
      especie: 'Felino',
      raza: 'Europeo Común',
      sexo: 'Macho',
      edad: '5 años',
      peso: '4.5 kg',
      tutor: 'Rosa Gómez',
      telefono: '933 222 111',
      email: 'rosa.gomez@gmail.com',
      ultimaVisita: '08/11/2026',
      motivoReciente: 'Enfermedad renal crónica estadio II bajo control',
      alertaMedica: 'Requiere dieta renal estricta y fluidoterapia SC',
      vacunacionAlDia: true
    },
    {
      id: 6,
      codigoHC: 'HC-1053',
      nombre: 'Thor',
      especie: 'Canino',
      raza: 'Pastor Alemán',
      sexo: 'Macho',
      edad: '6 años',
      peso: '34.2 kg',
      tutor: 'Fernando Castro',
      telefono: '921 789 654',
      email: 'fernando.castro@empresa.pe',
      ultimaVisita: '03/11/2026',
      motivoReciente: 'Displasia de cadera leve / Condroprotectores',
      vacunacionAlDia: true
    }
  ];

  ngOnInit(): void {}

  get pacientesFiltrados(): PacienteClinico[] {
    let resultado = this.pacientes;

    if (this.especieFiltro === 'Canino') {
      resultado = resultado.filter(p => p.especie === 'Canino');
    } else if (this.especieFiltro === 'Felino') {
      resultado = resultado.filter(p => p.especie === 'Felino');
    } else if (this.especieFiltro === 'ALERTAS') {
      resultado = resultado.filter(p => !!p.alertaMedica);
    }

    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.toLowerCase().trim();
      resultado = resultado.filter(p =>
        p.codigoHC.toLowerCase().includes(q) ||
        p.nombre.toLowerCase().includes(q) ||
        p.tutor.toLowerCase().includes(q) ||
        p.raza.toLowerCase().includes(q)
      );
    }

    return resultado;
  }
}
