import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";

import Inventario from "./Pages/Inventario";
import CrearVenta from "./Pages/Crearventas";
import Clientes from "./Pages/Clientes";
import Envios from "./Pages/Envios";
import Reportes from "./Pages/Reportes";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* DASHBOARD CON RUTAS HIJAS */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="inventario" element={<Inventario />} />
          <Route path="crear-venta" element={<CrearVenta />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="envios" element={<Envios />} />
          <Route path="reportes" element={<Reportes />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;