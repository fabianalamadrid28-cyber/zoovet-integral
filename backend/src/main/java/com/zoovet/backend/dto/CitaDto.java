package com.zoovet.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

import com.zoovet.backend.models.Cita;

import jakarta.validation.constraints.NotNull;

/**
 * DTO para la transferencia de datos de citas veterinarias y zootécnicas.
 */
public class CitaDto {
    private Long id;
    private String codigoCita;

    private Long mascotaId;
    private String mascotaNombre;

    @NotNull(message = "El cliente tutor es obligatorio.")
    private Long clienteId;
    private String clienteNombre;
    private String telefono;

    private Long veterinarioId;
    private String veterinarioNombre;

    @NotNull(message = "El servicio clínico o técnico es obligatorio.")
    private Long servicioId;
    private String servicioTitulo;

    @NotNull(message = "La fecha de la cita es obligatoria.")
    private LocalDate fechaCita;

    @NotNull(message = "La hora de la cita es obligatoria.")
    private LocalTime horaCita;

    private String estado;
    private BigDecimal montoTotal;
    private String motivo;

    public CitaDto() {}

    public CitaDto(Cita c) {
        if (c != null) {
            this.id = c.getId();
            this.codigoCita = c.getCodigoCita();
            if (c.getMascota() != null) {
                this.mascotaId = c.getMascota().getId();
                this.mascotaNombre = c.getMascota().getNombre();
            }
            if (c.getCliente() != null) {
                this.clienteId = c.getCliente().getId();
                this.clienteNombre = c.getCliente().getNombre() + " " + c.getCliente().getApellido();
                this.telefono = c.getCliente().getTelefono();
            }
            if (c.getVeterinario() != null) {
                this.veterinarioId = c.getVeterinario().getId();
                this.veterinarioNombre = c.getVeterinario().getNombre() + " " + c.getVeterinario().getApellido();
            }
            if (c.getServicio() != null) {
                this.servicioId = c.getServicio().getId();
                this.servicioTitulo = c.getServicio().getTitulo();
                this.montoTotal = c.getServicio().getPrecioBase();
            }
            this.fechaCita = c.getFechaCita();
            this.horaCita = c.getHoraCita();
            this.estado = c.getEstado();
            if (c.getMontoTotal() != null) {
                this.montoTotal = c.getMontoTotal();
            }
            this.motivo = c.getMotivo();
        }
    }

    public static CitaDto fromEntity(Cita c) {
        return new CitaDto(c);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCodigoCita() { return codigoCita; }
    public void setCodigoCita(String codigoCita) { this.codigoCita = codigoCita; }

    public Long getMascotaId() { return mascotaId; }
    public void setMascotaId(Long mascotaId) { this.mascotaId = mascotaId; }

    public String getMascotaNombre() { return mascotaNombre; }
    public void setMascotaNombre(String mascotaNombre) { this.mascotaNombre = mascotaNombre; }

    public Long getClienteId() { return clienteId; }
    public void setClienteId(Long clienteId) { this.clienteId = clienteId; }

    public String getClienteNombre() { return clienteNombre; }
    public void setClienteNombre(String clienteNombre) { this.clienteNombre = clienteNombre; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public Long getVeterinarioId() { return veterinarioId; }
    public void setVeterinarioId(Long veterinarioId) { this.veterinarioId = veterinarioId; }

    public String getVeterinarioNombre() { return veterinarioNombre; }
    public void setVeterinarioNombre(String veterinarioNombre) { this.veterinarioNombre = veterinarioNombre; }

    public Long getServicioId() { return servicioId; }
    public void setServicioId(Long servicioId) { this.servicioId = servicioId; }

    public String getServicioTitulo() { return servicioTitulo; }
    public void setServicioTitulo(String servicioTitulo) { this.servicioTitulo = servicioTitulo; }

    public LocalDate getFechaCita() { return fechaCita; }
    public void setFechaCita(LocalDate fechaCita) { this.fechaCita = fechaCita; }

    public LocalTime getHoraCita() { return horaCita; }
    public void setHoraCita(LocalTime horaCita) { this.horaCita = horaCita; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }

    public BigDecimal getMontoTotal() { return montoTotal; }
    public void setMontoTotal(BigDecimal montoTotal) { this.montoTotal = montoTotal; }

    public String getMotivo() { return motivo; }
    public void setMotivo(String motivo) { this.motivo = motivo; }
}
