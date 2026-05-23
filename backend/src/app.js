const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const colaboradorRoutes = require('./routes/colaboradorRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const nominaRoutes = require('./routes/nominaRoutes');
const indicadorRoutes = require('./routes/indicadorRoutes');
const puestoRoutes = require('./routes/puestoRoutes');
const prestacionRoutes = require('./routes/prestacionRoutes');
const reporteRoutes = require('./routes/reporteRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const auditoriaRoutes = require('./routes/auditoriaRoutes');
const horaExtraRoutes = require('./routes/horaExtraRoutes');
const indemnizacionRoutes = require('./routes/indemnizacionRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    message: 'Backend RRHH funcionando'
  });
});

app.get('/api/db-test', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT DATABASE() AS database_name');
    res.json({
      ok: true,
      database: rows[0].database_name
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error conectando a MySQL',
      error: error.message
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/colaboradores', colaboradorRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/nomina', nominaRoutes);
app.use('/api/indicadores', indicadorRoutes);
app.use('/api/puestos', puestoRoutes);
app.use('/api/prestaciones', prestacionRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/auditoria', auditoriaRoutes);
app.use('/api/horas-extra', horaExtraRoutes);
app.use('/api/indemnizaciones', indemnizacionRoutes);

module.exports = app;
