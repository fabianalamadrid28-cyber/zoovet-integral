package com.zoovet.backend.services;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.zoovet.backend.dto.CitaDto;
import com.zoovet.backend.exceptions.ResourceNotFoundException;
import com.zoovet.backend.models.Cita;
import com.zoovet.backend.models.Mascota;
import com.zoovet.backend.models.ServicioClinico;
import com.zoovet.backend.models.Usuario;
import com.zoovet.backend.repositories.CitaRepository;
import com.zoovet.backend.repositories.MascotaRepository;
import com.zoovet.backend.repositories.ServicioClinicoRepository;
import com.zoovet.backend.repositories.UsuarioRepository;

/**
 * Servicio de negocio para la gestión de citas clínicas y de campo.
 * Opera exclusivamente con CitaDto para desacoplar el modelo de datos de la API pública.
 */
@Service
public class CitaService {

    @Autowired
    private CitaRepository citaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private MascotaRepository mascotaRepository;

    @Autowired
    private ServicioClinicoRepository servicioClinicoRepository;

    public List<CitaDto> listarTodas() {
        return citaRepository.findAll()
                .stream()
                .map(CitaDto::fromEntity)
                .collect(Collectors.toList());
    }

    public List<CitaDto> listarPorCliente(Long clienteId) {
        return citaRepository.findByCliente_Id(clienteId)
                .stream()
                .map(CitaDto::fromEntity)
                .collect(Collectors.toList());
    }

    public CitaDto crearCita(CitaDto dto) {
        Usuario cliente = usuarioRepository.findById(dto.getClienteId())
                .orElseThrow(() -> new ResourceNotFoundException("Cliente no encontrado con ID: " + dto.getClienteId()));

        ServicioClinico servicio = servicioClinicoRepository.findById(dto.getServicioId())
                .orElseThrow(() -> new ResourceNotFoundException("Servicio no encontrado con ID: " + dto.getServicioId()));

        Cita cita = new Cita();

        // Generar código de cita único si no se provee
        if (dto.getCodigoCita() != null && !dto.getCodigoCita().isBlank()) {
            cita.setCodigoCita(dto.getCodigoCita());
        } else {
            cita.setCodigoCita("CIT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }

        cita.setCliente(cliente);
        cita.setServicio(servicio);
        cita.setFechaCita(dto.getFechaCita());
        cita.setHoraCita(dto.getHoraCita());
        cita.setEstado(dto.getEstado() != null ? dto.getEstado() : "CONFIRMADA");
        cita.setMontoTotal(dto.getMontoTotal() != null ? dto.getMontoTotal() : servicio.getPrecioBase());
        cita.setMotivo(dto.getMotivo());

        if (dto.getMascotaId() != null) {
            Mascota mascota = mascotaRepository.findById(dto.getMascotaId()).orElse(null);
            cita.setMascota(mascota);
        }

        if (dto.getVeterinarioId() != null) {
            Usuario veterinario = usuarioRepository.findById(dto.getVeterinarioId()).orElse(null);
            cita.setVeterinario(veterinario);
        }

        Cita guardada = citaRepository.save(cita);
        return CitaDto.fromEntity(guardada);
    }
}
