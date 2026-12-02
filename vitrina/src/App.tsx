import { useState } from "react";
import { BarraCategorias } from "./components/BarraCategorias/BarraCategorias";
import { Encabezado } from "./components/Encabezado/Encabezado";
import TarjetaProducto from "./components/TarjetaProducto/TarjetaProducto";
import "./App.css";
const CATEGORIAS = ["Todos", "Tecnología", "Hogar", "Moda", "Deportes", "Juguetes"];

function App() {
  const [categoria, setCategoria] = useState("Todos");

  return (
   <main className="contenido">
   <Encabezado/>
   <BarraCategorias categorias={CATEGORIAS} seleccionada={categoria} alSeleccionar={setCategoria} />

    <section className="grilla">
      <TarjetaProducto 
        titulo="Audifono inalambricos pulse"
        emoji="🎧"
        calificacion={4}
        color="blue"
        opiniones={128}
        precioAnterior={240000}
        precio={180000}
        envioGratis={true}
      />
    </section>

   

   </main>
  )
}

export default App
