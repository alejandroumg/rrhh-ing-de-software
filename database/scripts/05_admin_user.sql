USE rrhh_db;

INSERT INTO usuarios (nombre, correo, password_hash, rol, estado)
VALUES 
('Administrador RRHH', 'admin@rrhh.com', '$2a$10$demo.hash.temporal', 'ADMIN', 1);
