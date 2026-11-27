package com.zoovet.backend.services;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.zoovet.backend.config.JwtUtil;
import com.zoovet.backend.dto.AuthResponse;
import com.zoovet.backend.dto.LoginRequest;
import com.zoovet.backend.dto.RegisterRequest;
import com.zoovet.backend.exceptions.BadRequestException;
import com.zoovet.backend.models.Rol;
import com.zoovet.backend.models.Usuario;
import com.zoovet.backend.repositories.RolRepository;
import com.zoovet.backend.repositories.UsuarioRepository;

/**
 * Servicio de Autenticación y Autorización profesional.
 * Autentica usuarios directamente contra la base de datos MySQL,
 * verifica contraseñas encriptadas con BCrypt y genera tokens JWT firmados con HMAC-SHA256.
 */
@Service
public class AuthService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private RolRepository rolRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthResponse login(LoginRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null) {
            throw new BadRequestException("El correo y la contraseña son requeridos.");
        }

        String email = request.getEmail().trim().toLowerCase();
        String pass = request.getPassword().trim();

        // 1. Búsqueda directa del usuario en MySQL
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("Credenciales incorrectas: Correo o contraseña no válidos."));

        // 2. Verificación de contraseña usando BCrypt
        if (!passwordEncoder.matches(pass, usuario.getPassword())) {
            throw new BadRequestException("Credenciales incorrectas: Correo o contraseña no válidos.");
        }

        // 3. Verificación de estado activo
        if (usuario.getActivo() != null && !usuario.getActivo()) {
            throw new BadRequestException("La cuenta de usuario se encuentra inactiva. Contacte a la administración.");
        }

        // 4. Extracción de rol
        String rolNombre = (usuario.getRol() != null && usuario.getRol().getNombre() != null)
                ? usuario.getRol().getNombre()
                : "ROLE_CLIENTE";

        // 5. Generación de Token JWT Real
        String token = jwtUtil.generateToken(usuario.getEmail(), rolNombre);

        return new AuthResponse(
                token,
                rolNombre,
                usuario.getEmail(),
                usuario.getNombre(),
                usuario.getApellido(),
                "Inicio de sesión exitoso.",
                true
        );
    }

    public AuthResponse registrarCliente(RegisterRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null || request.getNombre() == null) {
            throw new BadRequestException("Nombre, correo y contraseña son obligatorios.");
        }

        String email = request.getEmail().trim().toLowerCase();

        // 1. Validar que el correo no esté duplicado
        if (usuarioRepository.existsByEmail(email)) {
            throw new BadRequestException("El correo electrónico ya se encuentra registrado.");
        }

        // 2. Obtener o asignar rol ROLE_CLIENTE
        Rol rolCliente = rolRepository.findByNombre("ROLE_CLIENTE")
                .orElseGet(() -> rolRepository.save(new Rol("ROLE_CLIENTE", "Cliente / Tutor de mascotas")));

        // 3. Crear y almacenar nuevo Usuario con contraseña hasheada en BCrypt
        Usuario nuevo = new Usuario();
        nuevo.setNombre(request.getNombre().trim());
        nuevo.setApellido(request.getApellido() != null ? request.getApellido().trim() : "");
        nuevo.setEmail(email);
        nuevo.setPassword(passwordEncoder.encode(request.getPassword().trim()));
        nuevo.setTelefono(request.getTelefono() != null ? request.getTelefono().trim() : null);
        nuevo.setDireccion(request.getDireccion() != null ? request.getDireccion().trim() : null);
        nuevo.setRol(rolCliente);
        nuevo.setActivo(true);
        nuevo.setFechaCreacion(LocalDateTime.now());

        Usuario guardado = usuarioRepository.save(nuevo);

        // 4. Generación de Token JWT Real
        String token = jwtUtil.generateToken(guardado.getEmail(), rolCliente.getNombre());

        return new AuthResponse(
                token,
                rolCliente.getNombre(),
                guardado.getEmail(),
                guardado.getNombre(),
                guardado.getApellido(),
                "Cliente registrado exitosamente con ROLE_CLIENTE.",
                true
        );
    }
}
