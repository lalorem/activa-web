
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import Navegacion from "./pages/navegacion/Navegacion";
import Login from "./pages/Login";
import Usuarios from "./pages/usuarios/Usuarios";
import Perfil from "./pages/perfil/Perfil";

import {
  verificarSesion,
} from "./services/auth";


// =========================================================
// RUTAS PROTEGIDAS
// =========================================================

function RutaProtegida() {
  const [usuario, setUsuario] = useState(null);
  const [verificando, setVerificando] = useState(true);

  useEffect(() => {
    let activo = true;

    async function comprobarAcceso() {
      const usuarioAutenticado = await verificarSesion();

      if (activo) {
        setUsuario(usuarioAutenticado);
        setVerificando(false);
      }
    }

    comprobarAcceso();

    return () => {
      activo = false;
    };
  }, []);

  if (verificando) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        color: "#0072ce",
        fontWeight: "700",
        fontSize: "15px",
      }}>
        Verificando acceso a ACTIVA...
      </div>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}


// =========================================================
// PÁGINAS EN CONSTRUCCIÓN
// =========================================================

function PaginaEnConstruccion({ titulo }) {
  return (
    <div style={{
      padding: "30px",
      background: "#fff",
      borderRadius: "15px",
      border: "1px solid #e8edf3",
    }}>

      <span style={{
        color: "#0072ce",
        fontSize: "10px",
        fontWeight: "800",
        letterSpacing: "1px",
      }}>
        ADMINISTRACIÓN ACTIVA
      </span>

      <h1 style={{
        color: "#20364e",
        marginBottom: "8px",
      }}>
        {titulo}
      </h1>

      <p style={{
        color: "#8290a3",
        fontSize: "13px",
      }}>
        Esta sección está preparada para comenzar su desarrollo.
      </p>

    </div>
  );
}


// =========================================================
// APLICACIÓN
// =========================================================

function App() {
  return (
    <Routes>

      {/* LOGIN */}
      <Route path="/login" element={<Login />} />


      {/* RUTAS QUE REQUIEREN AUTENTICACIÓN */}
      <Route element={<RutaProtegida />}>

        <Route element={<AdminLayout />}>

          <Route
            index
            element={<Navigate to="/inicio" replace />}
          />

          <Route
            path="inicio"
            element={<Dashboard />}
          />

          <Route
            path="quienes-somos"
            element={<PaginaEnConstruccion titulo="Quiénes somos" />}
          />

          <Route
            path="transparencia"
            element={<PaginaEnConstruccion titulo="Transparencia" />}
          />

          <Route
            path="participa"
            element={<PaginaEnConstruccion titulo="Participa" />}
          />

          <Route
            path="contratacion"
            element={<PaginaEnConstruccion titulo="Contratación" />}
          />

          <Route
            path="unidades-negocio"
            element={<PaginaEnConstruccion titulo="Unidades de negocio" />}
          />

          <Route
            path="noticias"
            element={<PaginaEnConstruccion titulo="Noticias" />}
          />

          <Route
            path="galeria"
            element={<PaginaEnConstruccion titulo="Galería multimedia" />}
          />

          <Route
            path="calendario"
            element={<PaginaEnConstruccion titulo="Calendario" />}
          />

          <Route path="usuarios" element={<Usuarios />} />

          <Route path="perfil" element={<Perfil />} />

          <Route
            path="configuracion"
            element={<PaginaEnConstruccion titulo="Configuración" />}
          />

          <Route
            path="navegacion"
            element={<Navegacion />}
          />

        </Route>

      </Route>


      {/* CUALQUIER DIRECCIÓN DESCONOCIDA */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

export default App;
