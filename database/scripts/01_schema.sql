CREATE DATABASE IF NOT EXISTS rrhh_db;
USE rrhh_db;

CREATE TABLE IF NOT EXISTS departamentos (
  id_departamento INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  estado TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS puestos (
  id_puesto INT AUTO_INCREMENT PRIMARY KEY,
  id_departamento INT NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  salario_base DECIMAL(10,2) NOT NULL,
  estado TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_departamento) REFERENCES departamentos(id_departamento)
);

CREATE TABLE IF NOT EXISTS colaboradores (
  id_colaborador INT AUTO_INCREMENT PRIMARY KEY,
  codigo_empleado VARCHAR(20) UNIQUE NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  dpi VARCHAR(20) UNIQUE,
  nit VARCHAR(20),
  telefono VARCHAR(20),
  correo VARCHAR(100),
  direccion VARCHAR(255),
  fecha_nacimiento DATE,
  fecha_ingreso DATE NOT NULL,
  estado ENUM('ACTIVO','INACTIVO') DEFAULT 'ACTIVO',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contratos (
  id_contrato INT AUTO_INCREMENT PRIMARY KEY,
  id_colaborador INT NOT NULL,
  id_puesto INT NOT NULL,
  tipo_contrato ENUM('INDEFINIDO','TEMPORAL','POR_OBRA') NOT NULL,
  tipo_nomina ENUM('MENSUAL','QUINCENAL','SEMANAL') NOT NULL,
  salario_base DECIMAL(10,2) NOT NULL,
  bonificacion DECIMAL(10,2) DEFAULT 250.00,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NULL,
  estado TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_colaborador) REFERENCES colaboradores(id_colaborador),
  FOREIGN KEY (id_puesto) REFERENCES puestos(id_puesto)
);

CREATE TABLE IF NOT EXISTS nominas (
  id_nomina INT AUTO_INCREMENT PRIMARY KEY,
  tipo_nomina ENUM('MENSUAL','QUINCENAL','SEMANAL') NOT NULL,
  periodo VARCHAR(50) NOT NULL,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  estado ENUM('PENDIENTE','PROCESADA','PAGADA') DEFAULT 'PENDIENTE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS nomina_detalle (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_nomina INT NOT NULL,
  id_colaborador INT NOT NULL,
  salario_base DECIMAL(10,2) NOT NULL,
  bonificacion DECIMAL(10,2) DEFAULT 0.00,
  igss DECIMAL(10,2) DEFAULT 0.00,
  isr DECIMAL(10,2) DEFAULT 0.00,
  otros_descuentos DECIMAL(10,2) DEFAULT 0.00,
  neto_pagar DECIMAL(10,2) NOT NULL,
  estado ENUM('PENDIENTE','PAGADO') DEFAULT 'PENDIENTE',
  FOREIGN KEY (id_nomina) REFERENCES nominas(id_nomina),
  FOREIGN KEY (id_colaborador) REFERENCES colaboradores(id_colaborador)
);

CREATE TABLE IF NOT EXISTS prestaciones (
  id_prestacion INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  porcentaje DECIMAL(5,2) DEFAULT 0.00,
  estado TINYINT DEFAULT 1
);

CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('ADMIN','RRHH','CONSULTA') DEFAULT 'CONSULTA',
  estado TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
