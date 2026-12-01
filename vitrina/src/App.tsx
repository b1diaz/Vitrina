import { useState } from "react";
import { BarraCategorias } from "./components/BarraCategorias/BarraCategorias";
import { Encabezado } from "./components/Encabezado/Encabezado";
import { calcularDescuento, faltaParaEnvioGratis, formatearPrecio, MINIMO_ENVIO_GRATIS } from "./utils/precios";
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

  let precioOriginal:number = 10000;
  let precioConDescuento: number = 8000;
  let valorCompra: number = 10000;

  const agregar = (producto: Producto) => {
    console.log("Agregado:", producto.nombre);
  };

  return (
   <main>
   <Encabezado/>
   <BarraCategorias categorias={CATEGORIAS} seleccionada={categoria} alSeleccionar={setCategoria} />
    <h1>Vitrina</h1>
    <p>{formatearPrecio(180000)}</p>
    <p>
      Para una producto que costaba inicialmente: {formatearPrecio(precioOriginal)} 
      y con el descuento ahora vale:  {formatearPrecio(precioConDescuento)} 
      se aplico un descuento de {calcularDescuento(8000, 10000)}%</p>
      <p>El minimo para el envio gratis es de: {formatearPrecio(MINIMO_ENVIO_GRATIS)}</p>
      <p>En una compra de {formatearPrecio(valorCompra)} me falta {formatearPrecio(faltaParaEnvioGratis(valorCompra))} </p>

      {productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} onAgregar={agregar} />
        ))}


   </main>
  )
}


export default App
