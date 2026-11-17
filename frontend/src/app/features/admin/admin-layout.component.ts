import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, UsuarioSesion } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-dashboard-layout">
      <!-- SIDEBAR FIJA EN VERDE BOSQUE OSCURO (#163A2C) -->
      <aside class="sidebar" [class.open-mobile]="sidebarMovilAbierta">
        <div class="sidebar-header">
          <a routerLink="/" class="sidebar-logo">
            <div class="logo-icon">👑</div>
            <div class="logo-text">
              <span class="logo-title">ZooVet <span class="accent">Integral</span></span>
              <span class="logo-badge">Panel de Control General</span>
            </div>
          </a>
          <button class="close-sidebar-btn" (click)="toggleSidebar()">✕</button>
        </div>

        <!-- Badge de Super Admin -->
        <div class="admin-badge-wrap">
          <div class="admin-indicator">
            <span class="shield-icon">🛡️</span>
            <div class="admin-text">
              <span class="admin-role">Dirección & Gerencia</span>
              <span class="admin-sub">Acceso Total al Sistema</span>
            </div>
          </div>
        </div>

        <!-- Navegación del Panel de Administración -->
        <nav class="sidebar-nav">
          <ul class="nav-list">
            <li>
              <a routerLink="/admin/dashboard" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">📊</span>
                <span class="nav-label">Dashboard Global</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/citas" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">📅</span>
                <span class="nav-label">Gestión de Citas</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/servicios" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">🩺</span>
                <span class="nav-label">Servicios (Catálogo)</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/clientes" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">👥</span>
                <span class="nav-label">Clientes & Tutores</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/zootecnia" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">🌾</span>
                <span class="nav-label">Módulo Zootecnia</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/usuarios" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">🔑</span>
                <span class="nav-label">Usuarios & Roles</span>
              </a>
            </li>
          </ul>
        </nav>

        <!-- Perfil del Administrador abajo con Cerrar Sesión -->
        <div class="sidebar-footer">
          <div class="user-card">
            <div class="user-avatar">{{ obtenerIniciales() }}</div>
            <div class="user-info">
              <span class="user-name">{{ usuario?.nombre }} {{ usuario?.apellido }}</span>
              <span class="user-role">Administrador General</span>
            </div>
          </div>
          <button type="button" class="btn-logout" (click)="onLogout()" title="Cerrar sesión">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="logout-icon">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <!-- ÁREA DE CONTENIDO PRINCIPAL -->
      <div class="main-wrapper">
        <header class="topbar">
          <button class="hamburger-menu" (click)="toggleSidebar()">☰</button>
          <div class="topbar-title">
            <span>ZooVet Integral</span> / <strong class="current-section">Administración & Auditoría</strong>
          </div>
          <div class="topbar-right">
            <div class="currency-indicator">
              <span>Moneda oficial: <strong>Soles (S/)</strong></span>
            </div>
            <a routerLink="/" class="btn-home-link" title="Ir a Landing pública">
              🌐 Ver Web
            </a>
          </div>
        </header>

        <main class="content-body">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard-layout {
      display: flex;
      min-height: 100vh;
      background-color: #F9F8F6;
      font-family: 'Plus Jakarta Sans', 'Poppins', sans-serif;
      color: #1E293B;
    }

    /* SIDEBAR */
    .sidebar {
      width: 270px;
      background-color: #163A2C;
      color: #FFFFFF;
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      bottom: 0;
      left: 0;
      z-index: 100;
      padding: 1.5rem 1.25rem;
      box-shadow: 4px 0 20px rgba(0, 0, 0, 0.08);
      transition: transform 0.3s ease;
    }

    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
      color: #FFFFFF;

      .logo-icon {
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.3rem;
      }

      .logo-title {
        font-size: 1.15rem;
        font-weight: 800;
        display: block;
        line-height: 1.1;

        .accent {
          color: #4ADE80;
        }
      }

      .logo-badge {
        font-size: 0.68rem;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.65);
        font-weight: 600;
        letter-spacing: 0.05em;
      }
    }

    .close-sidebar-btn {
      display: none;
      background: none;
      border: none;
      color: #fff;
      font-size: 1.25rem;
      cursor: pointer;
    }

    .admin-badge-wrap {
      margin-bottom: 1.5rem;
      background: rgba(255, 215, 0, 0.1);
      border: 1px solid rgba(255, 215, 0, 0.3);
      padding: 0.65rem 0.85rem;
      border-radius: 12px;
    }

    .admin-indicator {
      display: flex;
      align-items: center;
      gap: 0.65rem;

      .shield-icon {
        font-size: 1.4rem;
      }

      .admin-text {
        display: flex;
        flex-direction: column;

        .admin-role {
          font-size: 0.82rem;
          font-weight: 800;
          color: #FCD34D;
        }

        .admin-sub {
          font-size: 0.7rem;
          color: rgba(255, 255, 255, 0.75);
        }
      }
    }

    .sidebar-nav {
      flex: 1;
      overflow-y: auto;
    }

    .nav-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;

      li a {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        color: rgba(255, 255, 255, 0.8);
        padding: 0.75rem 1rem;
        border-radius: 12px;
        text-decoration: none;
        font-weight: 600;
        font-size: 0.92rem;
        transition: all 0.2s ease;

        .nav-icon {
          font-size: 1.15rem;
          line-height: 1;
        }

        &:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.08);
          transform: translateX(4px);
        }

        &.active {
          background: #00875A;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(0, 135, 90, 0.3);
        }
      }
    }

    .sidebar-footer {
      padding-top: 1.25rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .user-card {
      display: flex;
      align-items: center;
      gap: 0.75rem;

      .user-avatar {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: #00875A;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.95rem;
        border: 2px solid rgba(255, 255, 255, 0.2);
      }

      .user-info {
        display: flex;
        flex-direction: column;
        overflow: hidden;

        .user-name {
          font-size: 0.88rem;
          font-weight: 700;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-role {
          font-size: 0.72rem;
          color: rgba(255, 255, 255, 0.65);
        }
      }
    }

    .btn-logout {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.12);
      padding: 0.6rem 0.85rem;
      border-radius: 10px;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;

      .logout-icon {
        width: 16px;
        height: 16px;
      }

      &:hover {
        background: rgba(239, 68, 68, 0.2);
        color: #FCA5A5;
        border-color: rgba(239, 68, 68, 0.4);
      }
    }

    /* MAIN CONTENT */
    .main-wrapper {
      margin-left: 270px;
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .topbar {
      height: 64px;
      background: #FFFFFF;
      border-bottom: 1px solid #E2E8F0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      position: sticky;
      top: 0;
      z-index: 50;

      .hamburger-menu {
        display: none;
        background: none;
        border: none;
        font-size: 1.4rem;
        cursor: pointer;
        color: #1E293B;
      }

      .topbar-title {
        font-size: 0.95rem;
        color: #64748B;

        .current-section {
          color: #163A2C;
          font-weight: 700;
        }
      }

      .topbar-right {
        display: flex;
        align-items: center;
        gap: 1.25rem;

        .currency-indicator {
          font-size: 0.85rem;
          color: #163A2C;
          background: #F0FDF4;
          padding: 0.35rem 0.8rem;
          border-radius: 20px;
          border: 1px solid #BBF7D0;
        }

        .btn-home-link {
          text-decoration: none;
          color: #64748B;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 0.4rem 0.8rem;
          border-radius: 8px;
          border: 1px solid #E2E8F0;
          transition: all 0.2s;

          &:hover {
            color: #00875A;
            border-color: #00875A;
          }
        }
      }
    }

    .content-body {
      padding: 2rem;
      flex: 1;
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
    }

    @media (max-width: 992px) {
      .sidebar {
        transform: translateX(-100%);
      }

      .sidebar.open-mobile {
        transform: translateX(0);
      }

      .close-sidebar-btn {
        display: block;
      }

      .main-wrapper {
        margin-left: 0;
      }

      .topbar .hamburger-menu {
        display: block;
      }

      .content-body {
        padding: 1.25rem;
      }
    }
  `]
})
export class AdminLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  usuario: UsuarioSesion | null = null;
  sidebarMovilAbierta = false;

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
    if (!this.usuario) {
      this.usuario = {
        nombre: 'Alejandro',
        apellido: 'Paredes',
        email: 'admin@zoovet.pe',
        rol: 'ROLE_ADMIN',
        token: 'mock-token'
      };
    }
  }

  obtenerIniciales(): string {
    if (!this.usuario?.nombre) return 'AD';
    const n = this.usuario.nombre.charAt(0);
    const a = this.usuario.apellido ? this.usuario.apellido.charAt(0) : '';
    return (n + a).toUpperCase();
  }

  toggleSidebar(): void {
    this.sidebarMovilAbierta = !this.sidebarMovilAbierta;
  }

  cerrarSidebar(): void {
    this.sidebarMovilAbierta = false;
  }

  onLogout(): void {
    this.authService.logout();
  }
}
