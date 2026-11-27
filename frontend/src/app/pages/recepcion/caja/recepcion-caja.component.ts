import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-recepcion-caja',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="caja-view">
      <!-- CABECERA -->
      <div class="view-header">
        <div>
          <span class="header-tag">Control Financiero & Facturación</span>
          <h1 class="header-title">Caja del Día y Cobranzas</h1>
          <p class="header-desc">Registro de pagos en efectivo, billeteras digitales (Yape/Plin) y tarjetas en soles (S/).</p>
        </div>
        <button type="button" class="btn-new-payment" (click)="abrirModalCobro()">
          <span class="plus-icon">+</span>
          <span>Registrar Cobro</span>
        </button>
      </div>

      <!-- 4 TARJETAS SUPERIORES DE RESUMEN FINANCIERO -->
      <section class="financial-summary-grid">
        <div class="fin-card total">
          <div class="fin-head">
            <span class="fin-lbl">Ingresos Totales del Día</span>
            <span class="fin-icon">💰</span>
          </div>
          <strong class="fin-val">S/ {{ calcularTotal().toFixed(2) }}</strong>
          <span class="fin-sub">Arqueo en curso</span>
        </div>

        <div class="fin-card">
          <div class="fin-head">
            <span class="fin-lbl">Efectivo en Caja</span>
            <span class="fin-icon">💵</span>
          </div>
          <strong class="fin-val">S/ {{ totalEfectivo.toFixed(2) }}</strong>
          <span class="fin-sub">{{ contarPorMetodo('EFECTIVO') }} operaciones</span>
        </div>

        <div class="fin-card">
          <div class="fin-head">
            <span class="fin-lbl">Digital (Yape / Plin)</span>
            <span class="fin-icon">📱</span>
          </div>
          <strong class="fin-val digital">S/ {{ totalDigital.toFixed(2) }}</strong>
          <span class="fin-sub">{{ contarPorMetodo('YAPE') + contarPorMetodo('PLIN') }} transferencias</span>
        </div>

        <div class="fin-card">
          <div class="fin-head">
            <span class="fin-lbl">Tarjeta Débito / Crédito</span>
            <span class="fin-icon">💳</span>
          </div>
          <strong class="fin-val">S/ {{ totalTarjeta.toFixed(2) }}</strong>
          <span class="fin-sub">{{ contarPorMetodo('TARJETA') }} vouchers</span>
        </div>
      </section>

      <!-- LISTA DE MOVIMIENTOS RECIENTES -->
      <section class="movements-card">
        <div class="movements-header">
          <div>
            <h2 class="section-title">Movimientos Recientes</h2>
            <p class="section-desc">Transacciones registradas durante la jornada de hoy.</p>
          </div>
          <span class="badge-operations">{{ movimientos.length }} transacciones</span>
        </div>

        <div class="table-responsive">
          <table class="movements-table">
            <thead>
              <tr>
                <th>Hora</th>
                <th>Concepto / Atención</th>
                <th>Cliente</th>
                <th>Método de Pago</th>
                <th>Comprobante</th>
                <th>Monto</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              @for (m of movimientos; track m.id) {
                <tr>
                  <td><span class="time-tag">{{ m.hora }}</span></td>
                  <td>
                    <strong>{{ m.concepto }}</strong>
                  </td>
                  <td>{{ m.cliente }}</td>
                  <td>
                    <span class="payment-method-badge" [ngClass]="m.metodo.toLowerCase()">
                      {{ m.metodo }}
                    </span>
                  </td>
                  <td><small class="code-op">{{ m.operacion }}</small></td>
                  <td>
                    <strong class="amount-soles">S/ {{ m.monto.toFixed(2) }}</strong>
                  </td>
                  <td>
                    <span class="badge-status-paid">Pagado</span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <!-- MODAL REGISTRAR COBRO -->
      @if (modalCobroAbierto) {
        <div class="modal-backdrop" (click)="cerrarModalCobro()">
          <div class="modal-card" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3 class="modal-title">Registrar Cobro en Caja</h3>
              <button type="button" class="modal-close-btn" (click)="cerrarModalCobro()">✕</button>
            </div>

            <form [formGroup]="cobroForm" (ngSubmit)="guardarCobro()" class="cobro-form">
              <div class="form-row">
                <div class="form-group">
                  <label>Cliente / Pagador *</label>
                  <input type="text" formControlName="cliente" placeholder="Ej. María Fernández" />
                </div>
                <div class="form-group">
                  <label>Monto a Cobrar (S/) *</label>
                  <input type="number" step="0.5" formControlName="monto" placeholder="Ej. 65.00" />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Concepto de Cobro *</label>
                  <select formControlName="concepto">
                    <option value="Consulta Veterinaria General">Consulta Veterinaria General</option>
                    <option value="Vacunación Integral">Vacunación Integral</option>
                    <option value="Baño Dermatológico">Baño Dermatológico</option>
                    <option value="Fármacos y Farmacia Veterinaria">Fármacos y Farmacia Veterinaria</option>
                    <option value="Cirugía y Quirófano">Cirugía y Quirófano</option>
                    <option value="Visita Técnica Zootécnica">Visita Técnica Zootécnica</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Método de Pago *</label>
                  <select formControlName="metodo">
                    <option value="EFECTIVO">Efectivo</option>
                    <option value="YAPE">Yape (QR / Teléfono)</option>
                    <option value="PLIN">Plin</option>
                    <option value="TARJETA">Tarjeta (POS Visa/MC)</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label>N° Operación / Voucher (Opcional)</label>
                <input type="text" formControlName="operacion" placeholder="Ej. OP-449182" />
              </div>

              <div class="modal-actions">
                <button type="button" class="btn-cancel" (click)="cerrarModalCobro()">Cancelar</button>
                <button type="submit" class="btn-confirm-pay" [disabled]="cobroForm.invalid">
                  Confirmar Cobro e Imprimir Recibo
                </button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .caja-view {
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

      .btn-new-payment {
        background: #00875A;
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
        box-shadow: 0 4px 14px rgba(0, 135, 90, 0.35);
        &:hover { background: #006644; }
      }
    }

    /* 4 TARJETAS */
    .financial-summary-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }

    .fin-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
      display: flex;
      flex-direction: column;

      &.total {
        background: #163A2C;
        color: #FFFFFF;
        border-color: #163A2C;

        .fin-lbl { color: rgba(255, 255, 255, 0.75); }
        .fin-val { color: #4ADE80; }
        .fin-sub { color: rgba(255, 255, 255, 0.65); }
      }

      .fin-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.75rem;

        .fin-lbl {
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #64748B;
        }

        .fin-icon { font-size: 1.3rem; }
      }

      .fin-val {
        font-size: 1.65rem;
        font-weight: 800;
        color: #163A2C;
        line-height: 1.1;
        margin-bottom: 0.35rem;

        &.digital { color: #0284C7; }
      }

      .fin-sub {
        font-size: 0.75rem;
        color: #64748B;
      }
    }

    /* MOVIMIENTOS RECIENTES */
    .movements-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);

      .movements-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid #E2E8F0;

        .section-title { font-size: 1.25rem; font-weight: 800; color: #163A2C; margin: 0 0 0.2rem; }
        .section-desc { font-size: 0.82rem; color: #64748B; margin: 0; }
        .badge-operations { font-size: 0.82rem; font-weight: 700; color: #00875A; background: #DCFCE7; padding: 0.25rem 0.65rem; border-radius: 50px; }
      }
    }

    .table-responsive { overflow-x: auto; }

    .movements-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.88rem;

      th {
        padding: 0.85rem 1rem;
        background: #F9F8F6;
        color: #475569;
        font-weight: 700;
        font-size: 0.75rem;
        text-transform: uppercase;
        border-bottom: 1.5px solid #E2E8F0;
      }

      td {
        padding: 1rem;
        border-bottom: 1px solid #F1F5F9;
        color: #1E293B;
      }

      tr:hover td { background: #F8FAFC; }

      .time-tag { font-family: monospace; font-size: 0.85rem; font-weight: 700; color: #64748B; }

      .payment-method-badge {
        display: inline-block;
        padding: 0.2rem 0.6rem;
        border-radius: 6px;
        font-size: 0.72rem;
        font-weight: 700;

        &.efectivo { background: #DCFCE7; color: #14532D; }
        &.yape { background: #F3E8FF; color: #6B21A8; }
        &.plin { background: #E0F2FE; color: #0369A1; }
        &.tarjeta { background: #FEF3C7; color: #92400E; }
      }

      .code-op { color: #64748B; font-family: monospace; }
      .amount-soles { font-size: 1rem; color: #163A2C; }
      .badge-status-paid { font-size: 0.72rem; font-weight: 700; background: #DCFCE7; color: #14532D; padding: 0.2rem 0.5rem; border-radius: 50px; }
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
      .cobro-form {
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
          .btn-confirm-pay { background: #00875A; color: #FFFFFF; padding: 0.75rem 1.6rem; border-radius: 50px; font-weight: 700; border: none; cursor: pointer; }
        }
      }
    }

    @media (max-width: 1100px) { .financial-summary-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .financial-summary-grid { grid-template-columns: 1fr; } }
  `]
})
export class RecepcionCajaComponent implements OnInit {
  modalCobroAbierto = false;
  cobroForm!: FormGroup;

  totalEfectivo = 450.00;
  totalDigital = 680.00;
  totalTarjeta = 350.00;

  movimientos = [
    { id: 1, hora: '12:45 PM', concepto: 'Baño Dermatológico - Michi', cliente: 'Lucía Gómez Alva', metodo: 'YAPE', operacion: 'OP-981241', monto: 55.00 },
    { id: 2, hora: '11:30 AM', concepto: 'Compra Farmacia / Bravecto 20-40kg', cliente: 'Juan Pérez Morales', metodo: 'TARJETA', operacion: 'VISA-4421', monto: 135.00 },
    { id: 3, hora: '10:15 AM', concepto: 'Alimento Royal Canin Renal 3kg', cliente: 'María Fernández', metodo: 'PLIN', operacion: 'PLIN-7762', monto: 165.00 },
    { id: 4, hora: '09:40 AM', concepto: 'Consulta Médica General - Max', cliente: 'María Fernández', metodo: 'EFECTIVO', operacion: 'EFE-001', monto: 65.00 },
    { id: 5, hora: '08:50 AM', concepto: 'Vacunación Séxtuple - Thor', cliente: 'Juan Pérez Morales', metodo: 'YAPE', operacion: 'OP-981120', monto: 75.00 }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cobroForm = this.fb.group({
      cliente: ['', Validators.required],
      concepto: ['Consulta Veterinaria General', Validators.required],
      monto: [65.00, [Validators.required, Validators.min(1)]],
      metodo: ['EFECTIVO', Validators.required],
      operacion: ['']
    });
  }

  calcularTotal(): number {
    return this.totalEfectivo + this.totalDigital + this.totalTarjeta;
  }

  contarPorMetodo(m: string): number {
    return this.movimientos.filter(item => item.metodo === m).length;
  }

  abrirModalCobro(): void {
    this.modalCobroAbierto = true;
  }

  cerrarModalCobro(): void {
    this.modalCobroAbierto = false;
  }

  guardarCobro(): void {
    if (this.cobroForm.invalid) return;
    const v = this.cobroForm.value;
    const nuevo = {
      id: this.movimientos.length + 1,
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      concepto: v.concepto,
      cliente: v.cliente,
      metodo: v.metodo,
      operacion: v.operacion || ('OP-' + Math.floor(100000 + Math.random() * 900000)),
      monto: Number(v.monto)
    };

    if (v.metodo === 'EFECTIVO') this.totalEfectivo += nuevo.monto;
    else if (v.metodo === 'YAPE' || v.metodo === 'PLIN') this.totalDigital += nuevo.monto;
    else if (v.metodo === 'TARJETA') this.totalTarjeta += nuevo.monto;

    this.movimientos.unshift(nuevo);
    this.cerrarModalCobro();
    alert(`Cobro registrado con éxito: S/ ${nuevo.monto.toFixed(2)} por ${nuevo.metodo}.`);
  }
}

