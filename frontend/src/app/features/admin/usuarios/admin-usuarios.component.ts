import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface UsuarioSistema {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  rol: 'ROLE_ADMIN' | 'ROLE_VETERINARIO' | 'ROLE_ZOOTECNISTA' | 'ROLE_RECEPCION' | 'ROLE_CLIENTE';
  especialidadArea: string;
  fechaCreacion: string;
  activo: boolean;
}

@Component({
  selector: 'app-admin-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-usuarios-container">
      <!-- HEADER CON ACCIÓN DE REGISTRAR PERSONAL -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Gestión de Personal, Usuarios & Roles</h1>
          <p class="page-subtitle">Administración de credenciales de acceso, asignación de roles de seguridad (Spring Security) y permisos.</p>
        </div>
        <div class="header-actions">
          <button class="btn-nuevo-usuario" (click)="abrirModalUsuario()">
            <span class="plus-icon">+</span>
            <span>Nuevo Personal / Usuario</span>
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
            placeholder="Buscar por nombre, email o especialidad..."
            class="search-input"
          />
          @if (terminoBusqueda) {
            <button class="clear-btn" (click)="terminoBusqueda = ''">✕</button>
          }
        </div>

        <div class="role-filters">
          <button class="tab-btn" [class.active]="filtroRol === 'TODOS'" (click)="filtroRol = 'TODOS'">Todos</button>
          <button class="tab-btn" [class.active]="filtroRol === 'ROLE_ADMIN'" (click)="filtroRol = 'ROLE_ADMIN'">👑 Administradores</button>
          <button class="tab-btn" [class.active]="filtroRol === 'ROLE_VETERINARIO'" (click)="filtroRol = 'ROLE_VETERINARIO'">🩺 Veterinarios</button>
          <button class="tab-btn" [class.active]="filtroRol === 'ROLE_ZOOTECNISTA'" (click)="filtroRol = 'ROLE_ZOOTECNISTA'">🌾 Zootecnistas</button>
          <button class="tab-btn" [class.active]="filtroRol === 'ROLE_RECEPCION'" (click)="filtroRol = 'ROLE_RECEPCION'">📋 Recepción</button>
          <button class="tab-btn" [class.active]="filtroRol === 'ROLE_CLIENTE'" (click)="filtroRol = 'ROLE_CLIENTE'">👤 Clientes</button>
        </div>
      </div>

      <!-- TABLA DE USUARIOS Y ROLES -->
      <div class="card-box table-card">
        <div class="table-header-meta">
          <span class="count-tag">{{ usuariosFiltrados.length }} usuarios en sistema</span>
        </div>

        <div class="table-responsive">
          <table class="usuarios-table">
            <thead>
              <tr>
                <th>Colaborador / Usuario</th>
                <th>Rol Asignado</th>
                <th>Área / Especialidad</th>
                <th>Contacto</th>
                <th>Fecha Alta</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (user of usuariosFiltrados; track user.id) {
                <tr>
                  <td>
                    <div class="user-cell">
                      <div class="avatar" [ngClass]="getAvatarClass(user.rol)">
                        {{ obtenerIniciales(user.nombre, user.apellido) }}
                      </div>
                      <div class="user-info">
                        <strong class="user-name">{{ user.nombre }} {{ user.apellido }}</strong>
                        <span class="user-email">{{ user.email }}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="role-badge" [ngClass]="getRoleBadgeClass(user.rol)">
                      {{ getRoleLabel(user.rol) }}
                    </span>
                  </td>
                  <td>{{ user.especialidadArea }}</td>
                  <td>{{ user.telefono }}</td>
                  <td>{{ user.fechaCreacion }}</td>
                  <td>
                    <span class="status-badge" [class.active-badge]="user.activo">
                      {{ user.activo ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td class="text-right">
                    <button class="btn-toggle-status" (click)="toggleEstado(user)">
                      {{ user.activo ? 'Desactivar' : 'Reactivar' }}
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="empty-state">
                    No se encontraron usuarios con el filtro seleccionado.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- MODAL PARA CREAR NUEVO USUARIO CON SELECTOR DE ROL -->
      @if (modalAbierto) {
        <div class="modal-overlay" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>🔑 Dar de Alta Nuevo Usuario / Personal</h3>
              <button class="btn-close" (click)="cerrarModal()">✕</button>
            </div>

            <form (ngSubmit)="guardarUsuario()" class="modal-form">
              <div class="form-row-2">
                <div class="form-group">
                  <label>Nombres:</label>
                  <input type="text" [(ngModel)]="nuevoUsuario.nombre" name="nombre" required placeholder="Ej. Andrea" />
                </div>
                <div class="form-group">
                  <label>Apellidos:</label>
                  <input type="text" [(ngModel)]="nuevoUsuario.apellido" name="apellido" required placeholder="Ej. Beltrán" />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label>Correo Electrónico (Login):</label>
                  <input type="email" [(ngModel)]="nuevoUsuario.email" name="email" required placeholder="andrea.beltran@zoovet.pe" />
                </div>
                <div class="form-group">
                  <label>Contraseña Inicial:</label>
                  <input type="password" [(ngModel)]="nuevoUsuario.password" name="password" required placeholder="Mínimo 8 caracteres" />
                </div>
              </div>

              <!-- SELECTOR DEDICADO DE ROL DE SEGURIDAD (5 ROLES DEL SISTEMA) -->
              <div class="form-row-2">
                <div class="form-group">
                  <label class="label-highlight">Rol en el Sistema (Spring Security):</label>
                  <select [(ngModel)]="nuevoUsuario.rol" name="rol" required class="select-role">
                    <option value="ROLE_VETERINARIO">🩺 ROLE_VETERINARIO - Médico Veterinario</option>
                    <option value="ROLE_ZOOTECNISTA">🌾 ROLE_ZOOTECNISTA - Ingeniero Zootecnista</option>
                    <option value="ROLE_RECEPCION">📋 ROLE_RECEPCION - Personal de Recepción</option>
                    <option value="ROLE_ADMIN">👑 ROLE_ADMIN - Administrador General</option>
                    <option value="ROLE_CLIENTE">👤 ROLE_CLIENTE - Cliente / Tutor Registrado</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Área o Especialidad:</label>
                  <input type="text" [(ngModel)]="nuevoUsuario.especialidadArea" name="especialidadArea" placeholder="Ej. Cirugía Menores / Hatos Lecheros" required />
                </div>
              </div>

              <div class="form-group">
                <label>Teléfono de Contacto:</label>
                <input type="text" [(ngModel)]="nuevoUsuario.telefono" name="telefono" placeholder="987 000 111" required />
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save">Crear Cuenta</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-usuarios-container {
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

      .btn-nuevo-usuario {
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
        }
      }

      .role-filters {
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
      .count-tag { font-size: 0.82rem; color: #64748B; font-weight: 600; }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .usuarios-table {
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

      .user-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;

        .avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.85rem;
          color: #FFFFFF;

          &.av-admin { background: #163A2C; }
          &.av-vet { background: #00875A; }
          &.av-zoo { background: #0284C7; }
          &.av-recep { background: #D97706; }
          &.av-cliente { background: #64748B; }
        }

        .user-info {
          display: flex;
          flex-direction: column;

          .user-name { color: #163A2C; }
          .user-email { font-size: 0.75rem; color: #64748B; }
        }
      }

      .role-badge {
        font-size: 0.72rem;
        font-weight: 800;
        padding: 0.25rem 0.65rem;
        border-radius: 20px;
        letter-spacing: 0.03em;

        &.rb-admin { background: #FEF3C7; color: #92400E; }
        &.rb-vet { background: #DCFCE7; color: #15803D; }
        &.rb-zoo { background: #E0F2FE; color: #0284C7; }
        &.rb-recep { background: #FFEDD5; color: #C2410C; }
        &.rb-cliente { background: #F1F5F9; color: #475569; }
      }

      .status-badge {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;
        background: #F1F5F9;
        color: #64748B;

        &.active-badge {
          background: #DCFCE7;
          color: #15803D;
        }
      }

      .btn-toggle-status {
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
      max-width: 620px;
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

      label {
        font-size: 0.82rem;
        font-weight: 600;
        color: #475569;

        &.label-highlight {
          color: #00875A;
          font-weight: 800;
        }
      }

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

        &.select-role {
          font-weight: 700;
          color: #163A2C;
          border-color: #86EFAC;
          background: #F0FDF4;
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
export class AdminUsuariosComponent implements OnInit {
  terminoBusqueda = '';
  filtroRol: string = 'TODOS';
  modalAbierto = false;

  usuarios: UsuarioSistema[] = [
    {
      id: 1,
      nombre: 'Alejandro',
      apellido: 'Paredes',
      email: 'admin@zoovet.pe',
      telefono: '999 111 222',
      rol: 'ROLE_ADMIN',
      especialidadArea: 'Dirección General & Finanzas',
      fechaCreacion: '01/01/2026',
      activo: true
    },
    {
      id: 2,
      nombre: 'Dr. Carlos',
      apellido: 'Mendoza',
      email: 'veterinario@zoovet.pe',
      telefono: '987 123 456',
      rol: 'ROLE_VETERINARIO',
      especialidadArea: 'Cirugía & Clínica Menores',
      fechaCreacion: '05/01/2026',
      activo: true
    },
    {
      id: 3,
      nombre: 'Ing. Roberto',
      apellido: 'Salcedo',
      email: 'zootecnista@zoovet.pe',
      telefono: '976 543 210',
      rol: 'ROLE_ZOOTECNISTA',
      especialidadArea: 'Producción Bovina & Nutrición TMR',
      fechaCreacion: '10/01/2026',
      activo: true
    },
    {
      id: 4,
      nombre: 'Camila',
      apellido: 'Vargas',
      email: 'recepcion@zoovet.pe',
      telefono: '955 444 333',
      rol: 'ROLE_RECEPCION',
      especialidadArea: 'Atención al Cliente & Caja',
      fechaCreacion: '15/01/2026',
      activo: true
    },
    {
      id: 5,
      nombre: 'María',
      apellido: 'Fernández',
      email: 'cliente@zoovet.pe',
      telefono: '987 654 321',
      rol: 'ROLE_CLIENTE',
      especialidadArea: 'Propietaria de Mascotas',
      fechaCreacion: '20/01/2026',
      activo: true
    }
  ];

  nuevoUsuario = {
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    rol: 'ROLE_VETERINARIO' as any,
    especialidadArea: '',
    telefono: ''
  };

  ngOnInit(): void {}

  get usuariosFiltrados(): UsuarioSistema[] {
    let res = this.usuarios;

    if (this.filtroRol !== 'TODOS') {
      res = res.filter(u => u.rol === this.filtroRol);
    }

    if (this.terminoBusqueda.trim()) {
      const q = this.terminoBusqueda.toLowerCase().trim();
      res = res.filter(u =>
        u.nombre.toLowerCase().includes(q) ||
        u.apellido.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.especialidadArea.toLowerCase().includes(q)
      );
    }

    return res;
  }

  obtenerIniciales(nombre: string, apellido: string): string {
    const n = nombre ? nombre.charAt(0) : '';
    const a = apellido ? apellido.charAt(0) : '';
    return (n + a).toUpperCase();
  }

  getAvatarClass(rol: string): string {
    switch (rol) {
      case 'ROLE_ADMIN': return 'av-admin';
      case 'ROLE_VETERINARIO': return 'av-vet';
      case 'ROLE_ZOOTECNISTA': return 'av-zoo';
      case 'ROLE_RECEPCION': return 'av-recep';
      default: return 'av-cliente';
    }
  }

  getRoleBadgeClass(rol: string): string {
    switch (rol) {
      case 'ROLE_ADMIN': return 'rb-admin';
      case 'ROLE_VETERINARIO': return 'rb-vet';
      case 'ROLE_ZOOTECNISTA': return 'rb-zoo';
      case 'ROLE_RECEPCION': return 'rb-recep';
      default: return 'rb-cliente';
    }
  }

  getRoleLabel(rol: string): string {
    switch (rol) {
      case 'ROLE_ADMIN': return 'Super Admin';
      case 'ROLE_VETERINARIO': return 'Veterinario';
      case 'ROLE_ZOOTECNISTA': return 'Zootecnista';
      case 'ROLE_RECEPCION': return 'Recepción';
      default: return 'Cliente';
    }
  }

  abrirModalUsuario(): void {
    this.nuevoUsuario = {
      nombre: '',
      apellido: '',
      email: '',
      password: '',
      rol: 'ROLE_VETERINARIO',
      especialidadArea: '',
      telefono: ''
    };
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarUsuario(): void {
    const user: UsuarioSistema = {
      id: Date.now(),
      nombre: this.nuevoUsuario.nombre,
      apellido: this.nuevoUsuario.apellido,
      email: this.nuevoUsuario.email.trim().toLowerCase(),
      telefono: this.nuevoUsuario.telefono,
      rol: this.nuevoUsuario.rol,
      especialidadArea: this.nuevoUsuario.especialidadArea,
      fechaCreacion: new Date().toLocaleDateString('es-PE'),
      activo: true
    };

    this.usuarios.unshift(user);
    this.modalAbierto = false;
  }

  toggleEstado(user: UsuarioSistema): void {
    user.activo = !user.activo;
  }
}
