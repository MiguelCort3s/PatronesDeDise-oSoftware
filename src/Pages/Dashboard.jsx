import "../Styles/Dashboard.css";
import { Outlet, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-menu">

          {/* Cambia los <p> por <Link> */}
          <p onClick={() => navigate("inventario")}>INVENTARIO</p>
          <p onClick={() => navigate("crear-venta")}>CREAR VENTA</p>
          <p onClick={() => navigate("clientes")}>CLIENTES</p>
          <p onClick={() => navigate("envios")}>ENVIOS</p>
          <p onClick={() => navigate("reportes")}>REPORTES</p>
        </div>

        <button className="logout-btn" onClick={cerrarSesion}>
          CERRAR SESIÓN
        </button>
      </aside>

      {/* MAIN */}
      <main className="main-area">
        
        {/* TOPBAR */}
        <header className="topbar">
          <h2>Gestor de ventas</h2>

          <div className="search-box">
            <input type="text" placeholder="Buscar..." />
            <button></button>
          </div>

          <div className="top-icons">
            <span></span>
            <span>ADMIN</span>
          </div>
        </header>

        {/* AQUÍ CAMBIAN LAS VISTAS */}
        <div className="content">
          <Outlet />   {/* ← Vista dinámica */}
        </div>

      </main>
    </div>
  );
}