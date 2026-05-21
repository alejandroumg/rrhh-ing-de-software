USE rrhh_db;

CREATE TABLE IF NOT EXISTS bajas_colaboradores (
  id_baja INT AUTO_INCREMENT PRIMARY KEY,
  id_colaborador INT NOT NULL,
  fecha_baja DATE NOT NULL,
  motivo VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_colaborador) REFERENCES colaboradores(id_colaborador)
);
