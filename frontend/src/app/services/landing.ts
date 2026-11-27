import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Servicio {
  id?: string | number;
  categoria: string;
  titulo: string;
  descripcion: string;
  icono: string;
  link?: string;
}

export interface Especialidad {
  id: string | number;
  nombre: string;
  descripcion: string;
  icono: string;
  categoria?: string;
}

export interface Testimonio {
  id: string | number;
  nombre: string;
  rolMascota: string;
  foto: string;
  calificacion: number;
  comentario: string;
}

export interface FaqItem {
  id: string | number;
  pregunta: string;
  respuestaHtml: string;
  abierta?: boolean;
}

export interface CitaRapida {
  nombreCliente: string;
  telefono: string;
  tipoAtencion: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class LandingService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/public';

  getServicios(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(`${this.apiUrl}/servicios`).pipe(
      catchError(this.manejarError)
    );
  }

  enviarCitaRapida(cita: CitaRapida): Observable<{ mensaje: string }> {
    return this.http.post<{ mensaje: string }>(`${this.apiUrl}/citas-rapidas`, cita).pipe(
      catchError(this.manejarError)
    );
  }

  private manejarError(error: HttpErrorResponse) {
    const mensaje = error.error?.mensaje || 'Error de conexión con el servidor Spring Boot.';
    return throwError(() => new Error(mensaje));
  }
}

// Alias de compatibilidad para tests antiguos
export { LandingService as Landing };

