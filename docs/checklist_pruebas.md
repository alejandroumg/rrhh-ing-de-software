# Checklist de pruebas - RRHH Pro

## 1. Dashboard

- [ ] Carga el resumen general del sistema.
- [ ] Muestra total de colaboradores.
- [ ] Muestra colaboradores activos.
- [ ] Muestra bajas registradas.
- [ ] Muestra nómina mensual.
- [ ] Muestra pagos pendientes.
- [ ] Muestra últimos colaboradores.

## 2. Colaboradores

- [ ] Lista colaboradores registrados.
- [ ] Permite buscar por nombre, código o correo.
- [ ] Permite filtrar por estado: activo/inactivo.
- [ ] Permite crear un nuevo colaborador.
- [ ] Permite dar de baja un colaborador.
- [ ] Actualiza el estado del colaborador después de la baja.

## 3. Nómina

- [ ] Muestra nómina mensual.
- [ ] Muestra nómina quincenal.
- [ ] Muestra nómina semanal.
- [ ] Permite procesar nómina mensual.
- [ ] Permite procesar nómina quincenal.
- [ ] Permite procesar nómina semanal.
- [ ] Filtra por departamento.
- [ ] Permite buscar colaborador.
- [ ] Exporta nómina en archivo CSV.

## 4. Prestaciones

- [ ] Lista prestaciones laborales.
- [ ] Muestra porcentaje de cada prestación.
- [ ] Muestra estado activo/inactivo.

## 5. Indicadores

- [ ] Muestra productividad general.
- [ ] Muestra tasa de rotación.
- [ ] Muestra ausentismo.
- [ ] Muestra productividad por área.
- [ ] Muestra KPIs clave.

## 6. Reportes

- [ ] Muestra resumen de colaboradores.
- [ ] Muestra resumen de nómina.
- [ ] Muestra estado de pagos.
- [ ] Muestra prestaciones activas.
- [ ] Exporta reporte general en archivo CSV.

## 7. Módulo administrativo

- [ ] Lista usuarios del sistema.
- [ ] Permite crear usuarios.
- [ ] Permite asignar rol ADMIN, RRHH o CONSULTA.
- [ ] Guarda contraseña cifrada.

## 8. Auditoría

- [ ] Registra cambios de estado de colaboradores.
- [ ] Muestra estado anterior.
- [ ] Muestra estado nuevo.
- [ ] Muestra fecha de cambio.
- [ ] El registro se genera mediante trigger SQL.

## 9. Base de datos

- [ ] Existen tablas relacionales.
- [ ] Existe procedimiento sp_resumen_colaboradores.
- [ ] Existe procedimiento sp_generar_nomina_basica.
- [ ] Existe función fn_calcular_igss.
- [ ] Existe trigger trg_auditoria_baja_colaborador.

## 10. Responsive

- [ ] El sistema se adapta a pantalla de escritorio.
- [ ] El sistema se adapta a pantalla pequeña.
- [ ] Las tablas permiten desplazamiento horizontal.
- [ ] El menú lateral se adapta correctamente.

## 11. Prestaciones - mantenimiento

- [ ] Permite crear una nueva prestación.
- [ ] La nueva prestación aparece automáticamente en la tabla.
- [ ] Permite desactivar una prestación.
- [ ] Permite activar una prestación.
- [ ] Actualiza el contador de prestaciones activas.

## 12. Login

- [ ] Muestra pantalla de inicio de sesión.
- [ ] Permite ingresar con usuario administrador.
- [ ] Redirige al dashboard después del login.
- [ ] Protege las rutas del frontend si no hay sesión.
- [ ] Permite cerrar sesión.
- [ ] El usuario admin usa contraseña cifrada en base de datos.
