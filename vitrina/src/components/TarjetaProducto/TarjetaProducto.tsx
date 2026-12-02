import { calcularDescuento, formatearPrecio } from "../../utils/precios";
import estilos from "./TarjetaProducto.module.css";

interface TarjetaProductoProps{
    titulo: string;
    precio: number;
    precioAnterior: number;
    emoji: string;
    color: string;
    calificacion: number;
    opiniones: number;
    envioGratis: boolean;
}

function TarjetaProducto({
  titulo,
  precio,
  precioAnterior,
  emoji,
  color,
  calificacion,
  opiniones,
  envioGratis,
}: TarjetaProductoProps) {
  const descuento = calcularDescuento(precio, precioAnterior)
  const estrellas = '★'.repeat(calificacion) + '☆'.repeat(5 - calificacion)

  return (
    <article className={estilos.tarjeta}>
      <div className={estilos.foto} style={{ background: color }}>
        {emoji}
      </div>
      {descuento > 0 && <span className={estilos.descuento}>-{descuento}%</span>}
      <div className={estilos.cuerpo}>
        <h3 className={estilos.titulo}>{titulo}</h3>
        <p className={estilos.estrellas}>
          {estrellas} <span>({opiniones})</span>
        </p>
        <p className={estilos.anterior}>
          {precioAnterior !== undefined && formatearPrecio(precioAnterior)}
        </p>
        <p className={estilos.precio}>{formatearPrecio(precio)}</p>
        <p className={envioGratis ? estilos.gratis : estilos.envio}>
          {envioGratis ? '🚚 Envío gratis' : 'Envío $ 9.900'}
        </p>
        <button className={estilos.agregar} type="button">
          Agregar
        </button>
      </div>
    </article>
  )
}

export default TarjetaProducto