import "../Styles/Inventario.css";

export default function Inventario() {
  const productos = [
    {
      id: 1,
      nombre: "Camiseta Real Madrid 24/25",
      precio: 120000,
      imagen: "/Camisetas/Real.avif"
    },
    {
      id: 2,
      nombre: "Camiseta Barcelona 24/25",
      precio: 115000,
      imagen: "/Camisetas/Barca.jpg"
    },
    {
      id: 3,
      nombre: "Camiseta Manchester City 24/25",
      precio: 110000,
      imagen: "/Camisetas/city.webp"
    }
  ];

  return (
    <div className="inventario-container">
      <h1 className="titulo">Inventario de productos</h1>

      <div className="productos-grid">
        {productos.map((p) => (
          <div key={p.id} className="producto-card">
            <img src={p.imagen} alt={p.nombre} className="producto-img" />

            <h3 className="producto-nombre">{p.nombre}</h3>

            <p className="producto-precio">
              ${p.precio.toLocaleString("es-CO")}
            </p>

            <button className="btn-ver">Ver detalles</button>
          </div>
        ))}
      </div>
    </div>
  );
}