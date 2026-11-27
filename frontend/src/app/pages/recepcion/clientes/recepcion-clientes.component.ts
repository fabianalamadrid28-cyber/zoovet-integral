import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-recepcion-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="clientes-view">
      <!-- CABECERA -->
      <div class="view-header">
        <div>
          <span class="header-tag">Padrón de Propietarios y Productores</span>
          <h1 class="header-title">Directorio de Clientes</h1>
          <p class="header-desc">Búsqueda rápida de expedientes, contacto y pacientes asociados en clínica.</p>
        </div>
        <button type="button" class="btn-new-client" (click)="abrirModal()">
          <span class="plus-icon">+</span>
          <span>Nuevo Cliente</span>
        </button>
      </div>

      <!-- BUSCADOR EN TIEMPO REAL -->
      <div class="search-bar-wrap">
        <div class="search-input-box">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            [(ngModel)]="terminoBusqueda"
            (input)="filtrarClientes()"
            placeholder="Buscar por nombre de cliente, mascota o teléfono..."
          />
          @if (terminoBusqueda) {
            <button type="button" class="clear-search" (click)="limpiarBusqueda()">✕</button>
          }
        </div>
        <span class="results-badge">{{ clientesFiltrados.length }} clientes encontrados</span>
      </div>

      <!-- CUADRÍCULA DE TARJETAS DE CLIENTES -->
      <div class="clients-grid">
        @for (c of clientesFiltrados; track c.id) {
          <div class="client-card">
            <div class="card-head">
              <div class="avatar-badge">{{ c.iniciales }}</div>
              <div class="client-name-box">
                <h3 class="client-name">{{ c.nombre }}</h3>
                <span class="client-phone">📞 {{ c.telefono }}</span>
              </div>
            </div>

            <div class="client-info-body">
              <span class="info-label">Mascota(s) Asociada(s):</span>
              <div class="pets-pills-row">
                @for (pet of c.mascotas; track pet.nombre) {
                  <span class="pet-pill">
                    🐾 <strong>{{ pet.nombre }}</strong> ({{ pet.especie }})
                  </span>
                }
              </div>
              <p class="client-address">📍 {{ c.direccion }}</p>
            </div>

            <div class="card-foot">
              <span class="client-since">Afiliado: {{ c.fechaRegistro }}</span>
              <button type="button" class="btn-view-profile" (click)="verFicha(c)">
                Ver ficha →
              </button>
            </div>
          </div>
        }
      </div>

      <!-- MODAL NUEVO CLIENTE -->
      @if (modalAbierto) {
        <div class="modal-backdrop" (click)="cerrarModal()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3 class="modal-title">Registrar Nuevo Cliente</h3>
              <button type="button" class="modal-close-btn" (click)="cerrarModal()">✕</button>
            </div>

            <form [formGroup]="clienteForm" (ngSubmit)="guardarCliente()" class="modal-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Nombres y Apellidos *</label>
                  <input type="text" formControlName="nombre" placeholder="Ej. Carlos Mendoza" />
                </div>
                <div class="form-group">
                  <label>Teléfono Celular *</label>
                  <input type="tel" formControlName="telefono" placeholder="987654321" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Nombre de Mascota Principal *</label>
                  <input type="text" formControlName="mascotaNombre" placeholder="Ej. Max" />
                </div>
                <div class="form-group">
                  <label>Especie *</label>
                  <select formControlName="mascotaEspecie">
                    <option value="Canino">Canino</option>
                    <option value="Felino">Felino</option>
                    <option value="Bovino">Bovino (Zootecnia)</option>
                    <option value="Ovino">Ovino</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label>Dirección / Fundo</label>
                <input type="text" formControlName="direccion" placeholder="Ej. Av. Primavera 1050, Surco" />
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-save" [disabled]="clienteForm.invalid">Guardar en Base de Datos</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .clientes-view {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .view-header {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .header-tag {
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

      .header-title { font-size: 1.85rem; font-weight: 800; color: #163A2C; margin: 0 0 0.25rem; }
      .header-desc { font-size: 0.95rem; color: #64748B; margin: 0; }

      .btn-new-client {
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
        &:hover { background: #00875A; }
      }
    }

    /* BUSCADOR */
    .search-bar-wrap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;

      .search-input-box {
        position: relative;
        flex: 1;
        max-width: 580px;
        display: flex;
        align-items: center;

        .search-icon {
          position: absolute;
          left: 1.15rem;
          font-size: 1.1rem;
          color: #94A3B8;
        }

        input {
          width: 100%;
          padding: 0.85rem 2.5rem 0.85rem 3rem;
          border-radius: 50px;
          border: 1.5px solid #E2E8F0;
          font-size: 0.95rem;
          background: #FFFFFF;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);

          &:focus {
            outline: none;
            border-color: #00875A;
            box-shadow: 0 0 0 3px rgba(0, 135, 90, 0.15);
          }
        }

        .clear-search {
          position: absolute;
          right: 1.15rem;
          background: none;
          border: none;
          color: #94A3B8;
          cursor: pointer;
        }
      }

      .results-badge {
        font-size: 0.85rem;
        color: #64748B;
        font-weight: 600;
      }
    }

    /* GRID DE TARJETAS */
    .clients-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .client-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0,0,0,0.03);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.25s ease;

      &:hover {
        transform: translateY(-4px);
        border-color: #86EFAC;
        box-shadow: 0 10px 25px rgba(0, 135, 90, 0.1);
      }

      .card-head {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.25rem;

        .avatar-badge {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #163A2C;
          color: #4ADE80;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.1rem;
        }

        .client-name-box {
          .client-name { font-size: 1.15rem; font-weight: 800; color: #1E293B; margin: 0 0 0.15rem; }
          .client-phone { font-size: 0.8rem; color: #00875A; font-weight: 600; }
        }
      }

      .client-info-body {
        margin-bottom: 1.25rem;

        .info-label {
          font-size: 0.72rem;
          text-transform: uppercase;
          color: #64748B;
          font-weight: 700;
          display: block;
          margin-bottom: 0.4rem;
        }

        .pets-pills-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 0.75rem;

          .pet-pill {
            background: #F0FDF4;
            color: #163A2C;
            border: 1px solid #BBF7D0;
            padding: 0.25rem 0.65rem;
            border-radius: 50px;
            font-size: 0.78rem;
          }
        }

        .client-address {
          font-size: 0.8rem;
          color: #64748B;
          margin: 0;
        }
      }

      .card-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 1rem;
        border-top: 1px solid #F1F5F9;

        .client-since { font-size: 0.72rem; color: #94A3B8; }

        .btn-view-profile {
          background: none;
          border: none;
          color: #00875A;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;

          &:hover { text-decoration: underline; }
        }
      }
    }

    /* MODAL */
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 2000;
      background: rgba(15, 23, 42, 0.6);
      display: flex; align-items: center; justify-content: center; padding: 1.5rem;
    }
    .modal-card {
      background: #FFFFFF; border-radius: 16px; width: 100%; max-width: 540px; padding: 2rem;
      .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;
        .modal-title { font-size: 1.35rem; font-weight: 800; color: #163A2C; margin: 0; }
        .modal-close-btn { background: none; border: none; font-size: 1.25rem; cursor: pointer; }
      }
      .modal-form {
        display: flex; flex-direction: column; gap: 1rem;
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group {
          display: flex; flex-direction: column; gap: 0.35rem;
          label { font-size: 0.82rem; font-weight: 600; color: #1E293B; }
          input, select { padding: 0.75rem 0.9rem; border: 1.5px solid #E2E8F0; border-radius: 10px; font-size: 0.9rem;
            &:focus { outline: none; border-color: #00875A; }
          }
        }
        .modal-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1rem;
          .btn-cancel { background: none; border: none; color: #64748B; font-weight: 600; cursor: pointer; }
          .btn-save { background: #00875A; color: #FFFFFF; padding: 0.75rem 1.6rem; border-radius: 50px; font-weight: 700; border: none; cursor: pointer; }
        }
      }
    }

    @media (max-width: 1024px) { .clients-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .clients-grid { grid-template-columns: 1fr; } }
  `]
})
export class RecepcionClientesComponent implements OnInit {
  terminoBusqueda = '';
  modalAbierto = false;
  clienteForm!: FormGroup;

  clientes = [
    {
      id: 1,
      nombre: 'María Fernández Quispe',
      iniciales: 'MF',
      telefono: '987 654 321',
      direccion: 'Av. Primavera 1050, Surco, Lima',
      fechaRegistro: '15/01/2026',
      mascotas: [
        { nombre: 'Max', especie: 'Golden Retriever' },
        { nombre: 'Luna', especie: 'Siamés' },
        { nombre: 'Rocky', especie: 'Bulldog Francés' }
      ]
    },
    {
      id: 2,
      nombre: 'Juan Pérez Morales',
      iniciales: 'JP',
      telefono: '981 122 334',
      direccion: 'Jr. Las Gaviotas 302, Chorrillos',
      fechaRegistro: '22/03/2026',
      mascotas: [
        { nombre: 'Thor', especie: 'Pastor Alemán' }
      ]
    },
    {
      id: 3,
      nombre: 'Lucía Gómez Alva',
      iniciales: 'LG',
      telefono: '972 233 445',
      direccion: 'Av. Benavides 1840, Miraflores',
      fechaRegistro: '10/05/2026',
      mascotas: [
        { nombre: 'Michi', especie: 'Persa' }
      ]
    },
    {
      id: 4,
      nombre: 'Roberto Salcedo (Fundo El Roble)',
      iniciales: 'RS',
      telefono: '965 412 879',
      direccion: 'Fundo El Roble km 42, Cañete',
      fechaRegistro: '05/02/2026',
      mascotas: [
        { nombre: 'Hato Bovino Holstein (45 cabezas)', especie: 'Bovino' }
      ]
    }
  ];

  clientesFiltrados = [...this.clientes];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
      mascotaNombre: ['', Validators.required],
      mascotaEspecie: ['Canino', Validators.required],
      direccion: ['']
    });
  }

  filtrarClientes(): void {
    const term = this.terminoBusqueda.toLowerCase().trim();
    if (!term) {
      this.clientesFiltrados = [...this.clientes];
      return;
    }
    this.clientesFiltrados = this.clientes.filter(c =>
      c.nombre.toLowerCase().includes(term) ||
      c.telefono.includes(term) ||
      c.mascotas.some(m => m.nombre.toLowerCase().includes(term))
    );
  }

  limpiarBusqueda(): void {
    this.terminoBusqueda = '';
    this.filtrarClientes();
  }

  abrirModal(): void {
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarCliente(): void {
    if (this.clienteForm.invalid) return;
    const v = this.clienteForm.value;
    const nuevo = {
      id: this.clientes.length + 1,
      nombre: v.nombre,
      iniciales: v.nombre.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase(),
      telefono: v.telefono,
      direccion: v.direccion || 'Lima, Perú',
      fechaRegistro: 'Hoy',
      mascotas: [
        { nombre: v.mascotaNombre, especie: v.mascotaEspecie }
      ]
    };
    this.clientes.unshift(nuevo);
    this.filtrarClientes();
    this.cerrarModal();
  }

  verFicha(c: any): void {
    alert(`Expediente médico de ${c.nombre}: Registra ${c.mascotas.length} animales y 6 atenciones.`);
  }
}

