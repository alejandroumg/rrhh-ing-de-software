USE rrhh_db;

DELETE i1
FROM indemnizaciones i1
INNER JOIN indemnizaciones i2
  ON i1.id_colaborador = i2.id_colaborador
  AND i1.id_indemnizacion > i2.id_indemnizacion;

ALTER TABLE indemnizaciones
ADD UNIQUE KEY uq_indemnizacion_colaborador (id_colaborador);
