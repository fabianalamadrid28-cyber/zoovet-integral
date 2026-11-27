package com.zoovet.backend.services;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.zoovet.backend.dto.UsuarioResponseDto;
import com.zoovet.backend.repositories.UsuarioRepository;

/**
 * Servicio de gestión de usuarios.
 * Devuelve objetos DTO para asegurar que las contraseñas nunca sean expuestas en los endpoints.
 */
@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public List<UsuarioResponseDto> listarTodos() {
        return usuarioRepository.findAll()
                .stream()
                .map(UsuarioResponseDto::fromEntity)
                .collect(Collectors.toList());
    }

    public Optional<UsuarioResponseDto> buscarPorEmail(String email) {
        return usuarioRepository.findByEmail(email)
                .map(UsuarioResponseDto::fromEntity);
    }

    public List<UsuarioResponseDto> listarPorRol(String rolNombre) {
        return usuarioRepository.findByRol_Nombre(rolNombre)
                .stream()
                .map(UsuarioResponseDto::fromEntity)
                .collect(Collectors.toList());
    }
}
