# Guía rápida de defensa - RRHH Pro

## 1. Presentación inicial

RRHH Pro es un sistema web para la gestión de Recursos Humanos.  
El objetivo es reemplazar procesos manuales por un sistema que permita administrar colaboradores, nómina, prestaciones, indicadores, reportes y auditoría.

## 2. Tecnologías utilizadas

- React + Vite para el frontend
- Node.js + Express para el backend
- MySQL 8 en Docker para la base de datos
- Arquitectura MVC
- Docker Compose para levantar la base de datos

## 3. Flujo de demostración

### Paso 1: Dashboard

Mostrar el resumen general del sistema:

- Total de colaboradores
- Nómina mensual
- Bajas del mes
- Productividad
- Últimos colaboradores
- Distribución por departamento

Ruta:

http://localhost:5173/dashboard

### Paso 2: Colaboradores

Mostrar la tabla de colaboradores.

Acciones a demostrar:

- Ver colaboradores registrados
- Crear un nuevo colaborador
- Dar de baja un colaborador

Ruta:

http://localhost:5173/colaboradores

### Paso 3: Nómina

Mostrar que existen tres tipos de nómina:

- Mensual
- Quincenal
- Semanal

Acciones a demostrar:

- Cambiar entre pestañas
- Procesar una nómina
- Mostrar salario base, bonificación, IGSS, ISR, neto y estado

Ruta:

http://localhost:5173/nomina

### Paso 4: Prestaciones

Mostrar las prestaciones laborales registradas:

- Bono 14
- Aguinaldo
- Vacaciones
- Indemnización

Ruta:

http://localhost:5173/prestaciones

### Paso 5: Indicadores

Mostrar indicadores de productividad:

- Productividad general
- Tasa de rotación
- Ausentismo
- Productividad por área
- KPIs clave

Ruta:

http://localhost:5173/indicadores

### Paso 6: Reportes

Mostrar resumen general:

- Colaboradores activos e inactivos
- Resumen de nómina
- Estado de pagos
- Prestaciones activas

Ruta:

http://localhost:5173/reportes

### Paso 7: Módulo administrativo

Mostrar usuarios del sistema y creación de usuarios.

Roles:

- ADMIN
- RRHH
- CONSULTA

Ruta:

http://localhost:5173/admin

### Paso 8: Auditoría

Mostrar que el sistema registra cambios de estado de colaboradores usando un trigger SQL.

Ruta:

http://localhost:5173/auditoria

## 4. Elementos de base de datos a mencionar

El sistema cumple con:

- Tablas relacionales
- Procedimientos almacenados
- Función SQL
- Trigger

Elementos principales:

- sp_resumen_colaboradores
- sp_generar_nomina_basica
- fn_calcular_igss
- trg_auditoria_baja_colaborador

## 5. Comandos para ejecutar la demo

Levantar base de datos:

docker compose up -d

Ejecutar sistema:

npm run dev

Frontend:

http://localhost:5173

Backend:

http://localhost:3000/api/health

Adminer:

http://localhost:8081

## 6. Cierre de presentación

Con este sistema se automatizan procesos que antes se realizaban manualmente, reduciendo errores, centralizando la información y facilitando la gestión administrativa del área de Recursos Humanos.

## 7. Login del sistema

Antes de ingresar al sistema se muestra una pantalla de inicio de sesión.

Credenciales de demostración:

Correo: admin@rrhh.com  
Contraseña: admin123

Después del inicio de sesión, el sistema redirige al dashboard principal. También se puede cerrar sesión desde el menú lateral.
