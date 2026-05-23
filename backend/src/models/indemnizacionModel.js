const pool = require('../config/db');

const obtenerIndemnizaciones = async () => {
  const [rows] = await pool.query(`
    SELECT
      i.id_indemnizacion,
      i.id_colaborador,
      c.codigo_empleado,
      CONCAT(c.nombres, ' ', c.apellidos) AS colaborador,
      c.estado AS estado_colaborador,
      i.fecha_calculo,
      i.salario_base,
      i.anios_laborados,
      i.monto_indemnizacion,
      i.motivo,
      i.estado
    FROM indemnizaciones i
    INNER JOIN colaboradores c ON i.id_colaborador = c.id_colaborador
    ORDER BY i.id_indemnizacion DESC
  `);

  return rows;
};

const generarIndemnizacion = async (data) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [[yaExiste]] = await connection.query(`
      SELECT id_indemnizacion
      FROM indemnizaciones
      WHERE id_colaborador = ?
      LIMIT 1
    `, [data.id_colaborador]);

    if (yaExiste) {
      await connection.rollback();

      return {
        generada: false,
        id_indemnizacion: yaExiste.id_indemnizacion,
        message: 'Este colaborador ya tiene indemnización registrada'
      };
    }

    const [[colaborador]] = await connection.query(`
      SELECT
        c.id_colaborador,
        c.estado,
        c.fecha_ingreso,
        ct.salario_base
      FROM colaboradores c
      INNER JOIN contratos ct ON c.id_colaborador = ct.id_colaborador
      WHERE c.id_colaborador = ?
      ORDER BY ct.id_contrato DESC
      LIMIT 1
    `, [data.id_colaborador]);

    if (!colaborador) {
      await connection.rollback();

      return {
        generada: false,
        message: 'Colaborador no encontrado'
      };
    }

    if (colaborador.estado !== 'INACTIVO') {
      await connection.rollback();

      return {
        generada: false,
        message: 'Solo se puede generar indemnización para colaboradores inactivos'
      };
    }

    const [[calculo]] = await connection.query(`
      SELECT ROUND(DATEDIFF(CURDATE(), ?) / 365, 2) AS anios_laborados
    `, [colaborador.fecha_ingreso]);

    const salarioBase = Number(colaborador.salario_base);
    const aniosLaborados = Number(calculo.anios_laborados);
    const montoIndemnizacion = Number((salarioBase * aniosLaborados).toFixed(2));

    const [result] = await connection.query(`
      INSERT INTO indemnizaciones
      (id_colaborador, fecha_calculo, salario_base, anios_laborados, monto_indemnizacion, motivo, estado)
      VALUES (?, CURDATE(), ?, ?, ?, ?, 'PENDIENTE')
    `, [
      data.id_colaborador,
      salarioBase,
      aniosLaborados,
      montoIndemnizacion,
      data.motivo || 'Indemnización por baja laboral'
    ]);

    await connection.commit();

    return {
      generada: true,
      id_indemnizacion: result.insertId,
      salario_base: salarioBase,
      anios_laborados: aniosLaborados,
      monto_indemnizacion: montoIndemnizacion,
      message: 'Indemnización generada correctamente'
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = {
  obtenerIndemnizaciones,
  generarIndemnizacion
};
