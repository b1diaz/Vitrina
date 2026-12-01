import estilos from "./TarjetaProducto.module.css";
import { calcularDescuento, formatearPrecio } from "../../utils/precios";

export interface Producto {
    id: number;
    nombre: string;
    marca: string;
    precio: number;
    precioOriginal?: number;
    imagen?: string;
    calificacion?: number;
    envioGratis?: boolean;
    agotado?: boolean;
}

interface TarjetaProductoProps {
    producto: Producto;
    onAgregar?: (producto: Producto) => void;
}

export function TarjetaProducto({ producto, onAgregar }: TarjetaProductoProps) {
    const {
        nombre,
        marca,
        precio,
        precioOriginal,
        imagen,
        calificacion,
        envioGratis = false,
        agotado = false,
    } = producto;

    const descuento = precioOriginal ? calcularDescuento(precio, precioOriginal) : 0;

    return (
        <article className={`${estilos.tarjeta} ${agotado ? estilos.agotado : ""}`}>
            <div className={estilos.contenedor_imagen}>
                {imagen ? (
                    <img className={estilos.imagen} src={imagen} alt={nombre} loading="lazy" />
                ) : (
                    <span className={estilos.imagen_vacia} aria-hidden="true">
                        {nombre.charAt(0)}
                    </span>
                )}

                {descuento > 0 && !agotado && (
                    <span className={estilos.etiqueta_descuento}>-{descuento}%</span>
                )}
                {agotado && <span className={estilos.etiqueta_agotado}>Agotado</span>}
            </div>

            <div className={estilos.contenido}>
                <span className={estilos.marca}>{marca}</span>
                <h3 className={estilos.nombre}>{nombre}</h3>

                {calificacion !== undefined && (
                    <div
                        className={estilos.calificacion}
                        aria-label={`Calificación ${calificacion} de 5`}
                    >
                        <span aria-hidden="true">★</span> {calificacion.toFixed(1)}
                    </div>
                )}

                <div className={estilos.precios}>
                    <span className={estilos.precio}>{formatearPrecio(precio)}</span>
                    {descuento > 0 && precioOriginal && (
                        <span className={estilos.precio_original}>
                            {formatearPrecio(precioOriginal)}
                        </span>
                    )}
                </div>

                {envioGratis && <span className={estilos.envio}>🚚 Envío gratis</span>}

                <button
                    type="button"
                    className={estilos.boton}
                    disabled={agotado}
                    onClick={() => onAgregar?.(producto)}
                >
                    {agotado ? "Sin stock" : "🛒 Agregar"}
                </button>
            </div>
        </article>
    );
}
