# Sistema de Gestión de Recursos Humanos - RRHH Pro

Sistema web para la gestión básica de Recursos Humanos, desarrollado como proyecto universitario de Ingeniería de Software.

## Tecnologías utilizadas

- Frontend: React + Vite
- Backend: Node.js + Express
- Base de datos: MySQL 8 en Docker
- Arquitectura: MVC
- Contenedores: Docker Compose

## Módulos del sistema

- Dashboard general
- Gestión de colaboradores
- Alta de colaboradores
- Baja de colaboradores
- Gestión de nómina mensual, quincenal y semanal
- Gestión de prestaciones
- Indicadores de productividad
- Reportes
- Módulo administrativo
- Auditoría del sistema

## Base de datos

La base de datos incluye:

- Tablas relacionales
- Procedimientos almacenados
- Función SQL
- Trigger de auditoría

Elementos principales:

- sp_resumen_colaboradores
- sp_generar_nomina_basica
- fn_calcular_igss
- trg_auditoria_baja_colaborador

## Cómo ejecutar el proyecto

1. Levantar base de datos:

docker compose up -d

2. Instalar dependencias:

npm install
npm --prefix backend install
npm --prefix frontend install

3. Crear archivos de entorno:

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

4. Ejecutar sistema completo:

npm run dev

## URLs principales

Frontend:

http://localhost:5173

Backend:

http://localhost:3000/api/health

Adminer:

http://localhost:8081

## Credenciales de base de datos

Servidor:

mysql_rrhh

Usuario:

rrhh_user

Contraseña:

rrhh_pass

Base de datos:

rrhh_db

## Descripción general

RRHH Pro permite administrar colaboradores, registrar altas y bajas, procesar nóminas por tipo de pago, consultar prestaciones laborales, visualizar indicadores de productividad, generar reportes administrativos y revisar auditorías generadas mediante triggers de base de datos.

## Autor

Proyecto desarrollado para el curso de Ingeniería de Software.
