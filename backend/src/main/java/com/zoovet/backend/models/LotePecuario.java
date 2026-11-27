package com.zoovet.backend.models;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Entidad JPA mapeada a la tabla 'lotes_pecuarios'.
 * Control de hatos de bovinos, porcinos y ovinos para el módulo de zootecnia.
 */
@Entity
@Table(name = "lotes_pecuarios")
public class LotePecuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "codigo_lote", nullable = false, unique = true, length = 30)
    private String codigoLote;

    @Column(name = "nombre_lote", nullable = false, length = 120)
    private String nombreLote;

    @Column(nullable = false, length = 50)
    private String especie;

    @Column(nullable = false, length = 80)
    private String raza;

    @Column(nullable = false)
    private Integer cantidad;

    @Column(name = "peso_promedio_kg", precision = 6, scale = 2)
    private BigDecimal pesoPromedioKg;

    @Column(name = "etapa_productiva", length = 60)
    private String etapaProductiva;

    @Column(length = 120)
    private String ubicacion;

    @Column(nullable = false, length = 30)
    private String estado = "OPTIMO";

    public LotePecuario() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCodigoLote() { return codigoLote; }
    public void setCodigoLote(String codigoLote) { this.codigoLote = codigoLote; }

    public String getNombreLote() { return nombreLote; }
    public void setNombreLote(String nombreLote) { this.nombreLote = nombreLote; }

    public String getEspecie() { return especie; }
    public void setEspecie(String especie) { this.especie = especie; }

    public String getRaza() { return raza; }
    public void setRaza(String raza) { this.raza = raza; }

    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }

    public BigDecimal getPesoPromedioKg() { return pesoPromedioKg; }
    public void setPesoPromedioKg(BigDecimal pesoPromedioKg) { this.pesoPromedioKg = pesoPromedioKg; }

    public String getEtapaProductiva() { return etapaProductiva; }
    public void setEtapaProductiva(String etapaProductiva) { this.etapaProductiva = etapaProductiva; }

    public String getUbicacion() { return ubicacion; }
    public void setUbicacion(String ubicacion) { this.ubicacion = ubicacion; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
