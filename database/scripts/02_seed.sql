USE rrhh_db;

INSERT INTO departamentos (nombre, descripcion) VALUES
('Operaciones', 'Área de operaciones generales'),
('Ventas', 'Área comercial y atención a clientes'),
('Finanzas', 'Área contable y financiera'),
('TI', 'Área de tecnología'),
('RRHH', 'Área de recursos humanos');

INSERT INTO puestos (id_departamento, nombre, salario_base) VALUES
(1, 'Supervisor de operaciones', 9100.00),
(2, 'Vendedor', 5200.00),
(3, 'Contadora', 8500.00),
(4, 'Técnico TI', 7200.00),
(5, 'Analista RRHH', 6800.00);

INSERT INTO colaboradores 
(codigo_empleado, nombres, apellidos, dpi, nit, telefono, correo, direccion, fecha_nacimiento, fecha_ingreso, estado)
VALUES
('EMP-0001', 'Ana', 'Lima', '1234567890101', '1234567-8', '5551-0001', 'ana.lima@rrhh.com', 'Ciudad de Guatemala', '1995-04-12', '2024-01-10', 'ACTIVO'),
('EMP-0002', 'Carlos', 'Mejía', '1234567890102', '1234567-9', '5551-0002', 'carlos.mejia@rrhh.com', 'Mixco', '1998-07-20', '2024-02-15', 'ACTIVO'),
('EMP-0003', 'Diana', 'García', '1234567890103', '1234567-1', '5551-0003', 'diana.garcia@rrhh.com', 'Villa Nueva', '1996-11-05', '2024-03-01', 'ACTIVO'),
('EMP-0004', 'Juan', 'Herrera', '1234567890104', '1234567-2', '5551-0004', 'juan.herrera@rrhh.com', 'Zona 7', '1994-02-18', '2023-12-05', 'ACTIVO'),
('EMP-0005', 'María', 'Vásquez', '1234567890105', '1234567-3', '5551-0005', 'maria.vasquez@rrhh.com', 'Zona 10', '1993-09-14', '2023-10-20', 'ACTIVO');

INSERT INTO contratos 
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
VALUES
(1, 3, 'INDEFINIDO', 'MENSUAL', 8500.00, 250.00, '2024-01-10'),
(2, 2, 'INDEFINIDO', 'MENSUAL', 5200.00, 800.00, '2024-02-15'),
(3, 5, 'INDEFINIDO', 'MENSUAL', 6800.00, 250.00, '2024-03-01'),
(4, 4, 'INDEFINIDO', 'MENSUAL', 7200.00, 250.00, '2023-12-05'),
(5, 1, 'INDEFINIDO', 'MENSUAL', 9100.00, 500.00, '2023-10-20');

INSERT INTO prestaciones (nombre, descripcion, porcentaje) VALUES
('Bono 14', 'Prestación anual equivalente a un salario mensual', 8.33),
('Aguinaldo', 'Prestación anual equivalente a un salario mensual', 8.33),
('Vacaciones', 'Derecho anual de descanso remunerado', 4.17),
('Indemnización', 'Compensación por tiempo laborado', 8.33);

INSERT INTO nominas (tipo_nomina, periodo, fecha_inicio, fecha_fin, estado)
VALUES ('MENSUAL', 'Mayo 2026', '2026-05-01', '2026-05-31', 'PROCESADA');

INSERT INTO nomina_detalle 
(id_nomina, id_colaborador, salario_base, bonificacion, igss, isr, otros_descuentos, neto_pagar, estado)
VALUES
(1, 1, 8500.00, 250.00, 595.00, 120.00, 0.00, 8035.00, 'PAGADO'),
(1, 2, 5200.00, 800.00, 420.00, 0.00, 0.00, 5580.00, 'PAGADO'),
(1, 3, 6800.00, 250.00, 495.00, 85.00, 0.00, 6470.00, 'PENDIENTE'),
(1, 4, 7200.00, 250.00, 525.00, 95.00, 0.00, 6830.00, 'PAGADO'),
(1, 5, 9100.00, 500.00, 665.00, 180.00, 0.00, 8755.00, 'PENDIENTE');
