package com.zoovet.backend.controllers;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Endpoints públicos para alimentar la Landing Page institucional de ZooVet Integral.
 * No requiere autenticación JWT y CORS está centralizado en CorsConfig.
 */
@RestController
@RequestMapping("/api/public")
public class PublicLandingController {

    @GetMapping("/landing-data")
    public ResponseEntity<Map<String, Object>> getLandingData() {
        Map<String, Object> data = new HashMap<>();

        // Servicios públicos en soles (S/)
        List<Map<String, Object>> servicios = new ArrayList<>();
        servicios.add(Map.of("id", 1, "nombre", "Consulta Veterinaria General", "icono", "stethoscope", "precio", 60.0, "ruta", "/login"));
        servicios.add(Map.of("id", 2, "nombre", "Baño, Spa y Estética", "icono", "bath", "precio", 50.0, "ruta", "/login"));
        servicios.add(Map.of("id", 3, "nombre", "Inmunización y Vacunación", "icono", "syringe", "precio", 75.0, "ruta", "/login"));
        servicios.add(Map.of("id", 4, "nombre", "Control Parasitario", "icono", "shield", "precio", 40.0, "ruta", "/login"));
        servicios.add(Map.of("id", 5, "nombre", "Cirugía y Quirófano", "icono", "heart-pulse", "precio", 250.0, "ruta", "/login"));
        servicios.add(Map.of("id", 6, "nombre", "Asesoría Zootécnica & Hatos", "icono", "sprout", "precio", 450.0, "ruta", "/login"));

        data.put("servicios", servicios);
        data.put("telefonoEmergencias", "+51 987 654 321");
        data.put("direccion", "Av. Primavera 1234, Santiago de Surco, Lima - Perú");
        data.put("horario", "Atención Clínica 24 Horas / Zootecnia Lun-Sáb");

        return ResponseEntity.ok(data);
    }
}
