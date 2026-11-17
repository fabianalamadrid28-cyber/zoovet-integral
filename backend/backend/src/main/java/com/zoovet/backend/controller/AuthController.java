package com.zoovet.backend.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.zoovet.backend.dto.AuthResponse;
import com.zoovet.backend.dto.LoginRequest;
import com.zoovet.backend.dto.RegisterRequest;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:4200", "http://127.0.0.1:4200"})
public class AuthController {

    // Repositorio en memoria de usuarios de prueba para garantizar disponibilidad inmediata
    // (Alineado con el script SQL de inicialización)
    private static final Map<String, UserRecord> USUARIOS_DEMO = new HashMap<>();

    static {
        USUARIOS_DEMO.put("cliente@zoovet.pe", new UserRecord("María", "Fernández", "cliente@zoovet.pe", "Cliente123!", "ROLE_CLIENTE"));
        USUARIOS_DEMO.put("recepcion@zoovet.pe", new UserRecord("Camila", "Vargas", "recepcion@zoovet.pe", "Recepcion123!", "ROLE_RECEPCION"));
        USUARIOS_DEMO.put("veterinario@zoovet.pe", new UserRecord("Dr. Carlos", "Mendoza", "veterinario@zoovet.pe", "Veterinario123!", "ROLE_VETERINARIO"));
        USUARIOS_DEMO.put("zootecnista@zoovet.pe", new UserRecord("Ing. Roberto", "Salcedo", "zootecnista@zoovet.pe", "Zootecnista123!", "ROLE_ZOOTECNISTA"));
        USUARIOS_DEMO.put("admin@zoovet.pe", new UserRecord("Alejandro", "Paredes", "admin@zoovet.pe", "Admin123!", "ROLE_ADMIN"));
    }

    private static class UserRecord {
        String nombre;
        String apellido;
        String email;
        String password;
        String rol;

        UserRecord(String nombre, String apellido, String email, String password, String rol) {
            this.nombre = nombre;
            this.apellido = apellido;
            this.email = email;
            this.password = password;
            this.rol = rol;
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body(AuthResponse.error("El correo y la contraseña son requeridos."));
        }

        String email = request.getEmail().trim().toLowerCase();
        String pass = request.getPassword().trim();

        UserRecord usuario = USUARIOS_DEMO.get(email);

        if (usuario == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(AuthResponse.error("Credenciales incorrectas: El correo electrónico no está registrado."));
        }

        if (!usuario.password.equals(pass)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(AuthResponse.error("Credenciales incorrectas: La contraseña ingresada no es válida."));
        }

        // Generar token JWT simulado / Bearer token
        String token = "zoovet-jwt-" + UUID.randomUUID().toString();

        AuthResponse response = new AuthResponse(
                token,
                usuario.rol,
                usuario.email,
                usuario.nombre,
                usuario.apellido,
                "Inicio de sesión exitoso.",
                true
        );

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registrarCliente(@RequestBody RegisterRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null || request.getNombre() == null) {
            return ResponseEntity.badRequest().body(AuthResponse.error("Nombre, correo y contraseña son obligatorios."));
        }

        String email = request.getEmail().trim().toLowerCase();

        if (USUARIOS_DEMO.containsKey(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(AuthResponse.error("El correo electrónico ya se encuentra registrado."));
        }

        // Crear nuevo cliente con rol ROLE_CLIENTE garantizado
        UserRecord nuevoCliente = new UserRecord(
                request.getNombre().trim(),
                request.getApellido() != null ? request.getApellido().trim() : "",
                email,
                request.getPassword().trim(),
                "ROLE_CLIENTE"
        );

        USUARIOS_DEMO.put(email, nuevoCliente);

        String token = "zoovet-jwt-" + UUID.randomUUID().toString();

        AuthResponse response = new AuthResponse(
                token,
                "ROLE_CLIENTE",
                email,
                nuevoCliente.nombre,
                nuevoCliente.apellido,
                "Registro completado exitosamente con perfil de Cliente.",
                true
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<?> obtenerUsuarioActual(@RequestHeader(value = "Authorization", required = false) String token) {
        if (token == null || token.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Token no proporcionado"));
        }
        return ResponseEntity.ok(Map.of("mensaje", "Sesión activa verificada"));
    }
}

