import { useState } from "react";
import { BarraCategorias } from "./components/BarraCategorias/BarraCategorias";
import { Encabezado } from "./components/Encabezado/Encabezado";
import { calcularDescuento, faltaParaEnvioGratis, formatearPrecio, MINIMO_ENVIO_GRATIS } from "./utils/precios";

const CATEGORIAS = ["Todos", "Tecnología", "Hogar", "Moda", "Deportes", "Juguetes"];

function App() {
  const [categoria, setCategoria] = useState("Todos");

  let precioOriginal:number = 10000;
  let precioConDescuento: number = 8000;

  let valorCompra: number = 10000;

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
   </main>
  )
}


export default App
