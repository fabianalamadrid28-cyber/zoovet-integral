package com.zoovet.backend.repositories;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.zoovet.backend.models.Cita;

@Repository
public interface CitaRepository extends JpaRepository<Cita, Long> {
    Optional<Cita> findByCodigoCita(String codigoCita);
    List<Cita> findByCliente_Id(Long clienteId);
    List<Cita> findByFechaCita(LocalDate fechaCita);
    List<Cita> findByVeterinario_IdAndFechaCita(Long veterinarioId, LocalDate fechaCita);
    List<Cita> findByEstado(String estado);
}
