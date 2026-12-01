import { useState } from "react";
import { BarraCategorias } from "./components/BarraCategorias/BarraCategorias";
import { Encabezado } from "./components/Encabezado/Encabezado";

const CATEGORIAS = ["Todos", "Tecno", "Hogar", "Moda", "Deportes", "Juguetes"];

function App() {
  const [categoria, setCategoria] = useState("Todos");

  return (
   <main>
   <Encabezado/>
   <BarraCategorias categorias={CATEGORIAS} seleccionada={categoria} alSeleccionar={setCategoria} />
   </main>
  )
}

export default App
