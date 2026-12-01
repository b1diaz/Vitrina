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