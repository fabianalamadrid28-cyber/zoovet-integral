import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Formulario único de login (Solo Correo y Contraseña, sin selector de rol)
  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  // Formulario de registro para nuevos clientes (ROLE_CLIENTE)
  registroForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
    direccion: ['']
  });

  mostrarRegistroModal = false;
  mostrarOlvideClaveModal = false;
  cargando = false;
  errorMensaje = '';
  exitoMensaje = '';
  registroExito = '';
  registroError = '';
  passwordVisible = false;

  // Beneficios mostrados en la columna izquierda
  beneficios = [
    'Historial clínico y zootécnico unificado 24/7',
    'Gestión y seguimiento de citas médicas en tiempo real',
    'Control sanitario, reproductivo y nutricional de hatos',
    'Acceso directo a recetas, vacunas y órdenes de laboratorio',
    'Facturación y estados de cuenta en soles peruanos (S/)'
  ];

  // Cuentas de demostración rápida para pruebas de los 5 roles
  cuentasDemo = [
    { rol: 'Cliente', email: 'cliente@zoovet.pe', pass: 'Cliente123!', icon: '🐾' },
    { rol: 'Recepción', email: 'recepcion@zoovet.pe', pass: 'Recepcion123!', icon: '📋' },
    { rol: 'Veterinario', email: 'veterinario@zoovet.pe', pass: 'Veterinario123!', icon: '🩺' },
    { rol: 'Zootecnista', email: 'zootecnista@zoovet.pe', pass: 'Zootecnista123!', icon: '🌾' },
    { rol: 'Admin', email: 'admin@zoovet.pe', pass: 'Admin123!', icon: '⚙️' }
  ];

  ngOnInit(): void {
    // Si ya está autenticado, redirigir automáticamente a su dashboard
    if (this.authService.isAuthenticated()) {
      const rol = this.authService.getRol();
      if (rol) {
        this.authService.redirigirSegunRol(rol);
      }
    }
  }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  cargarCredencialesDemo(cuenta: { email: string; pass: string }): void {
    this.loginForm.patchValue({
      email: cuenta.email,
      password: cuenta.pass
    });
    this.errorMensaje = '';
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.errorMensaje = '';
    this.exitoMensaje = '';

    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: (res) => {
        this.cargando = false;
        this.exitoMensaje = `¡Bienvenido, ${res.nombre}! Detectando rol ${res.rol}...`;

        // Redirección automática inmediata según el rol devuelto por la base de datos / Spring Boot
        setTimeout(() => {
          this.authService.redirigirSegunRol(res.rol);
        }, 500);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err.message || 'Error de autenticación. Verifica tus credenciales.';
      }
    });
  }

  onRegistrarCliente(): void {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.registroError = '';
    this.registroExito = '';

    this.authService.registrarCliente(this.registroForm.value).subscribe({
      next: (res) => {
        this.cargando = false;
        this.registroExito = '¡Registro completado! Redirigiendo a tu Portal de Cliente...';
        setTimeout(() => {
          this.mostrarRegistroModal = false;
          this.authService.redirigirSegunRol('ROLE_CLIENTE');
        }, 800);
      },
      error: (err) => {
        this.cargando = false;
        this.registroError = err.message || 'No fue posible registrar la cuenta.';
      }
    });
  }

  campoInvalido(campo: string, form: FormGroup = this.loginForm): boolean {
    const control = form.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  abrirRegistro(): void {
    this.registroForm.reset();
    this.registroError = '';
    this.registroExito = '';
    this.mostrarRegistroModal = true;
  }

  cerrarRegistro(): void {
    this.mostrarRegistroModal = false;
  }

  abrirOlvideClave(): void {
    this.mostrarOlvideClaveModal = true;
  }

  cerrarOlvideClave(): void {
    this.mostrarOlvideClaveModal = false;
  }
}

export { Login as LoginComponent };
