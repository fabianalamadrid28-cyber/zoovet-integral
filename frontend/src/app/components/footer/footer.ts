import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <p><strong>ZooVet - Clínica Veterinaria y Zootécnica 24 Horas</strong></p>
        <p>Atención Especializada de Mascotas y Gestión Integral de Producción Animal</p>
        <small>© 2026 ZooVet Perú. Todos los derechos reservados.</small>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: #0f172a; color: #cbd5e1; text-align: center; padding: 2.5rem 1rem; margin-top: 4rem; }
    p { margin: 0.4rem 0; }
    small { color: #64748b; display: block; margin-top: 1rem; }
  `]
})
export class Footer {}
