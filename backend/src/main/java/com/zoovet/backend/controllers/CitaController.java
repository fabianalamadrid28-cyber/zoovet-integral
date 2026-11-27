package com.zoovet.backend.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zoovet.backend.dto.CitaDto;
import com.zoovet.backend.services.CitaService;

import jakarta.validation.Valid;

/**
 * Endpoints REST para el agendamiento y consulta de citas.
 * Retorna y recibe CitaDto con validaciones declarativas activas.
 * CORS centralizado en CorsConfig y SecurityConfig.
 */
@RestController
@RequestMapping("/api/citas")
public class CitaController {

    @Autowired
    private CitaService citaService;

    @GetMapping
    public ResponseEntity<List<CitaDto>> listarTodas() {
        return ResponseEntity.ok(citaService.listarTodas());
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<CitaDto>> listarPorCliente(@PathVariable Long clienteId) {
        return ResponseEntity.ok(citaService.listarPorCliente(clienteId));
    }

    @PostMapping
    public ResponseEntity<CitaDto> crearCita(@Valid @RequestBody CitaDto dto) {
        CitaDto creada = citaService.crearCita(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(creada);
    }
}
