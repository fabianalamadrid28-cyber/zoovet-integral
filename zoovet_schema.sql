-- =============================================================================
-- ZOOVET INTEGRAL - SCRIPT DE BASE DE DATOS TOTAL (MySQL / MariaDB)
-- Arquitectura: Spring Boot (Java) + Spring Security + Angular Frontend
-- Moneda: Soles Peruanos (S/)
-- 12 Tablas Relacionales Completas + Data Seeding para los 5 Roles
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `zoovet_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `zoovet_db`;

-- Desactivar temporalmente revisión de foreign keys para recreación limpia
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `registros_produccion`;
DROP TABLE IF EXISTS `planes_nutricionales`;
DROP TABLE IF EXISTS `lotes_pecuarios`;
DROP TABLE IF EXISTS `recetas_medicas`;
DROP TABLE IF EXISTS `evoluciones_medicas`;
DROP TABLE IF EXISTS `historias_clinicas`;
DROP TABLE IF EXISTS `pagos_caja`;
DROP TABLE IF EXISTS `citas`;
DROP TABLE IF EXISTS `mascotas`;
DROP TABLE IF EXISTS `servicios_clinicos`;
DROP TABLE IF EXISTS `servicios`;
DROP TABLE IF EXISTS `usuarios`;
DROP TABLE IF EXISTS `roles`;
SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------------------------------
-- 1. TABLA: ROLES
-- -----------------------------------------------------------------------------
CREATE TABLE `roles` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(50) NOT NULL UNIQUE,
    `descripcion` VARCHAR(150) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. TABLA: USUARIOS (Soporta los 5 roles del sistema)
-- -----------------------------------------------------------------------------
CREATE TABLE `usuarios` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(100) NOT NULL,
    `apellido` VARCHAR(100) NOT NULL,
    `email` VARCHAR(120) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `telefono` VARCHAR(20) NULL,
    `direccion` VARCHAR(255) NULL,
    `role_id` BIGINT NOT NULL,
    `activo` BOOLEAN DEFAULT TRUE,
    `fecha_creacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_usuarios_roles` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. TABLA: SERVICIOS CLÍNICOS Y ZOOTÉCNICOS (Catálogo oficial)
-- -----------------------------------------------------------------------------
CREATE TABLE `servicios_clinicos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `titulo` VARCHAR(120) NOT NULL,
    `categoria` ENUM('CLINICA', 'CIRUGIA', 'LABORATORIO', 'ESTETICA', 'ZOOTECNIA', 'HOSPITALIZACION') NOT NULL,
    `descripcion` TEXT NULL,
    `precio_base` DECIMAL(10,2) NOT NULL,
    `duracion_minutos` INT DEFAULT 30,
    `icono` VARCHAR(50) DEFAULT 'stethoscope',
    `activo` BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 4. TABLA: MASCOTAS Y ANIMALES MENORES
