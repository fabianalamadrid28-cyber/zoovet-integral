package com.zoovet.backend.models;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

/**
 * Entidad JPA mapeada a la tabla 'mascotas'.
 * Representa las mascotas registradas por los clientes/tutores.
 */
@Entity
@Table(name = "mascotas")
public class Mascota {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cliente_id", nullable = false)
    private Usuario cliente;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 50)
    private String especie;

    @Column(nullable = false, length = 80)
    private String raza;

    @Column(nullable = false, length = 20)
    private String sexo;

    @Column(name = "edad_anios")
    private Integer edadAnios = 1;

    @Column(name = "peso_kg", nullable = false, precision = 5, scale = 2)
    private BigDecimal pesoKg;

    @Column(name = "ultima_visita")
    private LocalDate ultimaVisita;

    @Column(name = "proxima_vacuna")
    private LocalDate proximaVacuna;

    @Column(name = "alergias_notas", columnDefinition = "TEXT")
    private String alergiasNotas;

    @Column(nullable = false)
    private Boolean activo = true;

    public Mascota() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Usuario getCliente() { return cliente; }
    public void setCliente(Usuario cliente) { this.cliente = cliente; }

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
