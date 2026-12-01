import type { Producto } from "../components/TarjetaProducto/TarjetaProducto";

export const productos: Producto[] = [
    {
        id: 1,
        nombre: "Audífonos inalámbricos con cancelación de ruido",
        marca: "Sonora",
        precio: 189900,
        precioOriginal: 249900,
        calificacion: 4.7,
        envioGratis: true,
    },
    {
        id: 2,
        nombre: "Morral urbano impermeable 25 L",
        marca: "Andes",
        precio: 129900,
        calificacion: 4.3,
    },
    {
        id: 3,
        nombre: "Reloj deportivo con GPS",
        marca: "Pulso",
        precio: 459900,
        precioOriginal: 529900,
        calificacion: 4.8,
        envioGratis: true,
    },
    {
        id: 4,
        nombre: "Taza térmica de acero 500 ml",
        marca: "Café Origen",
        precio: 45900,
        precioOriginal: 59900,
        agotado: true,
    },
];
