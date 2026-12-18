
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Globe,
  CheckCircle2,
} from "lucide-react";

import "../styles/login.css";
import logoActiva from "../assets/logo_activa.webp";
import { iniciarSesion } from "../services/auth";

function Login() {
  const navigate = useNavigate();

  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mantenerSesion, setMantenerSesion] = useState(false);
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  // =====================================================
  // INICIAR SESIÓN
  // =====================================================

  const manejarEnvio = async (e) => {
    e.preventDefault();

    setMensaje("");
    setCargando(true);

    try {
      await iniciarSesion(
        correo.trim().toLowerCase(),
        password,
        mantenerSesion
      );

      // Ingresar al panel después de autenticar.
      navigate("/inicio", { replace: true });

    } catch (error) {
      setMensaje(
        error.message ||
        "No fue posible conectar con el servidor."
      );

    } finally {
      setCargando(false);
    }
  };

  // =====================================================
  // RECUPERAR CONTRASEÑA
  // =====================================================

  const recuperarPassword = () => {
    setMensaje(
      "Para recuperar tu contraseña, comunícate con el administrador del sistema."
    );
  };

  return (
    <main className="login-page">

      {/* PANEL IZQUIERDO */}
      <section className="login-brand">

        <div className="login-circle login-circle-top"></div>
        <div className="login-circle login-circle-bottom"></div>
        <div className="login-circle login-circle-right"></div>

        <div className="login-brand-content">

          <header className="login-brand-header">
            <img
              src={logoActiva}
              alt="Logo oficial de ACTIVA"
              className="login-logo"
            />

            <div className="login-brand-divider"></div>
          </header>

          <div className="login-welcome">

            <div className="login-eyebrow">
              <span className="login-eyebrow-dot"></span>
              CENTRO DE ADMINISTRACIÓN
            </div>

            <h1>
              ¡Bienvenido de nuevo al panel{" "}
              <span>ACTIVA!</span>
            </h1>

            <p>
              Administra, actualiza y mantén al día el contenido
              del sitio web desde un solo lugar.
            </p>

            <div className="login-digital-card">

              <div className="login-digital-icon">
                <Globe size={29} strokeWidth={2} />
              </div>

              <div className="login-digital-text">
                <strong>ACTIVA</strong>
                <span>Gestión digital</span>
              </div>

            </div>

          </div>

          <footer className="login-brand-footer">

            <p>
              Empresa de Parques y Eventos de Antioquia
            </p>

            <div className="login-system-status">
              <span className="login-status-dot"></span>
              Sistema conectado
            </div>

          </footer>

        </div>
      </section>


      {/* PANEL DERECHO */}
      <section className="login-form-section">

        <div className="login-form-card">

          <div className="login-form-heading">

            <span className="login-breadcrumb">
              ACTIVA / Acceso administrativo
            </span>

            <h2>Iniciar sesión</h2>

            <p>
              Ingresa tus credenciales para acceder al panel
              de administración
            </p>

          </div>


          {/* FORMULARIO */}
          <form onSubmit={manejarEnvio}>

            {/* CORREO */}
            <div className="login-field">

              <label htmlFor="correo">
                Correo electrónico
              </label>

              <div className="login-input-wrapper">

                <Mail size={19} />

                <input
                  id="correo"
                  type="email"
                  placeholder="usuario@activa.com.co"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  autoComplete="username"
                  required
                />

              </div>

            </div>


            {/* CONTRASEÑA */}
            <div className="login-field">

              <label htmlFor="password">
                Contraseña
              </label>

              <div className="login-input-wrapper">

                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={mostrarPassword ? "text" : "password"}
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-toggle-password"
                  onClick={() =>
                    setMostrarPassword(!mostrarPassword)
                  }
                  aria-label={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                >

                  {mostrarPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}

                  <span>
                    {mostrarPassword ? "Ocultar" : "Mostrar"}
                  </span>

                </button>

              </div>

            </div>


            {/* RECUPERAR CONTRASEÑA */}
            <div className="login-forgot">

              <button
                type="button"
                onClick={recuperarPassword}
              >
                ¿Olvidaste tu contraseña?
              </button>

            </div>


            {/* MANTENER SESIÓN */}
            <label className="login-remember">

              <input
                type="checkbox"
                checked={mantenerSesion}
                onChange={(e) =>
                  setMantenerSesion(e.target.checked)
                }
              />

              <span className="login-custom-checkbox"></span>

              <span>Mantener sesión iniciada</span>

            </label>


            {/* MENSAJE */}
            {mensaje && (
              <div
                className="login-message"
                role="alert"
              >
                <CheckCircle2 size={17} />
                <span>{mensaje}</span>
              </div>
            )}


            {/* BOTÓN INGRESAR */}
            <button
              type="submit"
              className="login-submit"
              disabled={cargando}
            >

              <span>
                {cargando ? "Verificando acceso..." : "Ingresar al panel"}
              </span>

              <ArrowRight size={19} />

            </button>

          </form>


          {/* SEPARADOR */}
          <div className="login-authorized">

            <span></span>

            <p>Acceso solo para personal autorizado</p>

            <span></span>

          </div>


        </div>

      </section>

    </main>
  );
}

export default Login;
