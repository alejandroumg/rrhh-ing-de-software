import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Wallet,
  Clock3,
  ReceiptText,
  FileText,
  BarChart3,
  Settings,
  ClipboardList,
  History,
  LogOut
} from 'lucide-react'

const menu = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/colaboradores', label: 'Colaboradores', icon: Users },
  { to: '/nomina', label: 'Nómina', icon: Wallet },
  { to: '/horas-extra', label: 'Horas extra', icon: Clock3 },
  { to: '/indemnizaciones', label: 'Indemnizaciones', icon: ReceiptText },
  { to: '/prestaciones', label: 'Prestaciones', icon: FileText },
  { to: '/indicadores', label: 'Indicadores', icon: BarChart3 },
  { to: '/reportes', label: 'Reportes', icon: ClipboardList },
  { to: '/admin', label: 'Admin', icon: Settings },
  { to: '/auditoria', label: 'Auditoría', icon: History },
]

export default function Layout() {
  const navigate = useNavigate()
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo">
          <Users size={18} />
          <span>RRHH Pro</span>
        </div>

        <nav className="nav">
          {menu.map((item) => {
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} className="nav-item">
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-box">
            <strong>{usuario.nombre || 'Usuario'}</strong>
            <span>{usuario.rol || 'ADMIN'}</span>
          </div>

          <button className="logout-btn" onClick={cerrarSesion}>
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
