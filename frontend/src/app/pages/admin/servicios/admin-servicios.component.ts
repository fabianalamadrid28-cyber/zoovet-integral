import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface ServicioCatalogo {
  id: number;
  nombre: string;
  categoria: 'CLINICA' | 'PREVENTIVA' | 'QUIRURGICA' | 'PECUARIA' | 'ESTETICA';
  precioSoles: number;
  duracionMin: number;
  icono: string;
  descripcion: string;
  activo: boolean;
}

@Component({
  selector: 'app-admin-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="servicios-admin-container">
      <!-- HEADER CON ACCIÓN DE CREAR -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Catálogo de Servicios & Tarifario</h1>
          <p class="page-subtitle">Configuración de cartera de servicios clínicos y zootécnicos, precios en Soles (S/) y tiempos de atención.</p>
        </div>
        <div class="header-actions">
          <button class="btn-nuevo-servicio" (click)="abrirModalServicio()">
            <span class="plus-icon">+</span>
            <span>Agregar Servicio</span>
          </button>
        </div>
      </div>

      <!-- FILTROS POR CATEGORÍA -->
      <div class="category-toolbar">
        <button class="cat-pill" [class.active]="categoriaFiltro === 'TODAS'" (click)="categoriaFiltro = 'TODAS'">Todos los Servicios</button>
        <button class="cat-pill" [class.active]="categoriaFiltro === 'CLINICA'" (click)="categoriaFiltro = 'CLINICA'">🩺 Clínica Menores</button>
        <button class="cat-pill" [class.active]="categoriaFiltro === 'PREVENTIVA'" (click)="categoriaFiltro = 'PREVENTIVA'">🛡️ Medicina Preventiva</button>
        <button class="cat-pill" [class.active]="categoriaFiltro === 'QUIRURGICA'" (click)="categoriaFiltro = 'QUIRURGICA'">🔬 Cirugía & Quirófano</button>
        <button class="cat-pill" [class.active]="categoriaFiltro === 'PECUARIA'" (click)="categoriaFiltro = 'PECUARIA'">🌾 Gestión Pecuaria</button>
        <button class="cat-pill" [class.active]="categoriaFiltro === 'ESTETICA'" (click)="categoriaFiltro = 'ESTETICA'">✂️ Spa & Estética</button>
      </div>

      <!-- CUADRÍCULA DE 3 COLUMNAS -->
      <div class="services-grid">
        @for (srv of serviciosFiltrados; track srv.id) {
          <div class="service-card" [class.disabled]="!srv.activo">
            <div class="card-head">
              <div class="service-icon-box">{{ srv.icono }}</div>
              <span class="category-badge" [ngClass]="getCategoryBadgeClass(srv.categoria)">
                {{ getCategoryLabel(srv.categoria) }}
              </span>
            </div>

            <div class="service-content">
              <h3 class="service-title">{{ srv.nombre }}</h3>
              <p class="service-desc">{{ srv.descripcion }}</p>
            </div>

            <div class="service-pricing-row">
              <div class="price-block">
                <span class="currency">S/</span>
                <span class="price-value">{{ srv.precioSoles.toFixed(2) }}</span>
              </div>
              <div class="duration-block">
                <span class="duration-icon">⏱️</span>
                <span class="duration-text">{{ srv.duracionMin }} min aprox.</span>
              </div>
            </div>

            <div class="service-footer-actions">
              <button class="btn-edit" (click)="editarServicio(srv)">
                ✏️ Editar
              </button>
              <button
                class="btn-toggle"
                [class.active-toggle]="srv.activo"
                (click)="toggleEstado(srv)"
              >
                {{ srv.activo ? 'Desactivar' : 'Activar' }}
              </button>
            </div>
          </div>
        }
      </div>

      <!-- MODAL PARA AGREGAR / EDITAR SERVICIO -->
      @if (modalAbierto) {
        <div class="modal-overlay" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>{{ editando ? '✏️ Editar Servicio' : '🩺 Nuevo Servicio Clínico / Pecuario' }}</h3>
              <button class="btn-close" (click)="cerrarModal()">✕</button>
            </div>

            <form (ngSubmit)="guardarServicio()" class="modal-form">
              <div class="form-row-2">
                <div class="form-group">
                  <label>Nombre del Servicio:</label>
                  <input type="text" [(ngModel)]="servicioForm.nombre" name="nombre" required placeholder="Ej. Ecografía Abdominal" />
                </div>
                <div class="form-group">
                  <label>Categoría:</label>
                  <select [(ngModel)]="servicioForm.categoria" name="categoria">
                    <option value="CLINICA">Clínica Menores</option>
                    <option value="PREVENTIVA">Medicina Preventiva</option>
                    <option value="QUIRURGICA">Cirugía & Quirófano</option>
                    <option value="PECUARIA">Gestión Pecuaria</option>
                    <option value="ESTETICA">Spa & Estética</option>
                  </select>
                </div>
              </div>

              <div class="form-row-3">
                <div class="form-group">
                  <label>Precio en Soles (S/):</label>
                  <input type="number" step="0.5" [(ngModel)]="servicioForm.precioSoles" name="precio" required />
                </div>
                <div class="form-group">
                  <label>Duración (minutos):</label>
                  <input type="number" [(ngModel)]="servicioForm.duracionMin" name="duracion" required />
                </div>
                <div class="form-group">
                  <label>Ícono (Emoji):</label>
                  <input type="text" [(ngModel)]="servicioForm.icono" name="icono" required />
                </div>
              </div>

              <div class="form-group">
                <label>Descripción del Servicio:</label>
                <textarea rows="3" [(ngModel)]="servicioForm.descripcion" name="descripcion" required></textarea>
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save">Guardar Servicio</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .servicios-admin-container {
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

      .btn-nuevo-servicio {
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

    .category-toolbar {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;

      .cat-pill {
        border: 1px solid #E2E8F0;
        background: #FFFFFF;
        color: #64748B;
        padding: 0.5rem 1rem;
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

    /* GRID DE 3 COLUMNAS */
    .services-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .service-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
      display: flex;
      flex-direction: column;
      gap: 1rem;
      transition: all 0.2s;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.06);
      }

      &.disabled {
        opacity: 0.6;
        background: #F8FAFC;
      }
    }

    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .service-icon-box {
        font-size: 1.8rem;
        background: #E8F5E9;
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
      }

      .category-badge {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;

        &.cat-clinica { background: #E0F2FE; color: #0284C7; }
        &.cat-preventiva { background: #DCFCE7; color: #15803D; }
        &.cat-quirurgica { background: #FEE2E2; color: #DC2626; }
        &.cat-pecuaria { background: #FEF3C7; color: #B45309; }
        &.cat-estetica { background: #F3E8FF; color: #7E22CE; }
      }
    }

    .service-content {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      .service-title {
        margin: 0;
        font-size: 1.15rem;
        font-weight: 800;
        color: #163A2C;
      }

      .service-desc {
        margin: 0;
        font-size: 0.82rem;
        color: #64748B;
        line-height: 1.4;
      }
    }

    .service-pricing-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 0.85rem;
      background: #F8FAFC;
      border-radius: 10px;

      .price-block {
        display: flex;
        align-items: baseline;
        gap: 0.2rem;

        .currency {
          font-size: 0.85rem;
          color: #00875A;
          font-weight: 800;
        }

        .price-value {
          font-size: 1.35rem;
          font-weight: 800;
          color: #163A2C;
        }
      }

      .duration-block {
        display: flex;
        align-items: center;
        gap: 0.3rem;
        font-size: 0.78rem;
        color: #64748B;
      }
    }

    .service-footer-actions {
      display: flex;
      gap: 0.5rem;
      margin-top: auto;

      .btn-edit {
        flex: 1;
        background: #F1F5F9;
        border: 1px solid #CBD5E1;
        padding: 0.55rem;
        border-radius: 50px;
        font-size: 0.8rem;
        font-weight: 700;
        color: #163A2C;
        cursor: pointer;
        transition: all 0.2s;

        &:hover { background: #E2E8F0; }
      }

      .btn-toggle {
        padding: 0.55rem 0.9rem;
        border-radius: 50px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        color: #64748B;
        transition: all 0.2s;

        &.active-toggle {
          border-color: #FCA5A5;
          color: #DC2626;

          &:hover {
            background: #FEE2E2;
          }
        }

        &:not(.active-toggle) {
          background: #E8F5E9;
          color: #00875A;
          border-color: #86EFAC;
        }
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
      max-width: 600px;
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
      grid-template-columns: 1.2fr 1fr;
      gap: 1rem;
    }

    .form-row-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 0.6fr;
      gap: 0.75rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;

      label { font-size: 0.82rem; font-weight: 600; color: #475569; }

      input, select, textarea {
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

    @media (max-width: 1024px) {
      .services-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .services-grid {
        grid-template-columns: 1fr;
      }
      .form-row-2, .form-row-3 {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminServiciosComponent implements OnInit {
  categoriaFiltro: 'TODAS' | 'CLINICA' | 'PREVENTIVA' | 'QUIRURGICA' | 'PECUARIA' | 'ESTETICA' = 'TODAS';
  modalAbierto = false;
  editando = false;

  servicioForm: ServicioCatalogo = {
    id: 0,
    nombre: '',
    categoria: 'CLINICA',
    precioSoles: 60.00,
    duracionMin: 30,
    icono: '🩺',
    descripcion: '',
    activo: true
  };

  servicios: ServicioCatalogo[] = [
    {
      id: 1,
      nombre: 'Consulta Médica General',
      categoria: 'CLINICA',
      precioSoles: 60.00,
      duracionMin: 30,
      icono: '🩺',
      descripcion: 'Evaluación física completa, control de constantes vitales y diagnóstico clínico ambulatorio.',
      activo: true
    },
    {
      id: 2,
      nombre: 'Vacunación Séxtuple Canina',
      categoria: 'PREVENTIVA',
      precioSoles: 75.00,
      duracionMin: 20,
      icono: '💉',
      descripcion: 'Inmunización contra parvovirus, moquillo, hepatitis, leptospira y parainfluenza.',
      activo: true
    },
    {
      id: 3,
      nombre: 'Vacuna Triple Felina',
      categoria: 'PREVENTIVA',
      precioSoles: 85.00,
      duracionMin: 20,
      icono: '🐱',
      descripcion: 'Protección integral felina frente a rinotraqueítis, calicivirus y panleucopenia.',
      activo: true
    },
    {
      id: 4,
      nombre: 'Cirugía de Esterilización (OVH)',
      categoria: 'QUIRURGICA',
      precioSoles: 250.00,
      duracionMin: 60,
      icono: '🔬',
      descripcion: 'Ovariohisterectomía canina o felina con monitoreo anestésico multiparamétrico.',
      activo: true
    },
    {
      id: 5,
      nombre: 'Asesoría Zootécnica & Nutrición TMR',
      categoria: 'PECUARIA',
      precioSoles: 450.00,
      duracionMin: 120,
      icono: '🌾',
      descripcion: 'Visita técnica a campo, balance de raciones forrajeras, formulación y análisis de costos.',
      activo: true
    },
    {
      id: 6,
      nombre: 'Baño Médico y Spa Dermatológico',
      categoria: 'ESTETICA',
      precioSoles: 55.00,
      duracionMin: 45,
      icono: '🛁',
      descripcion: 'Baño terapéutico antiséptico con ozonoterapia, corte higiénico y limpieza de oídos.',
      activo: true
    }
  ];

  ngOnInit(): void {}

  get serviciosFiltrados(): ServicioCatalogo[] {
    if (this.categoriaFiltro === 'TODAS') return this.servicios;
    return this.servicios.filter(s => s.categoria === this.categoriaFiltro);
  }

  getCategoryBadgeClass(cat: string): string {
    switch (cat) {
      case 'CLINICA': return 'cat-clinica';
      case 'PREVENTIVA': return 'cat-preventiva';
      case 'QUIRURGICA': return 'cat-quirurgica';
      case 'PECUARIA': return 'cat-pecuaria';
      case 'ESTETICA': return 'cat-estetica';
      default: return '';
    }
  }

  getCategoryLabel(cat: string): string {
    switch (cat) {
      case 'CLINICA': return 'Clínica';
      case 'PREVENTIVA': return 'Preventiva';
      case 'QUIRURGICA': return 'Quirúrgica';
      case 'PECUARIA': return 'Pecuaria';
      case 'ESTETICA': return 'Estética';
      default: return cat;
    }
  }

  abrirModalServicio(): void {
    this.editando = false;
    this.servicioForm = {
      id: Date.now(),
      nombre: '',
      categoria: 'CLINICA',
      precioSoles: 60.00,
      duracionMin: 30,
      icono: '🩺',
      descripcion: '',
      activo: true
    };
    this.modalAbierto = true;
  }

  editarServicio(srv: ServicioCatalogo): void {
    this.editando = true;
    this.servicioForm = { ...srv };
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarServicio(): void {
    if (this.editando) {
      const idx = this.servicios.findIndex(s => s.id === this.servicioForm.id);
      if (idx !== -1) {
        this.servicios[idx] = { ...this.servicioForm };
      }
    } else {
      this.servicios.unshift({ ...this.servicioForm, id: Date.now() });
    }
    this.modalAbierto = false;
  }

  toggleEstado(srv: ServicioCatalogo): void {
    srv.activo = !srv.activo;
  }
}
