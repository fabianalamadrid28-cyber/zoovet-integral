import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  LandingService,
  Servicio,
  Especialidad,
  Testimonio,
  FaqItem,
  CitaRapida
} from '../../core/services/landing';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  private fb = inject(FormBuilder);
  private landingService = inject(LandingService);

  // Estado del menú móvil para la barra de navegación
  menuMovilAbierto = false;

  // Estado del acordeón de preguntas frecuentes
  faqAbiertoIndex: number | null = 0;

  // 1. Catálogo de Servicios (¿Qué podemos hacer hoy? - 6 ítems exactos)
  servicios: Servicio[] = [
    {
      id: 1,
      titulo: 'Consulta veterinaria',
      descripcion: 'Evaluación clínica completa, medicina preventiva y diagnóstico especializado 24/7.',
      categoria: 'Clínica',
      icono: 'stethoscope'
    },
    {
      id: 2,
      titulo: 'Baño y estética',
      descripcion: 'Grooming profesional, corte sanitario, baños terapéuticos y dermatológicos para mascotas.',
      categoria: 'Clínica',
      icono: 'sparkles'
    },
    {
      id: 3,
      titulo: 'Vacunación',
      descripcion: 'Protocolos de inmunización integral para cachorros, adultos, felinos y especies mayores.',
      categoria: 'Clínica',
      icono: 'shield'
    },
    {
      id: 4,
      titulo: 'Desparasitación',
      descripcion: 'Control y prevención interna y externa contra parásitos con tratamientos certificados.',
      categoria: 'Clínica',
      icono: 'pill'
    },
    {
      id: 5,
      titulo: 'Cirugía y control',
      descripcion: 'Quirófano equipado con monitor multiparámetro, anestesia inhalatoria y postoperatorio.',
      categoria: 'Clínica',
      icono: 'activity'
    },
    {
      id: 6,
      titulo: 'Gestión zootécnica',
      descripcion: 'Asesoría en producción animal, planes nutricionales, sanidad de hatos y genética en campo.',
      categoria: 'Zootecnia',
      icono: 'sprout'
    }
  ];

  // 2. Sección Emergencias y Respaldo (4 puntos clave y 2 imágenes)
  puntosRespaldo: string[] = [
    'Staff Especializado',
    'La más Alta Tecnología',
    'Infraestructura Moderna',
    'Atención Integral 24/7'
  ];

  fotosEmergencias = [
    {
      titulo: 'Atención Clínica y Quirófano 24/7',
      descripcion: 'Instalaciones médicas preparadas para intervenciones de urgencia y cuidados críticos.',
      url: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
      alt: 'Atención clínica veterinaria moderna en ZooVet'
    },
    {
      titulo: 'Infraestructura y Asesoría Zootécnica en Campo',
      descripcion: 'Unidades móviles y especialistas en sanidad y reproducción en fincas y hatos.',
      url: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80',
      alt: 'Gestión zootécnica y producción ganadera en campo'
    }
  ];

  // 3. Especialidades (Cuadrícula 2x3 con 6 tarjetas horizontales)
  especialidades: Especialidad[] = [
    {
      id: 1,
      nombre: 'Especialidades Veterinarias',
      descripcion: 'Traumatología, dermatología, cardiología, oftalmología y medicina felina.',
      icono: 'paw',
      categoria: 'Clínica'
    },
    {
      id: 2,
      nombre: 'Laboratorio e Imágenes',
      descripcion: 'Ecografía Doppler, Rayos X digital y hemograma automatizado in-house en 20 minutos.',
      icono: 'microscope',
      categoria: 'Diagnóstico'
    },
    {
      id: 3,
      nombre: 'Centro de Cirugía',
      descripcion: 'Procedimientos de tejidos blandos y traumatología con monitoreo continuo.',
      icono: 'heart-pulse',
      categoria: 'Quirófano'
    },
    {
      id: 4,
      nombre: 'Hospitalización',
      descripcion: 'Áreas de internamiento climatizadas e independientes para caninos y felinos.',
      icono: 'hospital',
      categoria: 'Cuidados'
    },
    {
      id: 5,
      nombre: 'Farmacia y Nutrición',
      descripcion: 'Alimentos medicados de prescripción, biológicos y fármacos veterinarios regulados.',
      icono: 'bag-plus',
      categoria: 'Farmacia'
    },
    {
      id: 6,
      nombre: 'Visitas Técnicas a Campo',
      descripcion: 'Planes sanitarios, bioseguridad, reproducción e inseminación artificial para productores.',
      icono: 'tractor',
      categoria: 'Zootecnia'
    }
  ];

  // 4. Testimonios ("Lo que nuestros clientes dicen sobre nosotros")
  testimonios: Testimonio[] = [
    {
      id: 1,
      nombre: 'Carlos Mendoza',
      rolMascota: 'Dueño de Toby (Golden Retriever)',
      foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      calificacion: 5,
      comentario: 'La atención en la madrugada cuando Toby sufrió una torsión gástrica fue impecable. El equipo quirúrgico le salvó la vida en minutos con una calidez humana que jamás olvidaremos.'
    },
    {
      id: 2,
      nombre: 'Ing. Roberto Salcedo',
      rolMascota: 'Gerente de Fundo El Roble (Ganadería Bovina)',
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      calificacion: 5,
      comentario: 'El plan zootécnico y nutricional incrementó nuestra tasa de preñez y producción lechera en un 18%. Su asesoría técnica en campo es un verdadero respaldo para el productor ganadero.'
    },
    {
      id: 3,
      nombre: 'Dra. Mariana Véliz',
      rolMascota: 'Dueña de Michi y Luna (Gatos Siameses)',
      foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      calificacion: 5,
      comentario: 'Instalaciones limpias, tecnología de punta y un trato sumamente amoroso hacia los felinos. No confío la salud de mis mascotas a nadie más que a ZooVet Integral.'
    }
  ];

  // 5. Preguntas Frecuentes / Confianza (Acordeón interactivo)
  faqs: FaqItem[] = [
    {
      id: 1,
      pregunta: '¿Atienden emergencias durante la noche, fines de semana y feriados?',
      respuestaHtml: 'Sí. Nuestra sede principal cuenta con <strong>médicos veterinarios y personal técnico de guardia las 24 horas del día, los 365 días del año</strong>. Atendemos cualquier urgencia clínica o quirúrgica <strong>sin necesidad de cita previa</strong> con disponibilidad inmediata de quirófano y laboratorio.'
    },
    {
      id: 2,
      pregunta: '¿En qué consiste el servicio de gestión zootécnica en campo?',
      respuestaHtml: 'Es un programa integral donde nuestros zootecnistas y veterinarios acuden a tu finca o establo. Realizamos <strong>diagnóstico de hato, balance nutricional de raciones, planes de bioseguridad, control reproductivo e inseminación artificial</strong> para maximizar la rentabilidad y bienestar productivo de tus animales.'
    },
    {
      id: 3,
      pregunta: '¿Qué tecnología de diagnóstico tienen disponible en la clínica?',
      respuestaHtml: 'Disponemos de <strong>laboratorio clínico automatizado propio</strong> para resultados de sangre y bioquímica en 20 minutos, <strong>ecógrafo Doppler de alta resolución</strong>, <strong>radiografía digital directa</strong> y monitores multiparamétricos para cirugías seguras.'
    },
    {
      id: 4,
      pregunta: '¿Cómo puedo agendar una consulta veterinaria o visita técnica?',
      respuestaHtml: 'Puedes agendar en línea mediante nuestro <strong>formulario de reserva web</strong>, o contactarnos directamente mediante los <strong>botones de WhatsApp en la barra inferior</strong> para atención inmediata y coordinación con nuestros especialistas.'
    }
  ];

  // 6. Servicios disponibles en sede para la sección Ubicación y Contacto
  serviciosSede: string[] = [
    'Urgencias y Hospitalización 24 Horas',
    'Laboratorio Clínico y Rayos X en Sitio',
    'Farmacia Veterinaria y Alimentos Medicados',
    'Base de Unidades Móviles para Visitas Zootécnicas'
  ];

  // Formulario reactivo de Cita Rápida
  citaForm: FormGroup = this.fb.group({
    nombreCliente: ['', [Validators.required, Validators.minLength(3)]],
    telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
    tipoAtencion: ['Clinica', Validators.required],
    descripcion: ['', [Validators.required, Validators.minLength(10)]]
  });

  mensajeExito = '';
  mensajeError = '';
  enviando = false;

  ngOnInit(): void {
    this.cargarServiciosDesdeBackend();
  }

  // Carga reactiva preparada para Spring Boot (GET /api/public/servicios)
  cargarServiciosDesdeBackend(): void {
    this.landingService.getServicios().subscribe({
      next: (datosBackend) => {
        if (datosBackend && datosBackend.length > 0) {
          // Si el backend responde, enriquecemos con los datos recibidos
          this.servicios = datosBackend.map((s, index) => ({
            id: s.id || index + 1,
            titulo: s.titulo,
            descripcion: s.descripcion,
            categoria: s.categoria || 'Clínica',
            icono: this.resolverIcono(s.titulo)
          }));
        }
      },
      error: () => {
        // Fallback elegante: se mantienen los 6 servicios iniciales sin interrumpir la experiencia
      }
    });
  }

  // Mapeo seguro de iconos
  private resolverIcono(titulo: string): string {
    const t = titulo.toLowerCase();
    if (t.includes('baño') || t.includes('estética')) return 'sparkles';
    if (t.includes('vacun')) return 'shield';
    if (t.includes('desparasit')) return 'pill';
    if (t.includes('cirug')) return 'activity';
    if (t.includes('zootec') || t.includes('reproductivo') || t.includes('hatos')) return 'sprout';
    return 'stethoscope';
  }

  // Interacción del Acordeón FAQ
  toggleFaq(index: number): void {
    this.faqAbiertoIndex = this.faqAbiertoIndex === index ? null : index;
  }

  // Toggle menú móvil
  toggleMenu(): void {
    this.menuMovilAbierto = !this.menuMovilAbierto;
  }

  cerrarMenu(): void {
    this.menuMovilAbierto = false;
  }

  // Envío del formulario a Spring Boot (POST /api/public/citas-rapidas)
  onSubmitCita(): void {
    if (this.citaForm.invalid) {
      this.citaForm.markAllAsTouched();
      return;
    }

    this.enviando = true;
    this.mensajeExito = '';
    this.mensajeError = '';

    const payload: CitaRapida = this.citaForm.value;

    this.landingService.enviarCitaRapida(payload).subscribe({
      next: (res) => {
        this.mensajeExito = res.mensaje || 'Solicitud registrada con éxito. Nos comunicaremos contigo en breve.';
        this.citaForm.reset({ tipoAtencion: 'Clinica' });
        this.enviando = false;
      },
      error: (err) => {
        this.mensajeError = err.message || 'No fue posible registrar la solicitud. Por favor intenta por WhatsApp.';
        this.enviando = false;
      }
    });
  }

  campoInvalido(campo: string): boolean {
    const control = this.citaForm.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  // Enlace directo a WhatsApp para la Sticky Footer Bar
  abrirWhatsApp(tipo: 'veterinaria' | 'zootecnia'): void {
    const numero = '51987654321';
    let mensaje = '';
    if (tipo === 'veterinaria') {
      mensaje = encodeURIComponent('¡Hola ZooVet! Deseo agendar una consulta veterinaria para mi mascota.');
    } else {
      mensaje = encodeURIComponent('¡Hola ZooVet! Deseo coordinar una visita técnica zootécnica para mi hato/granja.');
    }
    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
  }
}

// Alias de compatibilidad
export { LandingComponent as Landing };

