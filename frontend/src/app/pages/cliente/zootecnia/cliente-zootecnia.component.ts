import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cliente-zootecnia',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="zootecnia-view">
      <div class="view-header">
        <div>
          <span class="view-tag">Ingeniería Zootécnica en Campo</span>
          <h1 class="view-title">Gestión Zootécnica y Hatos</h1>
          <p class="view-desc">Planes de producción pecuaria, formulación nutricional, bioseguridad y visitas técnicas.</p>
        </div>
        <button type="button" class="btn-solicitar-visita" (click)="solicitarVisita()">
          🌾 Solicitar Visita Técnica a Fundo
        </button>
      </div>

      <div class="cards-grid">
        <div class="zoo-card">
          <div class="zoo-badge">Plan Activo</div>
          <h3>Plan Nutricional Hato Bovino Lechero</h3>
          <p>Balance de raciones TMR con forrajes locales y concentrado al 18% de proteína cruda.</p>
          <div class="zoo-metrics">
            <div>
              <span>Animales en Seguimiento</span>
              <strong>45 Cabezas</strong>
            </div>
            <div>
              <span>Última Visita</span>
              <strong>10 Nov 2026</strong>
            </div>
          </div>
          <div class="zoo-status">
            <span>Especialista asignado: <strong>Ing. Roberto Salcedo</strong></span>
          </div>
        </div>

        <div class="zoo-card">
          <div class="zoo-badge blue">En Progreso</div>
          <h3>Protocolo de Inseminación Artificial (IATF)</h3>
          <p>Sincronización de celo y genética de alta producción para ganado vacuno Holstein.</p>
          <div class="zoo-metrics">
            <div>
              <span>Tasa Preñez Objetivo</span>
              <strong>68%</strong>
            </div>
            <div>
              <span>Próxima Evaluación</span>
              <strong>28 Nov 2026</strong>
            </div>
          </div>
          <div class="zoo-status">
            <span>Diagnóstico ecográfico reproductivo confirmado</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .zootecnia-view {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .view-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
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
      .view-title { font-size: 1.85rem; font-weight: 800; color: #163A2C; margin: 0 0 0.3rem; }
      .view-desc { font-size: 0.95rem; color: #64748B; margin: 0; }
      .btn-solicitar-visita {
        background: #163A2C;
        color: #FFFFFF;
        padding: 0.8rem 1.6rem;
        border-radius: 50px;
        font-weight: 700;
        font-size: 0.92rem;
        border: none;
        cursor: pointer;
        &:hover { background: #00875A; }
      }
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }
    .zoo-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 1.75rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
      .zoo-badge {
        font-size: 0.72rem;
        font-weight: 700;
        background: #DCFCE7;
        color: #14532D;
        padding: 0.25rem 0.65rem;
        border-radius: 50px;
        display: inline-block;
        margin-bottom: 0.75rem;
        &.blue { background: #E0F2FE; color: #0369A1; }
      }
      h3 { font-size: 1.25rem; font-weight: 800; color: #163A2C; margin: 0 0 0.5rem; }
      p { font-size: 0.88rem; color: #64748B; line-height: 1.5; margin-bottom: 1.25rem; }
      .zoo-metrics {
        display: grid;
        grid-template-columns: 1fr 1fr;
        background: #F9F8F6;
        padding: 0.85rem 1rem;
        border-radius: 10px;
        margin-bottom: 1rem;
        div {
          display: flex;
          flex-direction: column;
          span { font-size: 0.7rem; color: #64748B; text-transform: uppercase; font-weight: 700; }
          strong { font-size: 0.95rem; color: #163A2C; }
        }
      }
      .zoo-status {
        font-size: 0.82rem;
        color: #475569;
        border-top: 1px solid #F1F5F9;
        padding-top: 0.75rem;
      }
    }
    @media (max-width: 900px) {
      .cards-grid { grid-template-columns: 1fr; }
      .view-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
    }
  `]
})
export class ClienteZootecniaComponent {
  solicitarVisita(): void {
    alert('Solicitud enviada a la coordinación de Zootecnia. Nuestro especialista se comunicará para confirmar la ruta a campo.');
  }
}

