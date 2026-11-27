package com.zoovet.backend.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zoovet.backend.dto.AuthResponse;
import com.zoovet.backend.dto.LoginRequest;
import com.zoovet.backend.dto.RegisterRequest;
import com.zoovet.backend.services.AuthService;

import jakarta.validation.Valid;

/**
 * Endpoints REST de autenticación y seguridad.
 * Reciben peticiones HTTP desde Angular y devuelven respuestas con JWT firmado y rol asignado.
 * CORS manejado globalmente por CorsConfig y SecurityConfig.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registrarCliente(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.registrarCliente(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("ZooVet Backend API Auth Service OK");
    }
}