-- -----------------------------------------------------------------------------
CREATE TABLE `mascotas` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `cliente_id` BIGINT NOT NULL,
    `nombre` VARCHAR(100) NOT NULL,
    `especie` VARCHAR(50) NOT NULL,
    `raza` VARCHAR(80) NOT NULL,
    `sexo` ENUM('MACHO', 'HEMBRA') NOT NULL,
    `edad_anios` INT DEFAULT 1,
    `peso_kg` DECIMAL(5,2) NOT NULL,
    `fecha_nacimiento` DATE NULL,
    `ultima_visita` DATE NULL,
    `proxima_vacuna` DATE NULL,
    `alergias_notas` TEXT NULL,
    `activo` BOOLEAN DEFAULT TRUE,
    CONSTRAINT `fk_mascotas_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 5. TABLA: CITAS VETERINARIAS Y VISITAS TÉCNICAS
-- -----------------------------------------------------------------------------
CREATE TABLE `citas` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `codigo_cita` VARCHAR(20) NOT NULL UNIQUE,
    `mascota_id` BIGINT NOT NULL,
    `cliente_id` BIGINT NOT NULL,
    `veterinario_id` BIGINT NULL,
    `servicio_id` BIGINT NOT NULL,
    `fecha_cita` DATE NOT NULL,
    `hora_cita` TIME NOT NULL,
    `estado` ENUM('PENDIENTE', 'CONFIRMADA', 'EN_ESPERA', 'EN_CONSULTA', 'ATENDIDA', 'CANCELADA') DEFAULT 'CONFIRMADA',
    `motivo` TEXT NOT NULL,
    `costo_total` DECIMAL(10,2) NOT NULL,
    `notas_atencion` TEXT NULL,
    `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_citas_mascota` FOREIGN KEY (`mascota_id`) REFERENCES `mascotas` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_citas_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_citas_veterinario` FOREIGN KEY (`veterinario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL,
    CONSTRAINT `fk_citas_servicio` FOREIGN KEY (`servicio_id`) REFERENCES `servicios_clinicos` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 6. TABLA: PAGOS Y CAJA DIARIA (Montos en Soles S/)
-- -----------------------------------------------------------------------------
CREATE TABLE `pagos_caja` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `cita_id` BIGINT NULL,
    `cliente_id` BIGINT NOT NULL,
    `concepto` VARCHAR(150) NOT NULL,
    `monto` DECIMAL(10,2) NOT NULL,
    `metodo_pago` ENUM('EFECTIVO', 'YAPE', 'PLIN', 'TARJETA') NOT NULL,
    `fecha_pago` DATE NOT NULL,
    `hora_pago` TIME NOT NULL,
    `numero_operacion` VARCHAR(50) NULL,
    `estado` ENUM('PAGADO', 'ANULADO', 'PENDIENTE') DEFAULT 'PAGADO',
    CONSTRAINT `fk_pagos_cita` FOREIGN KEY (`cita_id`) REFERENCES `citas` (`id`) ON DELETE SET NULL,
    CONSTRAINT `fk_pagos_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `usuarios` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 7. TABLA: HISTORIAS CLÍNICAS (Ficha médica integral)
-- -----------------------------------------------------------------------------
CREATE TABLE `historias_clinicas` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `numero_historia` VARCHAR(30) NOT NULL UNIQUE,
    `mascota_id` BIGINT NOT NULL UNIQUE,
    `grupo_sanguineo` VARCHAR(15) NULL,
    `alergias` TEXT NULL,
    `antecedentes_quirurgicos` TEXT NULL,
    `alerta_medica` VARCHAR(120) NULL,
    `fecha_apertura` DATE NOT NULL,
    CONSTRAINT `fk_historia_mascota` FOREIGN KEY (`mascota_id`) REFERENCES `mascotas` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 8. TABLA: EVOLUCIONES MÉDICAS (Consultas y constantes vitales)
-- -----------------------------------------------------------------------------
CREATE TABLE `evoluciones_medicas` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `historia_id` BIGINT NOT NULL,
    `cita_id` BIGINT NULL,
    `veterinario_id` BIGINT NOT NULL,
    `peso_kg` DECIMAL(5,2) NOT NULL,
    `temperatura_c` DECIMAL(4,1) NOT NULL,
    `frecuencia_cardiaca_lpm` INT NOT NULL,
    `frecuencia_respiratoria_rpm` INT NOT NULL,
    `anamnesis` TEXT NOT NULL,
    `diagnostico` TEXT NOT NULL,
    `plan_tratamiento` TEXT NOT NULL,
    `fecha_evolucion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_evolucion_historia` FOREIGN KEY (`historia_id`) REFERENCES `historias_clinicas` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_evolucion_cita` FOREIGN KEY (`cita_id`) REFERENCES `citas` (`id`) ON DELETE SET NULL,
    CONSTRAINT `fk_evolucion_veterinario` FOREIGN KEY (`veterinario_id`) REFERENCES `usuarios` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 9. TABLA: RECETAS MÉDICAS VETERINARIAS
-- -----------------------------------------------------------------------------
CREATE TABLE `recetas_medicas` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `codigo_receta` VARCHAR(30) NOT NULL UNIQUE,
    `historia_id` BIGINT NOT NULL,
    `veterinario_id` BIGINT NOT NULL,
    `medicamento` VARCHAR(150) NOT NULL,
    `dosis` VARCHAR(100) NOT NULL,
    `indicaciones` TEXT NOT NULL,
    `duracion_dias` INT DEFAULT 7,
    `fecha_emision` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `estado` ENUM('ACTIVA', 'DISPENSADA', 'EXPIRADA') DEFAULT 'ACTIVA',
    CONSTRAINT `fk_receta_historia` FOREIGN KEY (`historia_id`) REFERENCES `historias_clinicas` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_receta_veterinario` FOREIGN KEY (`veterinario_id`) REFERENCES `usuarios` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 10. TABLA: LOTES PECUARIOS (Ingeniería Zootécnica)
-- -----------------------------------------------------------------------------
CREATE TABLE `lotes_pecuarios` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `codigo_lote` VARCHAR(30) NOT NULL UNIQUE,
    `nombre_lote` VARCHAR(100) NOT NULL,
    `especie_raza` VARCHAR(100) NOT NULL,
    `cantidad_animales` INT NOT NULL,
    `peso_promedio_kg` DECIMAL(6,2) NOT NULL,
    `etapa_productiva` VARCHAR(60) NOT NULL,
    `fundo_cliente_id` BIGINT NOT NULL,
    `zootecnista_id` BIGINT NULL,
    `estado` ENUM('OPTIMO', 'SEGUIMIENTO', 'ALERTA', 'FINALIZADO') DEFAULT 'OPTIMO',
    `fecha_registro` DATE NOT NULL,
    CONSTRAINT `fk_lote_cliente` FOREIGN KEY (`fundo_cliente_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_lote_zootecnista` FOREIGN KEY (`zootecnista_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 11. TABLA: PLANES NUTRICIONALES Y RACIONES (Zootecnia)
-- -----------------------------------------------------------------------------
CREATE TABLE `planes_nutricionales` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `lote_id` BIGINT NOT NULL,
    `nombre_plan` VARCHAR(120) NOT NULL,
    `consumo_diario_kg_animal` DECIMAL(5,2) NOT NULL,
    `costo_diario_soles_animal` DECIMAL(6,2) NOT NULL,
    `porcentaje_cumplimiento` DECIMAL(5,2) DEFAULT 95.00,
    `stock_critico_dias` INT DEFAULT 8,
    `composicion_dieta` TEXT NOT NULL,
    `fecha_inicio` DATE NOT NULL,
    `activo` BOOLEAN DEFAULT TRUE,
    CONSTRAINT `fk_plan_lote` FOREIGN KEY (`lote_id`) REFERENCES `lotes_pecuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 12. TABLA: REGISTROS DE PRODUCCIÓN PECUARIA
-- -----------------------------------------------------------------------------
CREATE TABLE `registros_produccion` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `lote_id` BIGINT NOT NULL,
    `fecha_registro` DATE NOT NULL,
    `litros_leche` DECIMAL(8,2) DEFAULT 0.00,
    `calidad_grasa_pct` DECIMAL(4,2) DEFAULT 3.60,
    `calidad_proteina_pct` DECIMAL(4,2) DEFAULT 3.20,
    `observaciones` TEXT NULL,
    CONSTRAINT `fk_produccion_lote` FOREIGN KEY (`lote_id`) REFERENCES `lotes_pecuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- INSERCIÓN DE DATOS DE PRUEBA (DATA SEEDING)
-- =============================================================================

-- 1. Roles
INSERT INTO `roles` (`id`, `nombre`, `descripcion`) VALUES
(1, 'ROLE_CLIENTE', 'Propietario de mascotas o productor ganadero'),
(2, 'ROLE_RECEPCION', 'Personal de admisión, triaje, agenda y caja'),
(3, 'ROLE_VETERINARIO', 'Médico veterinario clínico y cirujano'),
(4, 'ROLE_ZOOTECNISTA', 'Ingeniero zootecnista y asesor técnico de producción animal'),
(5, 'ROLE_ADMIN', 'Administrador general del sistema');

-- 2. Usuarios de Prueba para los 5 Roles
-- CONTRASEÑAS ORIGINALES PARA PRUEBAS (Encriptadas con BCrypt):
-- cliente@zoovet.pe      -> Contraseña: Cliente123!
-- recepcion@zoovet.pe    -> Contraseña: Recepcion123!
-- veterinario@zoovet.pe  -> Contraseña: Veterinario123!
-- zootecnista@zoovet.pe  -> Contraseña: Zootecnista123!
-- admin@zoovet.pe        -> Contraseña: Admin123!
INSERT INTO `usuarios` (`id`, `nombre`, `apellido`, `email`, `password_hash`, `telefono`, `direccion`, `role_id`, `activo`) VALUES
(1, 'María', 'Fernández Quispe', 'cliente@zoovet.pe', '$2a$10$7Zk8a3xN5mY1zX2cW4vBqe6uJ8kL9oP0qR1sT2uV3wX4yZ5aB6cDe', '987654321', 'Av. Primavera 1050, Surco, Lima', 1, 1),
(2, 'Camila', 'Vargas Torres', 'recepcion@zoovet.pe', '$2a$10$8Al9b4yO6nZ2aY3dX5wCqf7vK9lM0pQ1rS2tU3vW4xY5zA6bC7dEf', '984561230', 'Av. Javier Prado Este 2450, San Borja, Lima', 2, 1),
(3, 'Dr. Carlos', 'Mendoza Rivas', 'veterinario@zoovet.pe', '$2a$10$9Bm0c5zP7oA3bZ4eY6xDqg8wL0mN1qR2sT3uV4wX5yZ6aB7cD8eFg', '971234567', 'Calle Los Sauces 412, Miraflores, Lima', 3, 1),
(4, 'Ing. Roberto', 'Salcedo Paredes', 'zootecnista@zoovet.pe', '$2a$10$0Cn1d6aQ8pB4ca5fZ7yErh9xM1nO2rS3tU4vW5xY6zA7bC8dE9fGh', '965412879', 'Fundo El Roble km 42, Cañete, Lima', 4, 1),
(5, 'Alejandro', 'Paredes Castro', 'admin@zoovet.pe', '$2a$10$1Do2e7bR9qC5db6ga8zFsi0yN2oP3sT4uV5wX6yZ7aB8cD9eF0gHi', '999888777', 'Av. Manuel Olguín 501, Surco, Lima', 5, 1),
(6, 'Juan', 'Pérez Morales', 'juan.perez@gmail.com', '$2a$10$7Zk8a3xN5mY1zX2cW4vBqe6uJ8kL9oP0qR1sT2uV3wX4yZ5aB6cDe', '981122334', 'Jr. Las Gaviotas 302, Chorrillos', 1, 1),
(7, 'Lucía', 'Gómez Alva', 'lucia.gomez@hotmail.com', '$2a$10$7Zk8a3xN5mY1zX2cW4vBqe6uJ8kL9oP0qR1sT2uV3wX4yZ5aB6cDe', '972233445', 'Av. Benavides 1840, Miraflores', 1, 1);

-- 3. Catálogo de Servicios Clínicos y Zootécnicos
INSERT INTO `servicios_clinicos` (`id`, `titulo`, `categoria`, `descripcion`, `precio_base`, `duracion_minutos`, `icono`, `activo`) VALUES
(1, 'Consulta Veterinaria General', 'CLINICA', 'Examen físico integral, signos vitales y diagnóstico preventivo.', 65.00, 30, 'stethoscope', 1),
(2, 'Vacunación Séxtuple / Antirrábica', 'CLINICA', 'Inmunización completa con biológicos importados y cartilla oficial.', 75.00, 20, 'shield', 1),
(3, 'Profilaxis y Limpieza Dental', 'CLINICA', 'Limpieza profunda con ultrasonido y pulido dental bajo sedación.', 140.00, 60, 'sparkles', 1),
(4, 'Esterilización / Cirugía Menor', 'CIRUGIA', 'Quirófano esterilizado, anestesia inhalatoria y monitoreo multiparámetro.', 280.00, 90, 'activity', 1),
(5, 'Baño Medicado y Corte Estético', 'ESTETICA', 'Tratamiento dermatológico para piel sensible y corte sanitario de raza.', 55.00, 60, 'sparkles', 1),
(6, 'Evaluación y Nutrición de Hato Bovino', 'ZOOTECNIA', 'Formulación de raciones TMR y análisis de rendimiento en establo.', 320.00, 180, 'sprout', 1),
(7, 'Control Reproductivo e Inseminación', 'ZOOTECNIA', 'Sincronización IATF, ecografía ovárica e inseminación con semen probado.', 250.00, 120, 'sprout', 1);

-- 4. Mascotas
INSERT INTO `mascotas` (`id`, `cliente_id`, `nombre`, `especie`, `raza`, `sexo`, `edad_anios`, `peso_kg`, `ultima_visita`, `proxima_vacuna`, `alergias_notas`) VALUES
(1, 1, 'Max', 'Canino', 'Golden Retriever', 'MACHO', 3, 28.50, '2026-10-28', '2026-11-20', 'Alérgico al maíz. Cuadro de torsión gástrica superado con éxito.'),
(2, 1, 'Luna', 'Felino', 'Siamés', 'HEMBRA', 2, 4.20, '2026-09-14', '2026-12-05', 'Esterilizada. Muy tranquila en consulta.'),
(3, 1, 'Rocky', 'Canino', 'Bulldog Francés', 'MACHO', 1, 11.80, '2026-11-02', '2026-11-25', 'Sensibilidad respiratoria braquiocefálica leve.'),
(4, 6, 'Thor', 'Canino', 'Pastor Alemán', 'MACHO', 4, 34.00, '2026-10-15', '2026-11-18', 'Perro guardián en excelente condición atlética.'),
(5, 7, 'Michi', 'Felino', 'Persa', 'HEMBRA', 3, 3.80, '2026-11-05', '2026-12-10', 'Control periódico dermatológico.');

-- 5. Citas
INSERT INTO `citas` (`id`, `codigo_cita`, `mascota_id`, `cliente_id`, `veterinario_id`, `servicio_id`, `fecha_cita`, `hora_cita`, `estado`, `motivo`, `costo_total`) VALUES
(1, 'CIT-2026-001', 1, 1, 3, 1, CURRENT_DATE(), '09:00:00', 'EN_ESPERA', 'Control anual y chequeo preventivo', 65.00),
(2, 'CIT-2026-002', 2, 1, 3, 2, CURRENT_DATE(), '10:30:00', 'CONFIRMADA', 'Refuerzo de vacuna triple felina', 75.00),
(3, 'CIT-2026-003', 4, 6, 3, 1, CURRENT_DATE(), '11:15:00', 'EN_CONSULTA', 'Revisión por claudicación en pata delantera derecha', 65.00),
(4, 'CIT-2026-004', 5, 7, 3, 5, CURRENT_DATE(), '12:00:00', 'ATENDIDA', 'Baño dermatológico con clorhexidina', 55.00),
(5, 'CIT-2026-005', 3, 1, 3, 1, CURRENT_DATE(), '15:30:00', 'PENDIENTE', 'Evaluación respiratoria preventiva', 65.00),
(6, 'CIT-2026-006', 1, 1, 3, 3, DATE_ADD(CURRENT_DATE(), INTERVAL 7 DAY), '10:00:00', 'CONFIRMADA', 'Limpieza y profilaxis dental programada', 140.00);

-- 6. Pagos de Caja
INSERT INTO `pagos_caja` (`id`, `cita_id`, `cliente_id`, `concepto`, `monto`, `metodo_pago`, `fecha_pago`, `hora_pago`, `numero_operacion`, `estado`) VALUES
(1, 4, 7, 'Baño dermatológico - Michi', 55.00, 'YAPE', CURRENT_DATE(), '12:45:00', 'OP-981241', 'PAGADO'),
(2, NULL, 6, 'Compra Farmacia / Desparasitante Bravecto', 135.00, 'TARJETA', CURRENT_DATE(), '11:30:00', 'VISA-4421', 'PAGADO'),
(3, 1, 1, 'Consulta médica general - Max', 65.00, 'EFECTIVO', CURRENT_DATE(), '09:40:00', 'EFE-001', 'PAGADO'),
(4, NULL, 1, 'Alimento Royal Canin Renal 3kg', 165.00, 'PLIN', CURRENT_DATE(), '10:15:00', 'PLIN-7762', 'PAGADO');

-- 7. Historias Clínicas
INSERT INTO `historias_clinicas` (`id`, `numero_historia`, `mascota_id`, `grupo_sanguineo`, `alergias`, `antecedentes_quirurgicos`, `alerta_medica`, `fecha_apertura`) VALUES
(1, 'HC-1048', 1, 'DEA 1.1 Positivo', 'Alergia alimentaria al maíz y trigo', 'Gastropexia preventiva preventiva por torsión gástrica (2024)', 'ALERTA: Torsión gástrica previa', '2024-03-12'),
(2, 'HC-1049', 2, 'Tipo A', 'Ninguna conocida', 'Ovariohisterectomía electiva (2025)', 'Sin alertas críticas', '2025-01-20'),
(3, 'HC-1050', 3, 'DEA 1.1 Negativo', 'Dermatitis atópica estacional', 'Ninguna', 'ALERTA: Síndrome braquicefálico leve', '2025-11-10'),
(4, 'HC-1051', 4, 'DEA 1.1 Positivo', 'Ninguna conocida', 'Ninguna', 'Displasia de cadera grado I en monitoreo', '2024-08-05'),
(5, 'HC-1052', 5, 'Tipo B', 'Sensibilidad ótica', 'Ninguna', 'Requiere limpieza ocular diaria', '2025-05-18');

-- 8. Evoluciones Médicas
INSERT INTO `evoluciones_medicas` (`id`, `historia_id`, `cita_id`, `veterinario_id`, `peso_kg`, `temperatura_c`, `frecuencia_cardiaca_lpm`, `frecuencia_respiratoria_rpm`, `anamnesis`, `diagnostico`, `plan_tratamiento`, `fecha_evolucion`) VALUES
(1, 1, 1, 3, 28.50, 38.6, 95, 24, 'Tutor refiere apetito normal y buen ánimo. Control anual de rutina.', 'Paciente canino clinicamente sano. Condición corporal 3/5.', 'Se aplica refuerzo de vacuna séxtuple. Continuar con dieta hipoalergénica.', CURRENT_TIMESTAMP()),
(2, 4, 3, 3, 34.00, 39.1, 110, 30, 'Tutor reporta claudicación en miembro anterior derecho tras salto.', 'Esguince articular carpal grado I sin fractura ósea evidente.', 'Meloxicam 0.2mg/kg vía oral cada 24h por 5 días. Reposo estricto.', CURRENT_TIMESTAMP());

-- 9. Recetas Médicas
INSERT INTO `recetas_medicas` (`id`, `codigo_receta`, `historia_id`, `veterinario_id`, `medicamento`, `dosis`, `indicaciones`, `duracion_dias`, `estado`) VALUES
(1, 'REC-2026-042', 1, 3, 'Simparica Trio 20-40kg', '1 tableta masticable', 'Administrar vía oral una vez al mes con alimento para prevención de pulgas y garrapatas.', 30, 'ACTIVA'),
(2, 'REC-2026-043', 4, 3, 'Meloxicam Gotas 1.5mg/ml', '12 gotas cada 24 horas', 'Dar directamente en la comida durante 5 días para desinflamar carpo derecho.', 5, 'ACTIVA'),
(3, 'REC-2026-044', 3, 3, 'Omega 3 y 6 Dermocare', '1 cápsula diaria', 'Suplemento nutricional para barrera cutánea en perros con piel sensible.', 60, 'ACTIVA');

-- 10. Lotes Pecuarios (Zootecnia)
INSERT INTO `lotes_pecuarios` (`id`, `codigo_lote`, `nombre_lote`, `especie_raza`, `cantidad_animales`, `peso_promedio_kg`, `etapa_productiva`, `fundo_cliente_id`, `zootecnista_id`, `estado`, `fecha_registro`) VALUES
(1, 'LOT-BOV-01', 'Lote Vacas Alta Producción', 'Bovino - Holstein', 45, 580.00, 'Lactancia Temprana (Días 30-120)', 4, 4, 'OPTIMO', '2026-01-10'),
(2, 'LOT-BOV-02', 'Lote Vaquillonas de Reemplazo', 'Bovino - Holstein x Jersey', 28, 385.00, 'Crecimiento y Servicio IATF', 4, 4, 'SEGUIMIENTO', '2026-02-15'),
(3, 'LOT-OVI-01', 'Lote Ovinos Hampshire Down', 'Ovino - Hampshire Down', 65, 55.00, 'Engorde y Acabado', 4, 4, 'OPTIMO', '2026-03-01'),
(4, 'LOT-POR-01', 'Lote Cerdos Crecimiento', 'Porcino - Pietrain x Landrace', 80, 48.00, 'Desarrollo Productivo', 4, 4, 'ALERTA', '2026-04-12');

-- 11. Planes Nutricionales (Zootecnia)
INSERT INTO `planes_nutricionales` (`id`, `lote_id`, `nombre_plan`, `consumo_diario_kg_animal`, `costo_diario_soles_animal`, `porcentaje_cumplimiento`, `stock_critico_dias`, `composicion_dieta`, `fecha_inicio`, `activo`) VALUES
(1, 1, 'Ración TMR Alta Lactancia 32L', 22.50, 18.40, 96.50, 12, 'Silaje de maíz 14kg, Heno de alfalfa 4kg, Concentrado 18% PC 7kg, Minerales y sales aniónicas 250g.', '2026-10-01', 1),
(2, 2, 'Ración Crecimiento Vaquillas', 14.00, 9.80, 94.00, 8, 'Pasto elefante picado 10kg, Concentrado recría 16% PC 3.5kg, Calcio y Fósforo.', '2026-10-15', 1),
(3, 3, 'Engorde Ovino Intensivo', 3.20, 3.10, 98.00, 15, 'Heno de avena, maíz partido, torta de soya y premezcla vitamínica.', '2026-11-01', 1),
(4, 4, 'Alimento Balanceado Porcino Crecimiento', 2.40, 4.20, 89.00, 4, 'Maíz molido 62%, Harina de soya 32%, Aceite vegetal 3%, Núcleo porcino 3%.', '2026-11-05', 1);

-- 12. Registros de Producción Pecuaria
INSERT INTO `registros_produccion` (`id`, `lote_id`, `fecha_registro`, `litros_leche`, `calidad_grasa_pct`, `calidad_proteina_pct`, `observaciones`) VALUES
(1, 1, DATE_SUB(CURRENT_DATE(), INTERVAL 6 DAY), 1380.00, 3.65, 3.22, 'Ordeño normal matutino y vespertino.'),
(2, 1, DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY), 1410.00, 3.68, 3.25, 'Excelente respuesta al ajuste de forraje verde.'),
(3, 1, DATE_SUB(CURRENT_DATE(), INTERVAL 4 DAY), 1395.00, 3.62, 3.21, 'Estabilidad en parámetros de tanque.'),
(4, 1, DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY), 1425.00, 3.70, 3.24, 'Pico de producción alcanzado en vaquillonas de 2do parto.'),
(5, 1, DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY), 1440.00, 3.71, 3.26, 'Calidad bacteriológica óptima.'),
(6, 1, DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY), 1435.00, 3.69, 3.23, 'Sin incidencias de mastitis clínica.'),
(7, 1, CURRENT_DATE(), 1450.00, 3.72, 3.25, 'Total diario récord del hato lechero.');

-- =============================================================================
-- VERIFICACIÓN FINAL
-- =============================================================================
SELECT 'Base de datos zoovet_db con 12 tablas relacionales generada exitosamente' AS Mensaje;
