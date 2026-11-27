package com.zoovet.backend.dto;

public class AuthResponse {
    private String token;
    private String rol;
    private String email;
    private String nombre;
    private String apellido;
    private String mensaje;
    private boolean exitoso;

    public AuthResponse() {}

    public AuthResponse(String token, String rol, String email, String nombre, String apellido, String mensaje, boolean exitoso) {
        this.token = token;
        this.rol = rol;
        this.email = email;
        this.nombre = nombre;
        this.apellido = apellido;
        this.mensaje = mensaje;
        this.exitoso = exitoso;
    }

    public static AuthResponse error(String mensaje) {
        AuthResponse res = new AuthResponse();
        res.setExitoso(false);
        res.setMensaje(mensaje);
        return res;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRol() {
        return rol;
    }

    public void setRol(String rol) {
        this.rol = rol;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getApellido() {
        return apellido;
    }

    public void setApellido(String apellido) {
        this.apellido = apellido;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public boolean isExitoso() {
        return exitoso;
    }

    public void setExitoso(boolean exitoso) {
        this.exitoso = exitoso;
    }
}

