
import {
  LayoutDashboard,
  PanelsTopLeft,
  Users,
  FileText,
  Image,
  Settings,
  LogOut,
  ChevronRight,
  Globe,
  CalendarDays,
  Handshake,
  BriefcaseBusiness,
  Building2,
  Menu,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { cerrarSesion } from "../services/auth";
import { obtenerUsuarioGuardado } from "../services/auth";

const menuSections = [
  {
    title: "GENERAL",
    items: [
      {
        label: "Panel principal",
        path: "/",
        icon: LayoutDashboard,
      },
      {
        label: "Menú de navegación",
        path: "/navegacion",
        icon: Menu,
      },
    ],
  },
  {
    title: "CONTENIDO DEL SITIO",
    items: [
      { label: "Inicio", path: "/inicio", icon: PanelsTopLeft },
      { label: "Quiénes somos", path: "/quienes-somos", icon: Building2 },
      { label: "Transparencia", path: "/transparencia", icon: FileText },
      { label: "Participa", path: "/participa", icon: Handshake },
      { label: "Contratación", path: "/contratacion", icon: BriefcaseBusiness },
      { label: "Unidades de negocio", path: "/unidades-negocio", icon: Globe },
    ],
  },
  {
    title: "GESTIÓN",
    items: [
      { label: "Noticias", path: "/noticias", icon: FileText },
      { label: "Galería multimedia", path: "/galeria", icon: Image },
      { label: "Calendario", path: "/calendario", icon: CalendarDays },
    ],
  },
  {
    title: "ADMINISTRACIÓN",
    items: [
      { label: "Usuarios", path: "/usuarios", icon: Users },
      { label: "Configuración", path: "/configuracion", icon: Settings },
    ],
  },
];

function Sidebar() {
  const navigate = useNavigate();

  // =====================================================
  // CERRAR SESIÓN
  // =====================================================

  const manejarCerrarSesion = () => {
    cerrarSesion();

    navigate("/login", {
      replace: true,
    });
  };

  const usuario = obtenerUsuarioGuardado();

const nombreUsuario = usuario?.nombre || "Usuario";
const rolUsuario =
  usuario?.rol === "administrativo" ? "Administrador" : "Editor";

const iniciales = nombreUsuario
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((palabra) => palabra[0].toUpperCase())
  .join("");

  return (
    <aside className="admin-sidebar">

      {/* IDENTIDAD ACTIVA */}
      <div className="sidebar-brand">

        <div className="sidebar-logo">A</div>

        <div className="sidebar-brand-text">
          <strong>ACTIVA</strong>
          <span>Panel administrativo</span>
        </div>

      </div>


      {/* PERFIL */}
      <button
  className="sidebar-profile"
  type="button"
  onClick={() => navigate("/perfil")}
>
  <div className="profile-avatar">
    {iniciales || "U"}
  </div>

  <div className="profile-info">
    <strong>{nombreUsuario}</strong>
    <span>{rolUsuario}</span>
  </div>

  <ChevronRight size={17} />
</button>


      {/* NAVEGACIÓN */}
      <nav className="sidebar-navigation">

        {menuSections.map((section) => (

          <div className="sidebar-section" key={section.title}>

            <span className="sidebar-section-title">
              {section.title}
            </span>

            {section.items.map((item) => {

              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              );

            })}

          </div>

        ))}

      </nav>


      {/* PARTE INFERIOR */}
      <div className="sidebar-bottom">

        <div className="sidebar-status">
          <span className="status-dot" />
          <span>Sistema conectado</span>
        </div>

        <button
          className="sidebar-logout"
          type="button"
          onClick={manejarCerrarSesion}
        >
          <LogOut size={18} />
          <span>Cerrar sesión</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
