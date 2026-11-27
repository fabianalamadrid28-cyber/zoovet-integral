package com.zoovet.backend.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.zoovet.backend.models.ServicioClinico;
import com.zoovet.backend.repositories.ServicioClinicoRepository;

@Service
public class ServicioClinicoService {

    @Autowired(required = false)
    private ServicioClinicoRepository servicioRepository;

    public List<ServicioClinico> listarServiciosActivos() {
        if (servicioRepository != null) {
            return servicioRepository.findByActivoTrue();
        }
        return List.of();
    }
}
