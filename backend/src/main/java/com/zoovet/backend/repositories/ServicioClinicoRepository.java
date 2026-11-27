package com.zoovet.backend.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.zoovet.backend.models.ServicioClinico;

@Repository
public interface ServicioClinicoRepository extends JpaRepository<ServicioClinico, Long> {
    List<ServicioClinico> findByActivoTrue();
    List<ServicioClinico> findByCategoriaAndActivoTrue(String categoria);
}
