package com.zoovet.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.zoovet.backend.models.Mascota;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

/**
 * DTO para la transferencia de datos de mascotas con validaciones Bean Validation.
 */
public class MascotaDto {
    private Long id;

    @NotNull(message = "El cliente tutor es obligatorio.")
    private Long clienteId;
    private String clienteNombre;

    @NotBlank(message = "El nombre de la mascota es obligatorio.")
    private String nombre;

    @NotBlank(message = "La especie es obligatoria (ej. Canino, Felino, Bovino).")
    private String especie;

    private String raza;
    private String sexo;
    private Integer edadAnios;

    @NotNull(message = "El peso en kilogramos es obligatorio.")
    @Positive(message = "El peso debe ser mayor a 0.")
    private BigDecimal pesoKg;

    private LocalDate ultimaVisita;
    private LocalDate proximaVacuna;
    private String alergiasNotas;
    private Boolean activo;

    public MascotaDto() {}

    public MascotaDto(Mascota m) {
        if (m != null) {
            this.id = m.getId();
            if (m.getCliente() != null) {
                this.clienteId = m.getCliente().getId();
                this.clienteNombre = m.getCliente().getNombre() + " " + m.getCliente().getApellido();
            }
            this.nombre = m.getNombre();
            this.especie = m.getEspecie();
            this.raza = m.getRaza();
            this.sexo = m.getSexo();
            this.edadAnios = m.getEdadAnios();
            this.pesoKg = m.getPesoKg();
            this.ultimaVisita = m.getUltimaVisita();
            this.proximaVacuna = m.getProximaVacuna();
            this.alergiasNotas = m.getAlergiasNotas();
            this.activo = m.getActivo();
        }
    }

    public static MascotaDto fromEntity(Mascota m) {
        return new MascotaDto(m);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getClienteId() { return clienteId; }
    public void setClienteId(Long clienteId) { this.clienteId = clienteId; }

    public String getClienteNombre() { return clienteNombre; }
    public void setClienteNombre(String clienteNombre) { this.clienteNombre = clienteNombre; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getEspecie() { return especie; }
    public void setEspecie(String especie) { this.especie = especie; }

    public String getRaza() { return raza; }
    public void setRaza(String raza) { this.raza = raza; }

    public String getSexo() { return sexo; }
    public void setSexo(String sexo) { this.sexo = sexo; }

    public Integer getEdadAnios() { return edadAnios; }
    public void setEdadAnios(Integer edadAnios) { this.edadAnios = edadAnios; }

    public BigDecimal getPesoKg() { return pesoKg; }
    public void setPesoKg(BigDecimal pesoKg) { this.pesoKg = pesoKg; }

    public LocalDate getUltimaVisita() { return ultimaVisita; }
    public void setUltimaVisita(LocalDate ultimaVisita) { this.ultimaVisita = ultimaVisita; }

    public LocalDate getProximaVacuna() { return proximaVacuna; }
    public void setProximaVacuna(LocalDate proximaVacuna) { this.proximaVacuna = proximaVacuna; }

    public String getAlergiasNotas() { return alergiasNotas; }
    public void setAlergiasNotas(String alergiasNotas) { this.alergiasNotas = alergiasNotas; }

    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }
}
