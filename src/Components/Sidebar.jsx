import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        <Link to="/inventario"><p>INVENTARIO</p></Link>
        <Link to="/crear-venta"><p>CREAR VENTA</p></Link>
        <Link to="/clientes"><p>CLIENTES</p></Link>
        <Link to="/envios"><p>ENVIOS</p></Link>
        <Link to="/reportes"><p>REPORTES</p></Link>
      </div>
    </aside>
  );
}