package com.zoovet.backend.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.zoovet.backend.models.Mascota;

@Repository
public interface MascotaRepository extends JpaRepository<Mascota, Long> {
    List<Mascota> findByCliente_IdAndActivoTrue(Long clienteId);
    List<Mascota> findByActivoTrue();
}
