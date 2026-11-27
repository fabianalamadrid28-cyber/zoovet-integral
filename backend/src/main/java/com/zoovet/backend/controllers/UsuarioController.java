package com.zoovet.backend.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zoovet.backend.dto.UsuarioResponseDto;
import com.zoovet.backend.services.UsuarioService;

/**
 * Controlador de usuarios. Retorna exclusivamente UsuarioResponseDto.
 * CORS centralizado en CorsConfig y SecurityConfig.
 */
@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping
    public ResponseEntity<List<UsuarioResponseDto>> listarTodos() {
        return ResponseEntity.ok(usuarioService.listarTodos());
    }

    @GetMapping("/rol/{rolNombre}")
    public ResponseEntity<List<UsuarioResponseDto>> listarPorRol(@PathVariable String rolNombre) {
        return ResponseEntity.ok(usuarioService.listarPorRol(rolNombre));
    }
}
