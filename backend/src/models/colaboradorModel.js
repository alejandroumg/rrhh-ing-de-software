const pool = require('../config/db');

const obtenerColaboradores = async () => {
  const [rows] = await pool.query(`
    SELECT 
      c.id_colaborador,
      c.codigo_empleado,
      c.nombres,
      c.apellidos,
      c.correo,
      c.telefono,
      c.fecha_ingreso,
      c.estado
    FROM colaboradores c
    ORDER BY c.id_colaborador DESC
  `);

  return rows;
};

const crearColaborador = async (data) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [colaboradorResult] = await connection.query(`
      INSERT INTO colaboradores
      (codigo_empleado, nombres, apellidos, dpi, nit, telefono, correo, direccion, fecha_nacimiento, fecha_ingreso, estado)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVO')
    `, [
      data.codigo_empleado,
      data.nombres,
      data.apellidos,
      data.dpi,
      data.nit,
      data.telefono,
      data.correo,
      data.direccion,
      data.fecha_nacimiento,
      data.fecha_ingreso
    ]);

    const idColaborador = colaboradorResult.insertId;

    await connection.query(`
      INSERT INTO contratos
      (id_colaborador, id_puesto, tipo_contrato, tipo_nomina, salario_base, bonificacion, fecha_inicio)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      idColaborador,
      data.id_puesto,
      data.tipo_contrato,
      data.tipo_nomina,
      data.salario_base,
      data.bonificacion,
      data.fecha_ingreso
    ]);

    await connection.commit();

    return {
      id_colaborador: idColaborador,
      message: 'Colaborador creado correctamente'
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

const darBajaColaborador = async (idColaborador, motivo) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(`
      UPDATE colaboradores
      SET estado = 'INACTIVO'
      WHERE id_colaborador = ?
    `, [idColaborador]);

    await connection.query(`
      UPDATE contratos
      SET estado = 0, fecha_fin = CURDATE()
      WHERE id_colaborador = ? AND estado = 1
    `, [idColaborador]);

    await connection.query(`
      INSERT INTO bajas_colaboradores
      (id_colaborador, fecha_baja, motivo)
      VALUES (?, CURDATE(), ?)
    `, [idColaborador, motivo || 'Baja registrada desde el sistema']);

    await connection.commit();

    return {
      id_colaborador: idColaborador,
      message: 'Colaborador dado de baja correctamente'
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = {
  obtenerColaboradores,
  crearColaborador,
  darBajaColaborador
};
