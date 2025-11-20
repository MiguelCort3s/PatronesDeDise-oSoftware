import "../Styles/Crearventas.css";

export default function CrearVenta() {
  const ventas = [
    {
      id: 1,
      producto: "Camiseta Real Madrid 24/25",
      cliente: "Juan Pérez",
      correo: "juan@gmail.com",
      celular: "3001234567",
      ciudad: "Bogotá",
      precio: 180000,
      img: "/Camisetas/Real.avif", 
    },
    {
      id: 2,
      producto: "Camiseta Barcelona 24/25",
      cliente: "María Gómez",
      correo: "maria@gmail.com",
      celular: "3129876543",
      ciudad: "Medellín",
      precio: 175000,
      img: "/Camisetas/Barca.jpg",
    },
    {
      id: 3,
      producto: "Camiseta Manchester City 24/25",
      cliente: "Carlos Ruiz",
      correo: "carlos@gmail.com",
      celular: "3017894561",
      ciudad: "Cali",
      precio: 160000,
      img: "/Camisetas/city.webp",
    },
  ];

  return (
    <div className="ventas-container">
      <h1 className="ventas-title">Ventas realizadas</h1>

      <div className="ventas-grid">
        {ventas.map((v) => (
          <div key={v.id} className="venta-card">
            
            {/* FOTO */}
            <div className="venta-img-box">
              <img src={v.img} className="venta-img" />
            </div>

            {/* INFO */}
            <div className="venta-info">
              <h3 className="venta-product">{v.producto}</h3>

              <p><strong>Cliente:</strong> {v.cliente}</p>
              <p><strong>Correo:</strong> {v.correo}</p>
              <p><strong>Celular:</strong> {v.celular}</p>
              <p><strong>Ciudad:</strong> {v.ciudad}</p>

              <p className="venta-precio">
                <strong>Precio:</strong> ${v.precio.toLocaleString()}
              </p>

              <button className="venta-btn">Ver detalles</button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}