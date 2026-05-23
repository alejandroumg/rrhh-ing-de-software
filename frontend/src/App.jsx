import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Colaboradores from './pages/Colaboradores'
import AltaColaborador from './pages/AltaColaborador'
import Nomina from './pages/Nomina'
import Prestaciones from './pages/Prestaciones'
import Indicadores from './pages/Indicadores'
import Reportes from './pages/Reportes'
import Admin from './pages/Admin'
import Auditoria from './pages/Auditoria'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="colaboradores" element={<Colaboradores />} />
        <Route path="colaboradores/nuevo" element={<AltaColaborador />} />
        <Route path="colaboradores/:id/editar" element={<AltaColaborador />} />
        <Route path="nomina" element={<Nomina />} />
        <Route path="prestaciones" element={<Prestaciones />} />
        <Route path="indicadores" element={<Indicadores />} />
        <Route path="reportes" element={<Reportes />} />
        <Route path="admin" element={<Admin />} />
        <Route path="auditoria" element={<Auditoria />} />
      </Route>
    </Routes>
  )
}

export default App
