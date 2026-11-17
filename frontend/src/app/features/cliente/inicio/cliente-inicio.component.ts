import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, UsuarioSesion } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cliente-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="cliente-inicio-container">
      
      <!-- BANNER VERDE OSCURO: "Hola, [Nombre]" -->
      <section class="welcome-banner">
        <div class="banner-content">
          <span class="welcome-badge">Panel de Control Personal</span>
          <h1 class="welcome-title">¡Hola, {{ usuario?.nombre || 'Propietario' }}! 👋</h1>
          <p class="welcome-subtitle">
            Bienvenido al portal ZooVet Integral. Aquí puedes monitorear la salud de tus mascotas, tus citas confirmadas y la gestión zootécnica de tus animales.
          </p>
        </div>
        <div class="banner-quick-actions">
          <a routerLink="/cliente/citas" [queryParams]="{ agendar: 'true' }" class="btn-banner-action">
            📅 Agendar Nueva Cita
          </a>
        </div>
      </section>

      <!-- CONTADORES DE ESTADO -->
      <section class="stats-row">
        <div class="stat-card">
          <div class="stat-icon-wrap mint">🐶</div>
          <div class="stat-info">
            <span class="stat-number">{{ misMascotas.length }}</span>
            <span class="stat-title">Mascotas Registradas</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-wrap emerald">📅</div>
          <div class="stat-info">
            <span class="stat-number">6</span>
            <span class="stat-title">Citas Totales</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-wrap gold">✅</div>
          <div class="stat-info">
            <span class="stat-number">4</span>
            <span class="stat-title">Citas Completadas</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-wrap blue">🌾</div>
          <div class="stat-info">
            <span class="stat-number">1</span>
            <span class="stat-title">Plan Zootécnico Activo</span>
          </div>
        </div>
      </section>

      <!-- TARJETA DESTACADA: PRÓXIMA CITA CONFIRMADA -->
      @if (proximaCita) {
        <section class="next-appointment-box">
          <div class="next-app-header">
            <div class="header-left">
              <span class="pulse-tag">🟢 Confirmada para Hoy</span>
              <h2 class="box-title">Próxima Cita Médica Confirmada</h2>
            </div>
            <span class="badge-status-confirmed">Estado: {{ proximaCita.estado }}</span>
          </div>

          <div class="next-app-grid">
            <div class="detail-item">
              <span class="detail-label">Paciente</span>
              <strong class="detail-val">🐾 {{ proximaCita.mascota }}</strong>
              <small class="detail-sub">{{ proximaCita.especieRaza }}</small>
            </div>

            <div class="detail-item">
              <span class="detail-label">Servicio</span>
              <strong class="detail-val">🩺 {{ proximaCita.servicio }}</strong>
              <small class="detail-sub">Sede Central Surco</small>
            </div>

            <div class="detail-item">
              <span class="detail-label">Médico Asignado</span>
              <strong class="detail-val">👨‍⚕️ {{ proximaCita.doctor }}</strong>
              <small class="detail-sub">Especialista en Clínica Menor</small>
            </div>

            <div class="detail-item">
              <span class="detail-label">Fecha y Hora</span>
              <strong class="detail-val">⏰ {{ proximaCita.fecha }} - {{ proximaCita.hora }}</strong>
              <small class="detail-sub">Duración estimada: 30 min</small>
            </div>

            <div class="detail-item cost-item">
              <span class="detail-label">Costo Estimado</span>
              <strong class="detail-val cost">S/ {{ proximaCita.costo.toFixed(2) }}</strong>
              <small class="detail-sub">Pago en recepción</small>
            </div>
          </div>

          <div class="next-app-actions">
            <button type="button" class="btn-action-outline" (click)="reagendarCita()">
              🔄 Reagendar Cita
            </button>
            <button type="button" class="btn-action-danger" (click)="cancelarCita()">
              ✕ Cancelar Cita
            </button>
          </div>
        </section>
      }

      <div class="two-columns-row">
        <!-- RESUMEN DE MIS MASCOTAS -->
        <section class="section-card flex-1">
          <div class="card-header-row">
            <div>
              <h3 class="card-title">Mis Mascotas</h3>
              <p class="card-sub">Acceso rápido al perfil de salud de tus animales</p>
            </div>
            <a routerLink="/cliente/mascotas" class="card-link">Ver todas ({{ misMascotas.length }}) →</a>
          </div>

          <div class="pets-mini-grid">
            @for (pet of misMascotas; track pet.id) {
              <div class="pet-mini-card">
                <div class="pet-avatar">{{ pet.especie === 'Canino' ? '🐶' : '🐱' }}</div>
                <div class="pet-mini-info">
                  <h4 class="pet-name">{{ pet.nombre }}</h4>
                  <span class="pet-desc">{{ pet.raza }} • {{ pet.edad }} años • {{ pet.peso }} kg</span>
                  <div class="pet-vaccine-badge">
                    <span>💉 Próx. Vacuna: <strong>{{ pet.proximaVacuna }}</strong></span>
                  </div>
                </div>
                <a routerLink="/cliente/citas" [queryParams]="{ mascota: pet.nombre }" class="btn-pet-book" title="Agendar consulta">
                  Agendar
                </a>
              </div>
            }
          </div>
        </section>

        <!-- HISTORIAL RECIENTE -->
        <section class="section-card flex-1">
          <div class="card-header-row">
            <div>
              <h3 class="card-title">Historial Reciente</h3>
              <p class="card-sub">Últimas atenciones veterinarias y diagnósticos</p>
            </div>
            <a routerLink="/cliente/citas" class="card-link">Ver historial completo →</a>
          </div>

          <div class="history-list">
            @for (item of historialReciente; track item.id) {
              <div class="history-item">
                <div class="history-date">
                  <span class="day">{{ item.dia }}</span>
                  <span class="month">{{ item.mes }}</span>
                </div>
                <div class="history-info">
                  <h4 class="history-service">{{ item.servicio }} - {{ item.mascota }}</h4>
                  <span class="history-doc">Atendido por {{ item.doctor }}</span>
                  <span class="history-diagnosis">{{ item.diagnostico }}</span>
                </div>
                <div class="history-cost">
                  <strong>S/ {{ item.costo.toFixed(2) }}</strong>
                  <span class="badge-success">Atendida</span>
                </div>
              </div>
            }
          </div>
        </section>
      </div>

    </div>
  `,
  styles: [`
    .cliente-inicio-container {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    /* BANNER VERDE OSCURO */
    .welcome-banner {
      background: linear-gradient(135deg, #163A2C 0%, #1B4332 100%);
      color: #FFFFFF;
      border-radius: 16px;
      padding: 2.5rem 2.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      box-shadow: 0 10px 25px rgba(22, 58, 44, 0.2);

      .welcome-badge {
        display: inline-block;
        font-size: 0.75rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #4ADE80;
        background: rgba(74, 222, 128, 0.15);
        padding: 0.35rem 0.85rem;
        border-radius: 50px;
        margin-bottom: 0.75rem;
      }

      .welcome-title {
        font-size: 2.1rem;
        font-weight: 800;
        margin: 0 0 0.5rem;
        letter-spacing: -0.02em;
      }

      .welcome-subtitle {
        font-size: 0.98rem;
        color: rgba(255, 255, 255, 0.85);
        margin: 0;
        max-width: 620px;
        line-height: 1.55;
      }

      .btn-banner-action {
        background: #00875A;
        color: #FFFFFF;
        padding: 0.85rem 1.6rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.95rem;
        text-decoration: none;
        white-space: nowrap;
        box-shadow: 0 4px 14px rgba(0, 135, 90, 0.4);
        transition: all 0.25s ease;

        &:hover {
          background: #00A36C;
          transform: translateY(-2px);
        }
      }
    }

    /* CONTADORES */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }

    .stat-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.35rem 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);

      .stat-icon-wrap {
        width: 50px;
        height: 50px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.4rem;

        &.mint { background: #DCFCE7; }
        &.emerald { background: #E0F2FE; }
        &.gold { background: #FEF3C7; }
        &.blue { background: #F1F5F9; }
      }

      .stat-number {
        font-size: 1.65rem;
        font-weight: 800;
        color: #163A2C;
        display: block;
        line-height: 1.1;
      }

      .stat-title {
        font-size: 0.82rem;
        color: #64748B;
        font-weight: 600;
      }
    }

    /* PRÓXIMA CITA CONFIRMADA */
    .next-appointment-box {
      background: #FFFFFF;
      border: 2px solid #86EFAC;
      border-radius: 16px;
      padding: 1.75rem 2rem;
      box-shadow: 0 6px 20px rgba(0, 135, 90, 0.08);

      .next-app-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #E2E8F0;

        .pulse-tag {
          font-size: 0.75rem;
          font-weight: 800;
          color: #059669;
          text-transform: uppercase;
          margin-bottom: 0.25rem;
          display: block;
        }

        .box-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #163A2C;
          margin: 0;
        }

        .badge-status-confirmed {
          background: #DCFCE7;
          color: #14532D;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.35rem 0.85rem;
          border-radius: 50px;
        }
      }

      .next-app-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.5rem;

        .detail-item {
          display: flex;
          flex-direction: column;

          .detail-label {
            font-size: 0.75rem;
            color: #64748B;
            text-transform: uppercase;
            font-weight: 700;
            margin-bottom: 0.2rem;
          }

          .detail-val {
            font-size: 0.98rem;
            color: #1E293B;
            font-weight: 700;

            &.cost {
              color: #00875A;
              font-size: 1.15rem;
            }
          }

          .detail-sub {
            font-size: 0.78rem;
            color: #64748B;
            margin-top: 0.15rem;
          }
        }
      }

      .next-app-actions {
        display: flex;
        align-items: center;
        gap: 1rem;
        justify-content: flex-end;

        .btn-action-outline {
          background: transparent;
          border: 1.5px solid #00875A;
          color: #00875A;
          padding: 0.6rem 1.25rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            background: #F0FDF4;
          }
        }

        .btn-action-danger {
          background: transparent;
          border: 1.5px solid #EF4444;
          color: #DC2626;
          padding: 0.6rem 1.25rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            background: #FEF2F2;
          }
        }
      }
    }

    /* DOS COLUMNAS */
    .two-columns-row {
      display: flex;
      gap: 1.75rem;
    }

    .section-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);

      &.flex-1 {
        flex: 1;
      }

      .card-header-row {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: 1.25rem;

        .card-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #163A2C;
          margin: 0 0 0.2rem;
        }

        .card-sub {
          font-size: 0.82rem;
          color: #64748B;
          margin: 0;
        }

        .card-link {
          font-size: 0.82rem;
          color: #00875A;
          font-weight: 700;
          text-decoration: none;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    /* MASCOTAS RESUMEN */
    .pets-mini-grid {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .pet-mini-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      background: #F9F8F6;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 0.9rem 1.15rem;
      transition: all 0.2s ease;

      &:hover {
        border-color: #86EFAC;
        transform: translateY(-2px);
      }

      .pet-avatar {
        font-size: 1.8rem;
        width: 44px;
        height: 44px;
        background: #FFFFFF;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 6px rgba(0,0,0,0.05);
      }

      .pet-mini-info {
        flex: 1;

        .pet-name {
          font-size: 1rem;
          font-weight: 800;
          color: #1E293B;
          margin: 0 0 0.15rem;
        }

        .pet-desc {
          font-size: 0.78rem;
          color: #64748B;
          display: block;
        }

        .pet-vaccine-badge {
          font-size: 0.74rem;
          color: #059669;
          margin-top: 0.2rem;
        }
      }

      .btn-pet-book {
        background: #163A2C;
        color: #FFFFFF;
        font-size: 0.78rem;
        font-weight: 700;
        padding: 0.45rem 0.9rem;
        border-radius: 50px;
        text-decoration: none;
        transition: all 0.2s ease;

        &:hover {
          background: #00875A;
        }
      }
    }

    /* HISTORIAL RECIENTE */
    .history-list {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .history-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.85rem 1rem;
      border-radius: 12px;
      background: #F9F8F6;
      border: 1px solid #E2E8F0;

      .history-date {
        width: 48px;
        height: 48px;
        background: #FFFFFF;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border: 1px solid #E2E8F0;

        .day {
          font-size: 1.05rem;
          font-weight: 800;
          color: #163A2C;
          line-height: 1;
        }

        .month {
          font-size: 0.65rem;
          text-transform: uppercase;
          color: #64748B;
          font-weight: 700;
        }
      }

      .history-info {
        flex: 1;

        .history-service {
          font-size: 0.92rem;
          font-weight: 700;
          color: #1E293B;
          margin: 0 0 0.15rem;
        }

        .history-doc {
          font-size: 0.75rem;
          color: #64748B;
          display: block;
        }

        .history-diagnosis {
          font-size: 0.75rem;
          color: #059669;
          font-weight: 600;
        }
      }

      .history-cost {
        text-align: right;
        display: flex;
        flex-direction: column;
        align-items: flex-end;

        strong {
          color: #163A2C;
          font-size: 0.95rem;
        }

        .badge-success {
          font-size: 0.68rem;
          background: #DCFCE7;
          color: #14532D;
          padding: 0.15rem 0.5rem;
          border-radius: 50px;
          font-weight: 700;
          margin-top: 0.2rem;
        }
      }
    }

    @media (max-width: 1100px) {
      .stats-row { grid-template-columns: repeat(2, 1fr); }
      .next-app-grid { grid-template-columns: repeat(2, 1fr); }
      .two-columns-row { flex-direction: column; }
    }

    @media (max-width: 600px) {
      .stats-row { grid-template-columns: 1fr; }
      .welcome-banner { flex-direction: column; align-items: flex-start; }
      .next-app-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ClienteInicioComponent implements OnInit {
  private authService = inject(AuthService);
  usuario: UsuarioSesion | null = null;

  misMascotas = [
    { id: 1, nombre: 'Max', especie: 'Canino', raza: 'Golden Retriever', edad: 3, peso: 28.5, proximaVacuna: '20 Nov 2026' },
    { id: 2, nombre: 'Luna', especie: 'Felino', raza: 'Siamés', edad: 2, peso: 4.2, proximaVacuna: '05 Dic 2026' },
    { id: 3, nombre: 'Rocky', especie: 'Canino', raza: 'Bulldog Francés', edad: 1, peso: 11.8, proximaVacuna: '25 Nov 2026' }
  ];

  proximaCita: any = {
    id: 1,
    mascota: 'Max',
    especieRaza: 'Golden Retriever (3 años)',
    servicio: 'Consulta General & Chequeo',
    doctor: 'Dr. Carlos Mendoza',
    fecha: 'Hoy, 18 Nov',
    hora: '09:00 AM',
    costo: 65.00,
    estado: 'Confirmada'
  };

  historialReciente = [
    { id: 101, dia: '28', mes: 'OCT', servicio: 'Vacunación Séxtuple', mascota: 'Max', doctor: 'Dr. Carlos Mendoza', diagnostico: 'Paciente en excelente condición', costo: 75.00 },
    { id: 102, dia: '14', mes: 'SEP', servicio: 'Control Antiparasitario', mascota: 'Luna', doctor: 'Dra. Patricia Wong', diagnostico: 'Desparasitación interna completada', costo: 45.00 },
    { id: 103, dia: '02', mes: 'AGO', servicio: 'Profilaxis Dental', mascota: 'Max', doctor: 'Dr. Carlos Mendoza', diagnostico: 'Limpieza dental con ultrasonido', costo: 140.00 }
  ];

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
  }

  reagendarCita(): void {
    alert('Función de reagendamiento abierta: Selecciona nuevo horario en el calendario de Citas.');
  }

  cancelarCita(): void {
    if (confirm('¿Estás seguro de que deseas cancelar la cita de hoy para Max?')) {
      this.proximaCita = null;
      alert('La cita ha sido cancelada.');
    }
  }
}

