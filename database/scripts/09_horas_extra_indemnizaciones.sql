USE rrhh_db;

CREATE TABLE IF NOT EXISTS horas_extra (
  id_hora_extra INT AUTO_INCREMENT PRIMARY KEY,
  id_colaborador INT NOT NULL,
  periodo VARCHAR(100) NOT NULL,
  horas DECIMAL(10,2) NOT NULL,
  valor_hora DECIMAL(10,2) NOT NULL,
  monto_total DECIMAL(10,2) NOT NULL,
  descripcion VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_colaborador) REFERENCES colaboradores(id_colaborador)
);

CREATE TABLE IF NOT EXISTS indemnizaciones (
  id_indemnizacion INT AUTO_INCREMENT PRIMARY KEY,
  id_colaborador INT NOT NULL,
  fecha_calculo DATE NOT NULL,
  salario_base DECIMAL(10,2) NOT NULL,
  anios_laborados DECIMAL(10,2) NOT NULL,
  monto_indemnizacion DECIMAL(10,2) NOT NULL,
  motivo VARCHAR(255),
  estado VARCHAR(20) DEFAULT 'PENDIENTE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_colaborador) REFERENCES colaboradores(id_colaborador)
);
