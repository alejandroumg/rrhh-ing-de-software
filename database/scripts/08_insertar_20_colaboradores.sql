USE rrhh_db;

INSERT INTO colaboradores
(codigo_empleado, nombres, apellidos, dpi, nit, telefono, correo, direccion, fecha_nacimiento, fecha_ingreso, estado)
VALUES
('EMP-0101', 'Andrea', 'Morales', '3001000000101', '9010101-1', '5010-0101', 'andrea.morales@rrhh.com', 'Zona 1, Guatemala', '1995-03-12', '2023-01-15', 'ACTIVO'),
('EMP-0102', 'Roberto', 'Castillo', '3001000000102', '9010102-2', '5010-0102', 'roberto.castillo@rrhh.com', 'Mixco', '1992-07-08', '2023-02-20', 'ACTIVO'),
('EMP-0103', 'Gabriela', 'López', '3001000000103', '9010103-3', '5010-0103', 'gabriela.lopez@rrhh.com', 'Villa Nueva', '1998-11-21', '2023-04-10', 'ACTIVO'),
('EMP-0104', 'Fernando', 'Ramírez', '3001000000104', '9010104-4', '5010-0104', 'fernando.ramirez@rrhh.com', 'Zona 7, Guatemala', '1990-01-30', '2023-06-05', 'ACTIVO'),
('EMP-0105', 'Paola', 'Herrera', '3001000000105', '9010105-5', '5010-0105', 'paola.herrera@rrhh.com', 'San Miguel Petapa', '1996-09-18', '2023-09-12', 'ACTIVO'),

('EMP-0106', 'Kevin', 'Méndez', '3001000000106', '9010106-6', '5010-0106', 'kevin.mendez@rrhh.com', 'Zona 10, Guatemala', '1994-05-25', '2024-01-08', 'ACTIVO'),
('EMP-0107', 'Daniela', 'Pérez', '3001000000107', '9010107-7', '5010-0107', 'daniela.perez@rrhh.com', 'Amatitlán', '1999-12-02', '2024-03-17', 'ACTIVO'),
('EMP-0108', 'Mario', 'Gómez', '3001000000108', '9010108-8', '5010-0108', 'mario.gomez@rrhh.com', 'Chinautla', '1991-06-14', '2024-05-22', 'ACTIVO'),
('EMP-0109', 'Lucía', 'Vargas', '3001000000109', '9010109-9', '5010-0109', 'lucia.vargas@rrhh.com', 'Zona 11, Guatemala', '1997-04-09', '2024-08-03', 'ACTIVO'),
('EMP-0110', 'Esteban', 'Ruiz', '3001000000110', '9010110-0', '5010-0110', 'esteban.ruiz@rrhh.com', 'Villa Canales', '1993-10-16', '2024-11-19', 'ACTIVO'),

('EMP-0111', 'Sofía', 'Reyes', '3001000000111', '9010111-1', '5010-0111', 'sofia.reyes@rrhh.com', 'Zona 5, Guatemala', '1998-02-28', '2025-01-13', 'ACTIVO'),
('EMP-0112', 'Javier', 'Aguilar', '3001000000112', '9010112-2', '5010-0112', 'javier.aguilar@rrhh.com', 'Mixco', '1990-08-07', '2025-02-25', 'ACTIVO'),
('EMP-0113', 'Mariana', 'Cruz', '3001000000113', '9010113-3', '5010-0113', 'mariana.cruz@rrhh.com', 'Zona 12, Guatemala', '1995-12-19', '2025-04-14', 'ACTIVO'),
('EMP-0114', 'Cristian', 'Ortiz', '3001000000114', '9010114-4', '5010-0114', 'cristian.ortiz@rrhh.com', 'San José Pinula', '1994-03-04', '2025-07-09', 'ACTIVO'),
('EMP-0115', 'Valeria', 'Santos', '3001000000115', '9010115-5', '5010-0115', 'valeria.santos@rrhh.com', 'Zona 15, Guatemala', '1997-06-27', '2025-10-21', 'ACTIVO'),

('EMP-0116', 'Héctor', 'Alvarado', '3001000000116', '9010116-6', '5010-0116', 'hector.alvarado@rrhh.com', 'Zona 18, Guatemala', '1992-09-11', '2026-01-06', 'ACTIVO'),
('EMP-0117', 'Camila', 'Flores', '3001000000117', '9010117-7', '5010-0117', 'camila.flores@rrhh.com', 'Antigua Guatemala', '1999-01-23', '2026-02-18', 'ACTIVO'),
('EMP-0118', 'Luis', 'Navarro', '3001000000118', '9010118-8', '5010-0118', 'luis.navarro@rrhh.com', 'Zona 4, Guatemala', '1991-11-05', '2026-03-27', 'ACTIVO'),
('EMP-0119', 'Natalia', 'Escobar', '3001000000119', '9010119-9', '5010-0119', 'natalia.escobar@rrhh.com', 'Carretera a El Salvador', '1996-05-13', '2026-04-16', 'ACTIVO'),
('EMP-0120', 'Diego', 'Molina', '3001000000120', '9010120-0', '5010-0120', 'diego.molina@rrhh.com', 'Zona 16, Guatemala', '1993-07-30', '2026-05-02', 'ACTIVO');

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 1, 'INDEFINIDO', 'MENSUAL', 9200.00, 500.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0101';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 2, 'INDEFINIDO', 'QUINCENAL', 5600.00, 350.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0102';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 3, 'INDEFINIDO', 'MENSUAL', 8700.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0103';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 4, 'TEMPORAL', 'SEMANAL', 4300.00, 200.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0104';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 5, 'INDEFINIDO', 'MENSUAL', 6900.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0105';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 1, 'INDEFINIDO', 'MENSUAL', 9800.00, 600.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0106';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 2, 'INDEFINIDO', 'QUINCENAL', 6100.00, 400.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0107';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 4, 'INDEFINIDO', 'MENSUAL', 7600.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0108';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 3, 'INDEFINIDO', 'MENSUAL', 8400.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0109';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 5, 'TEMPORAL', 'SEMANAL', 3900.00, 150.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0110';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 2, 'INDEFINIDO', 'QUINCENAL', 5800.00, 300.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0111';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 1, 'INDEFINIDO', 'MENSUAL', 10500.00, 700.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0112';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 3, 'INDEFINIDO', 'MENSUAL', 9100.00, 300.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0113';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 4, 'INDEFINIDO', 'SEMANAL', 5200.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0114';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 5, 'INDEFINIDO', 'QUINCENAL', 6700.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0115';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 1, 'INDEFINIDO', 'MENSUAL', 11200.00, 750.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0116';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 2, 'INDEFINIDO', 'QUINCENAL', 6250.00, 350.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0117';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 4, 'INDEFINIDO', 'MENSUAL', 7800.00, 250.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0118';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 3, 'INDEFINIDO', 'MENSUAL', 9500.00, 400.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0119';

INSERT INTO contratos
(id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
SELECT id_colaborador, 5, 'TEMPORAL', 'SEMANAL', 4500.00, 200.00, fecha_ingreso FROM colaboradores WHERE codigo_empleado = 'EMP-0120';
