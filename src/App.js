import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [productos, setProductos] = useState([]);
  const [ayuda, setAyuda] = useState("");
  const [fila, setFila] = useState(null);

  // onSubmit: evita que se recargue la página y guarda el producto
  const guardar = (e) => {
    e.preventDefault();
    setProductos([...productos, { nombre, precio }]);
    setNombre("");
    setPrecio("");
    setAyuda("");
  };

  return (
    <div className="caja">
      <h2>Registro de productos</h2>

      <form onSubmit={guardar}>
        {/* onChange: guarda lo que escribe el usuario */}
        {/* onFocus: muestra un mensaje de ayuda */}
        <input
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          onFocus={() => setAyuda("Escribe el nombre del producto")}
        />
        <input
          placeholder="Precio (Bs)"
          type="number"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          onFocus={() => setAyuda("Escribe solo números")}
        />
        <button className="guardar" type="submit">Guardar</button>
      </form>

      <p className="ayuda">{ayuda}</p>

      <h3>Lista ({productos.length})</h3>
      {productos.map((p, i) => (
        <div
          key={i}
          className="fila"
          /* onMouseEnter y onMouseLeave: cambian el color al pasar el mouse */
          onMouseEnter={() => setFila(i)}
          onMouseLeave={() => setFila(null)}
          style={{ background: fila === i ? "#d6e8ff" : "#f5f7fa" }}
        >
          <span>{p.nombre} - Bs {p.precio}</span>
          {/* onClick: elimina el producto */}
          <button
            className="eliminar"
            onClick={() => setProductos(productos.filter((_, j) => j !== i))}
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
