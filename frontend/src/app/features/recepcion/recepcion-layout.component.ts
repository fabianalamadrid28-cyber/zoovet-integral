import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, UsuarioSesion } from '../../core/services/auth.service';

@Component({
  selector: 'app-recepcion-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="recepcion-layout">
      <!-- SIDEBAR FIJA EN VERDE BOSQUE OSCURO (#163A2C) -->
      <aside class="sidebar" [class.open-mobile]="sidebarMovilAbierta">
        <div class="sidebar-header">
          <a routerLink="/" class="sidebar-logo">
            <div class="logo-icon">📋</div>
            <div class="logo-text">
              <span class="logo-title">ZooVet <span class="accent">Integral</span></span>
              <span class="logo-badge">Panel Recepción</span>
            </div>
          </a>
          <button class="close-sidebar-btn" (click)="toggleSidebar()">✕</button>
        </div>

        <!-- Indicador de Turno de Guardia -->
        <div class="shift-badge-box">
          <span class="shift-dot"></span>
          <div class="shift-info">
            <strong class="shift-title">Turno Mañana (8 AM - 4 PM)</strong>
            <span class="shift-sub">Sede Central Surco • En línea</span>
          </div>
        </div>

        <!-- Navegación del Panel de Recepción -->
        <nav class="sidebar-nav">
          <ul class="nav-list">
            <li>
              <a routerLink="/recepcion/resumen" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">📊</span>
                <span class="nav-label">Resumen</span>
              </a>
            </li>
            <li>
              <a routerLink="/recepcion/agenda" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">📅</span>
                <span class="nav-label">Agenda del Día</span>
              </a>
            </li>
            <li>
              <a routerLink="/recepcion/clientes" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">👥</span>
                <span class="nav-label">Clientes & Pacientes</span>
              </a>
            </li>
            <li>
              <a routerLink="/recepcion/caja" routerLinkActive="active" (click)="cerrarSidebar()">
                <span class="nav-icon">💵</span>
                <span class="nav-label">Caja & Cobranzas</span>
              </a>
            </li>
          </ul>
        </nav>

        <!-- Perfil del recepcionista abajo con turno y cerrar sesión -->
        <div class="sidebar-footer">
          <div class="user-card">
            <div class="user-avatar">{{ obtenerIniciales() }}</div>
            <div class="user-info">
              <span class="user-name">{{ usuario?.nombre }} {{ usuario?.apellido }}</span>
              <span class="user-role">Recepción / Triaje</span>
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

      <!-- ÁREA PRINCIPAL -->
      <div class="main-wrapper">
        <header class="topbar">
          <button class="hamburger-menu" (click)="toggleSidebar()">☰</button>
          <div class="topbar-title">
            <span>ZooVet Integral</span> / <strong class="current-section">Panel de Recepción</strong>
          </div>
          <div class="topbar-right">
            <div class="cash-indicator">
              <span>Caja de Hoy: <strong>S/ 1,480.00</strong></span>
            </div>
            <a routerLink="/" class="btn-home-link" title="Ir a Landing">
              🌐 Web Pública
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
    .recepcion-layout {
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
      margin-bottom: 1.5rem;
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

        .accent { color: #4ADE80; }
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

    .shift-badge-box {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 12px;
      padding: 0.75rem 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.65rem;
      margin-bottom: 1.5rem;

      .shift-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #4ADE80;
        box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.3);
      }

      .shift-info {
        display: flex;
        flex-direction: column;

        .shift-title {
          font-size: 0.78rem;
          color: #FFFFFF;
        }

        .shift-sub {
          font-size: 0.68rem;
          color: rgba(255, 255, 255, 0.65);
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

        .nav-icon { font-size: 1.15rem; }

        &:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
        }

        &.active {
          background: rgba(74, 222, 128, 0.16);
          color: #4ADE80;
          font-weight: 700;
          border-left: 3px solid #4ADE80;
        }
      }
    }

    .sidebar-footer {
      padding-top: 1rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      flex-direction: column;
      gap: 0.75rem;

      .user-card {
        display: flex;
        align-items: center;
        gap: 0.75rem;

        .user-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #4ADE80;
          color: #163A2C;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.9rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;

          .user-name {
            font-size: 0.88rem;
            font-weight: 700;
          }

          .user-role {
            font-size: 0.72rem;
            color: rgba(255, 255, 255, 0.6);
          }
        }
      }

      .btn-logout {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: rgba(255, 255, 255, 0.75);
        padding: 0.55rem 1rem;
        border-radius: 50px;
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;

        .logout-icon { width: 15px; height: 15px; }

        &:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: #EF4444;
          color: #FCA5A5;
        }
      }
    }

    /* MAIN */
    .main-wrapper {
      margin-left: 270px;
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .topbar {
      height: 68px;
      background: #FFFFFF;
      border-bottom: 1px solid #E2E8F0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      position: sticky;
      top: 0;
      z-index: 90;

      .hamburger-menu {
        display: none;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
      }

      .topbar-title {
        font-size: 0.95rem;
        color: #64748B;
        .current-section { color: #163A2C; font-weight: 700; }
      }

      .topbar-right {
        display: flex;
        align-items: center;
        gap: 1.25rem;

        .cash-indicator {
          font-size: 0.85rem;
          color: #14532D;
          background: #DCFCE7;
          border: 1px solid #BBF7D0;
          padding: 0.4rem 0.9rem;
          border-radius: 50px;
        }

        .btn-home-link {
          font-size: 0.85rem;
          color: #64748B;
          text-decoration: none;
          font-weight: 600;
          padding: 0.4rem 0.85rem;
          border-radius: 50px;
          border: 1px solid #E2E8F0;

          &:hover { background: #F1F5F9; color: #1E293B; }
        }
      }
    }

    .content-body {
      padding: 2rem;
      flex: 1;
    }

    @media (max-width: 900px) {
      .sidebar {
        transform: translateX(-100%);
        &.open-mobile { transform: translateX(0); }
      }
      .close-sidebar-btn { display: block; }
      .main-wrapper { margin-left: 0; }
      .topbar .hamburger-menu { display: block; }
    }
  `]
})
export class RecepcionLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  usuario: UsuarioSesion | null = null;
  sidebarMovilAbierta = false;

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
  }

  obtenerIniciales(): string {
    if (!this.usuario) return 'RC';
    return (this.usuario.nombre[0] || 'R') + (this.usuario.apellido[0] || 'C');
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

