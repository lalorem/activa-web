
import { Search, ExternalLink } from "lucide-react";

function Topbar() {
  return (
    <header className="admin-topbar">
      <div className="topbar-heading">
        <span>ACTIVA / Administración</span>
        <h2>Gestión del contenido</h2>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Buscar en el panel..."
          />

          <span>Ctrl K</span>
        </div>

        <a
          className="topbar-site-link"
          href="https://activa.com.co"
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={17} />
          <span>Ver sitio web</span>
        </a>
      </div>
    </header>
  );
}

export default Topbar;
