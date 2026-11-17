import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService, UsuarioSesion } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cliente-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="perfil-view">
      <div class="view-header">
        <span class="view-tag">Configuración de Cuenta</span>
        <h1 class="view-title">Mi Perfil</h1>
        <p class="view-desc">Actualiza tus datos de contacto, dirección y credenciales de seguridad.</p>
      </div>

      <div class="perfil-grid">
        <!-- TARJETA IZQUIERDA: RESUMEN DE USUARIO -->
        <aside class="profile-card">
          <div class="avatar-circle">{{ obtenerIniciales() }}</div>
          <h2 class="user-fullname">{{ usuario?.nombre }} {{ usuario?.apellido }}</h2>
          <span class="role-badge">Cliente ZooVet Integral</span>
          <p class="user-email">✉️ {{ usuario?.email }}</p>

          <div class="profile-stats">
            <div class="p-stat">
              <span class="val">3</span>
              <span class="lbl">Mascotas</span>
            </div>
            <div class="p-stat">
              <span class="val">6</span>
              <span class="lbl">Citas</span>
            </div>
            <div class="p-stat">
              <span class="val">2026</span>
              <span class="lbl">Miembro</span>
            </div>
          </div>

          <div class="membership-box">
            <span class="m-title">Sede de Afiliación</span>
            <strong>Sede Central Surco (Lima)</strong>
            <small>Atención de Urgencias 24/7</small>
          </div>
        </aside>

        <!-- FORMULARIOS A LA DERECHA -->
        <main class="forms-column">
          <!-- FORMULARIO 1: INFORMACIÓN PERSONAL -->
          <section class="form-section-card">
            <div class="section-title-row">
              <h3>Información Personal</h3>
              <p>Datos utilizados para las fichas clínicas de tus mascotas y comprobantes.</p>
            </div>

            <form [formGroup]="infoForm" (ngSubmit)="guardarInfo()" class="profile-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Nombres</label>
                  <input type="text" formControlName="nombre" />
                </div>
                <div class="form-group">
                  <label>Apellidos</label>
                  <input type="text" formControlName="apellido" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Correo Electrónico (Solo lectura)</label>
                  <input type="email" formControlName="email" readonly class="readonly-input" />
                </div>
                <div class="form-group">
                  <label>Teléfono Celular / WhatsApp</label>
                  <input type="tel" formControlName="telefono" />
                </div>
              </div>

              <div class="form-group">
                <label>Dirección / Fundo / Distrito</label>
                <input type="text" formControlName="direccion" />
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-save-pill" [disabled]="infoForm.invalid">
                  Guardar Cambios
                </button>
              </div>
            </form>
          </section>

          <!-- FORMULARIO 2: CAMBIAR CONTRASEÑA -->
          <section class="form-section-card">
            <div class="section-title-row">
              <h3>Seguridad y Contraseña</h3>
              <p>Te recomendamos usar una contraseña segura de al menos 6 caracteres.</p>
            </div>

            <form [formGroup]="passForm" (ngSubmit)="cambiarPassword()" class="profile-form">
              <div class="form-group">
                <label>Contraseña Actual</label>
                <input type="password" formControlName="actual" placeholder="••••••••" />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Nueva Contraseña</label>
                  <input type="password" formControlName="nueva" placeholder="Mínimo 6 caracteres" />
                </div>
                <div class="form-group">
                  <label>Confirmar Nueva Contraseña</label>
                  <input type="password" formControlName="confirmacion" placeholder="Repite la nueva contraseña" />
                </div>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-save-pill secondary" [disabled]="passForm.invalid">
                  Actualizar Contraseña
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .perfil-view {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .view-header {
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
    }

    .perfil-grid {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 2rem;
    }

    .profile-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 2.25rem 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      height: fit-content;

      .avatar-circle {
        width: 86px;
        height: 86px;
        border-radius: 50%;
        background: #163A2C;
        color: #4ADE80;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        font-weight: 800;
        margin-bottom: 1rem;
        box-shadow: 0 6px 16px rgba(22, 58, 44, 0.2);
      }

      .user-fullname {
        font-size: 1.35rem;
        font-weight: 800;
        color: #1E293B;
        margin: 0 0 0.3rem;
      }

      .role-badge {
        font-size: 0.75rem;
        font-weight: 700;
        color: #00875A;
        background: #DCFCE7;
        padding: 0.25rem 0.75rem;
        border-radius: 50px;
        margin-bottom: 0.85rem;
      }

      .user-email {
        font-size: 0.85rem;
        color: #64748B;
        margin-bottom: 1.5rem;
      }

      .profile-stats {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        background: #F9F8F6;
        padding: 1rem 0.5rem;
        border-radius: 12px;
        margin-bottom: 1.5rem;

        .p-stat {
          display: flex;
          flex-direction: column;

          .val {
            font-size: 1.15rem;
            font-weight: 800;
            color: #163A2C;
          }

          .lbl {
            font-size: 0.7rem;
            color: #64748B;
            text-transform: uppercase;
            font-weight: 600;
          }
        }
      }

      .membership-box {
        width: 100%;
        text-align: left;
        background: #F0FDF4;
        border: 1px solid #BBF7D0;
        padding: 1rem;
        border-radius: 12px;

        .m-title {
          font-size: 0.72rem;
          color: #059669;
          font-weight: 700;
          text-transform: uppercase;
          display: block;
        }

        strong {
          display: block;
          font-size: 0.92rem;
          color: #163A2C;
          margin: 0.2rem 0;
        }

        small {
          color: #64748B;
          font-size: 0.78rem;
        }
      }
    }

    .forms-column {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }

    .form-section-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);

      .section-title-row {
        margin-bottom: 1.5rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid #E2E8F0;

        h3 {
          font-size: 1.2rem;
          font-weight: 800;
          color: #163A2C;
          margin: 0 0 0.2rem;
        }

        p {
          font-size: 0.85rem;
          color: #64748B;
          margin: 0;
        }
      }

      .profile-form {
        display: flex;
        flex-direction: column;
        gap: 1.15rem;

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;

          label {
            font-size: 0.82rem;
            font-weight: 600;
            color: #1E293B;
          }

          input {
            padding: 0.8rem 1rem;
            border: 1.5px solid #E2E8F0;
            border-radius: 10px;
            font-size: 0.92rem;

            &:focus {
              outline: none;
              border-color: #00875A;
            }

            &.readonly-input {
              background: #F8FAFC;
              color: #64748B;
              cursor: not-allowed;
            }
          }
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 0.5rem;

          .btn-save-pill {
            background: #163A2C;
            color: #FFFFFF;
            padding: 0.75rem 1.75rem;
            border-radius: 50px;
            font-weight: 700;
            font-size: 0.92rem;
            border: none;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
              background: #00875A;
            }

            &.secondary {
              background: #00875A;
              &:hover { background: #006644; }
            }
          }
        }
      }
    }

    @media (max-width: 992px) {
      .perfil-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ClientePerfilComponent implements OnInit {
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  usuario: UsuarioSesion | null = null;
  infoForm!: FormGroup;
  passForm!: FormGroup;

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();

    this.infoForm = this.fb.group({
      nombre: [this.usuario?.nombre || 'María', Validators.required],
      apellido: [this.usuario?.apellido || 'Fernández', Validators.required],
      email: [this.usuario?.email || 'cliente@zoovet.pe'],
      telefono: ['987654321', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
      direccion: ['Av. Primavera 1050, Santiago de Surco - Lima', Validators.required]
    });

    this.passForm = this.fb.group({
      actual: ['', Validators.required],
      nueva: ['', [Validators.required, Validators.minLength(6)]],
      confirmacion: ['', Validators.required]
    });
  }

  obtenerIniciales(): string {
    if (!this.usuario) return 'CL';
    return (this.usuario.nombre[0] || 'C') + (this.usuario.apellido[0] || 'L');
  }

  guardarInfo(): void {
    if (this.infoForm.invalid) return;
    alert('¡Información personal actualizada con éxito!');
  }

  cambiarPassword(): void {
    if (this.passForm.invalid) return;
    alert('¡Contraseña cambiada exitosamente!');
    this.passForm.reset();
  }
}

