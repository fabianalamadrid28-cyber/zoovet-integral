import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Componente reutilizable de Tarjeta de Métrica (KPI Card).
 * Usado transversalmente en los paneles de Cliente, Recepción, Veterinario, Zootecnista y Admin.
 */
@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="metric-card" [class.highlight]="highlight">
      <div class="metric-icon" [ngClass]="iconBgClass">{{ icon }}</div>
      <div class="metric-content">
        <span class="metric-label">{{ label }}</span>
        <span class="metric-value">{{ value }}</span>
        @if (subtext) {
          <span class="metric-subtext" [ngClass]="subtextClass">{{ subtext }}</span>
        }
      </div>
    </div>
  `,
  styles: [`
    .metric-card {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      border: 1px solid #E2E8F0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
      transition: transform 0.2s ease, box-shadow 0.2s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
      }

      &.highlight {
        background: #F0FDF4;
        border-color: #86EFAC;
      }

      .metric-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.4rem;
        background: #E8F5E9;
        color: #00875A;
      }

      .metric-content {
        display: flex;
        flex-direction: column;

        .metric-label {
          font-size: 0.8rem;
          color: #64748B;
          font-weight: 600;
        }

        .metric-value {
          font-size: 1.55rem;
          font-weight: 800;
          color: #163A2C;
          line-height: 1.1;
        }

        .metric-subtext {
          font-size: 0.75rem;
          font-weight: 600;
          margin-top: 0.2rem;
          color: #00875A;
        }
      }
    }
  `]
})
export class MetricCardComponent {
  @Input() icon: string = '📊';
  @Input() label: string = 'Métrica';
  @Input() value: string | number = '0';
  @Input() subtext?: string;
  @Input() iconBgClass: string = '';
  @Input() subtextClass: string = '';
  @Input() highlight: boolean = false;
}
