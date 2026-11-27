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

import com.zoovet.backend.dto.MascotaDto;
import com.zoovet.backend.services.MascotaService;

import jakarta.validation.Valid;

/**
 * Endpoints REST para el historial y registro de mascotas de clientes.
 * Procesa y retorna MascotaDto con validación declarativa.
 * CORS centralizado en CorsConfig y SecurityConfig.
 */
@RestController
@RequestMapping("/api/mascotas")
public class MascotaController {

    @Autowired
    private MascotaService mascotaService;

    @GetMapping
    public ResponseEntity<List<MascotaDto>> listarTodas() {
        return ResponseEntity.ok(mascotaService.listarMascotas());
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<MascotaDto>> listarPorCliente(@PathVariable Long clienteId) {
        return ResponseEntity.ok(mascotaService.listarPorCliente(clienteId));
    }

    @PostMapping
    public ResponseEntity<MascotaDto> registrarMascota(@Valid @RequestBody MascotaDto dto) {
        MascotaDto creada = mascotaService.registrarMascota(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(creada);
    }
}
