import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="navbar">
      <div class="container nav-content">
        <a routerLink="/" class="logo">🐾 <span>ZooVet</span> Integral</a>
        <ul class="nav-links">
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#agendar">Agendar Cita</a></li>
        </ul>
        <a routerLink="/login" class="btn-login">Ingresar al Sistema</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { background: #ffffff; box-shadow: 0 2px 10px rgba(0,0,0,0.06); position: sticky; top: 0; z-index: 100; padding: 1rem 0; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
    .nav-content { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .logo { font-size: 1.5rem; font-weight: 800; color: #0f766e; text-decoration: none; }
    .logo span { color: #0f172a; }
    .nav-links { display: flex; list-style: none; gap: 1.5rem; margin: 0; padding: 0; }
    .nav-links a { text-decoration: none; color: #475569; font-weight: 500; transition: color 0.2s; }
    .nav-links a:hover { color: #0f766e; }
    .btn-login { background: #0f766e; color: #fff; padding: 0.6rem 1.2rem; border-radius: 8px; text-decoration: none; font-weight: 600; }
    .btn-login:hover { background: #115e59; }
  `]
})
export class Navbar {}
