USE rrhh_db;

CREATE TABLE IF NOT EXISTS auditoria_colaboradores (
  id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
  id_colaborador INT NOT NULL,
  estado_anterior VARCHAR(20),
  estado_nuevo VARCHAR(20),
  accion VARCHAR(100),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP FUNCTION IF EXISTS fn_calcular_igss;
DROP PROCEDURE IF EXISTS sp_generar_nomina_basica;
DROP PROCEDURE IF EXISTS sp_resumen_colaboradores;
DROP TRIGGER IF EXISTS trg_auditoria_baja_colaborador;

DELIMITER $$

CREATE FUNCTION fn_calcular_igss(salario DECIMAL(10,2))
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
  RETURN ROUND(salario * 0.0483, 2);
END$$

CREATE PROCEDURE sp_resumen_colaboradores()
BEGIN
  SELECT
    COUNT(*) AS total_colaboradores,
    SUM(CASE WHEN estado = 'ACTIVO' THEN 1 ELSE 0 END) AS activos,
    SUM(CASE WHEN estado = 'INACTIVO' THEN 1 ELSE 0 END) AS inactivos
  FROM colaboradores;
END$$

CREATE PROCEDURE sp_generar_nomina_basica(
  IN p_tipo_nomina VARCHAR(20),
  IN p_periodo VARCHAR(50),
  IN p_fecha_inicio DATE,
  IN p_fecha_fin DATE
)
BEGIN
  DECLARE v_id_nomina INT;

  INSERT INTO nominas (tipo_nomina, periodo, fecha_inicio, fecha_fin, estado)
  VALUES (p_tipo_nomina, p_periodo, p_fecha_inicio, p_fecha_fin, 'PROCESADA');

  SET v_id_nomina = LAST_INSERT_ID();

  INSERT INTO nomina_detalle (
    id_nomina,
    id_colaborador,
    salario_base,
    bonificacion,
    igss,
    isr,
    otros_descuentos,
    neto_pagar,
    estado
  )
  SELECT
    v_id_nomina,
    c.id_colaborador,
    ct.salario_base,
    ct.bonificacion,
    fn_calcular_igss(ct.salario_base),
    0.00,
    0.00,
    ct.salario_base + ct.bonificacion - fn_calcular_igss(ct.salario_base),
    'PENDIENTE'
  FROM colaboradores c
  INNER JOIN contratos ct ON c.id_colaborador = ct.id_colaborador
  WHERE c.estado = 'ACTIVO'
    AND ct.estado = 1
    AND ct.tipo_nomina = p_tipo_nomina;
END$$

CREATE TRIGGER trg_auditoria_baja_colaborador
AFTER UPDATE ON colaboradores
FOR EACH ROW
BEGIN
  IF OLD.estado <> NEW.estado THEN
    INSERT INTO auditoria_colaboradores (
      id_colaborador,
      estado_anterior,
      estado_nuevo,
      accion
    )
    VALUES (
      NEW.id_colaborador,
      OLD.estado,
      NEW.estado,
      'Cambio de estado de colaborador'
    );
  END IF;
END$$

DELIMITER ;
