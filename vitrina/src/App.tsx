import { useState } from "react";
import { BarraCategorias } from "./components/BarraCategorias/BarraCategorias";
import { Encabezado } from "./components/Encabezado/Encabezado";
import { TarjetaProducto } from "./components/TarjetaProducto/TarjetaProducto";
import type { Producto } from "./types/Producto";

const productos: Producto[] = [
  {
    id: 1,
    nombre: "Audífonos inalámbricos",
    precio: 189000,
    imagen: "https://picsum.photos/seed/audifonos/400/300",
    categoria: "Tecnología",
    descripcion: "Bluetooth 5.3 y 30 horas de batería.",
    disponible: true,
  },
  {
    id: 2,
    nombre: "Taza de cerámica",
    precio: 35000,
    imagen: "https://picsum.photos/seed/taza/400/300",
    categoria: "Hogar",
    disponible: true,
  },
  {
    id: 3,
    nombre: "Mochila urbana",
    precio: 120000,
    imagen: "https://picsum.photos/seed/mochila/400/300",
    categoria: "Accesorios",
    descripcion: "Compartimento para portátil de 15\".",
    disponible: false,
  },
];

const CATEGORIAS = ["Todos", "Tecnología", "Hogar", "Moda", "Deportes", "Juguetes"];

function App() {
  const [categoria, setCategoria] = useState("Todos");

  const agregar = (producto: Producto) => {
    console.log("Agregado:", producto.nombre);
  };

  return (
   <main>
   <Encabezado/>
   <BarraCategorias categorias={CATEGORIAS} seleccionada={categoria} alSeleccionar={setCategoria} />
      <div className="contenedo_tarjetas" style={{display: "flex",gap: 20, justifyContent: "center"}}>
          {productos.map((p) => (
            <TarjetaProducto key={p.id} producto={p} onAgregar={agregar} />
          ))}
      </div>
      


   </main>
  )
}

export default App
