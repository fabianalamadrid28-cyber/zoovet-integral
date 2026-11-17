package com.zoovet.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
@CrossOrigin(origins = "http://localhost:4200")
public class PublicLandingController {

    @GetMapping("/servicios")
    public ResponseEntity<List<Map<String, String>>> obtenerServicios() {
        List<Map<String, String>> servicios = List.of(
                Map.of("categoria", "Clínica", "titulo", "Consulta Veterinaria", "descripcion", "Diagnóstico integral y medicina preventiva 24/7.", "icono", "🩺"),
                Map.of("categoria", "Zootecnia", "titulo", "Control Reproductivo", "descripcion", "Inseminación artificial, seguimiento de gestación y genética.", "icono", "🧬"),
                Map.of("categoria", "Clínica", "titulo", "Vacunación y Cirugía", "descripcion", "Quirófano equipado y protocolos completos de inmunización.", "icono", "💉"),
                Map.of("categoria", "Zootecnia", "titulo", "Nutrición y Hatos", "descripcion", "Formulación de dietas balanceadas y visitas técnicas a granjas.", "icono", "🌾")
        );
        return ResponseEntity.ok(servicios);
    }

    @PostMapping("/citas-rapidas")
    public ResponseEntity<Map<String, String>> registrarCitaRapida(@RequestBody Map<String, String> datos) {
        String nombre = datos.get("nombreCliente");
        if (nombre == null || nombre.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "El nombre es obligatorio"));
        }
        return ResponseEntity.ok(Map.of(
                "mensaje", "Solicitud registrada con éxito para " + nombre + ". Nos comunicaremos pronto."
        ));
    }
}
