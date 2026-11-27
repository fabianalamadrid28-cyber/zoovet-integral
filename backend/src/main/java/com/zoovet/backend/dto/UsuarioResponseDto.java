package com.zoovet.backend.dto;

import java.time.LocalDateTime;

import com.zoovet.backend.models.Usuario;

/**
 * DTO de respuesta para usuarios.
 * Protege datos sensibles eliminando por completo cualquier referencia a contraseñas o credenciales.
 */
public class UsuarioResponseDto {
    private Long id;
    private String nombre;
    private String apellido;
    private String email;
    private String telefono;
    private String direccion;
    private String rol;
    private Boolean activo;
    private LocalDateTime fechaCreacion;

    public UsuarioResponseDto() {}

    public UsuarioResponseDto(Usuario u) {
        if (u != null) {
            this.id = u.getId();
            this.nombre = u.getNombre();
            this.apellido = u.getApellido();
            this.email = u.getEmail();
            this.telefono = u.getTelefono();
            this.direccion = u.getDireccion();
            this.rol = (u.getRol() != null) ? u.getRol().getNombre() : null;
            this.activo = u.getActivo();
            this.fechaCreacion = u.getFechaCreacion();
        }
    }

    public static UsuarioResponseDto fromEntity(Usuario u) {
        return new UsuarioResponseDto(u);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getApellido() { return apellido; }
    public void setApellido(String apellido) { this.apellido = apellido; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }

    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }

    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }

    public LocalDateTime getFechaCreacion() { return fechaCreacion; }
    public void setFechaCreacion(LocalDateTime fechaCreacion) { this.fechaCreacion = fechaCreacion; }
}
