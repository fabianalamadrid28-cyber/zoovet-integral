package com.zoovet.backend.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.zoovet.backend.models.LotePecuario;

@Repository
public interface LotePecuarioRepository extends JpaRepository<LotePecuario, Long> {
    Optional<LotePecuario> findByCodigoLote(String codigoLote);
    List<LotePecuario> findByEspecie(String especie);
}
