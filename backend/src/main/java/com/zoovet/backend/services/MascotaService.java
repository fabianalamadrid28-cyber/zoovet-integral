package com.zoovet.backend.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.zoovet.backend.dto.MascotaDto;
import com.zoovet.backend.exceptions.ResourceNotFoundException;
import com.zoovet.backend.models.Mascota;
import com.zoovet.backend.models.Usuario;
import com.zoovet.backend.repositories.MascotaRepository;
import com.zoovet.backend.repositories.UsuarioRepository;

/**
 * Servicio de negocio para la gestión de mascotas registradas por tutores.
 * Retorna y procesa MascotaDto desacoplando la entidad JPA interna.
 */
@Service
public class MascotaService {

    @Autowired
    private MascotaRepository mascotaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    public List<MascotaDto> listarMascotas() {
        return mascotaRepository.findByActivoTrue()
                .stream()
                .map(MascotaDto::fromEntity)
                .collect(Collectors.toList());
    }

    public List<MascotaDto> listarPorCliente(Long clienteId) {
        return mascotaRepository.findByCliente_IdAndActivoTrue(clienteId)
                .stream()
                .map(MascotaDto::fromEntity)
                .collect(Collectors.toList());
    }

    public MascotaDto registrarMascota(MascotaDto dto) {
        Usuario cliente = usuarioRepository.findById(dto.getClienteId())
                .orElseThrow(() -> new ResourceNotFoundException("Cliente tutor no encontrado con ID: " + dto.getClienteId()));

        Mascota mascota = new Mascota();
        mascota.setCliente(cliente);
        mascota.setNombre(dto.getNombre().trim());
        mascota.setEspecie(dto.getEspecie().trim());
        mascota.setRaza(dto.getRaza() != null ? dto.getRaza().trim() : "Mestizo");
        mascota.setSexo(dto.getSexo() != null ? dto.getSexo().trim() : "Macho");
        mascota.setEdadAnios(dto.getEdadAnios() != null ? dto.getEdadAnios() : 1);
        mascota.setPesoKg(dto.getPesoKg());
        mascota.setUltimaVisita(dto.getUltimaVisita());
        mascota.setProximaVacuna(dto.getProximaVacuna());
        mascota.setAlergiasNotas(dto.getAlergiasNotas());
        mascota.setActivo(dto.getActivo() != null ? dto.getActivo() : true);

        Mascota guardada = mascotaRepository.save(mascota);
        return MascotaDto.fromEntity(guardada);
    }
}
