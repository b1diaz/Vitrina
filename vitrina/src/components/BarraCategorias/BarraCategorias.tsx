import estilos from "./BarraCategorias.module.css";

interface BarraCategoriasProps {
    categorias: string[];
    seleccionada: string;
    alSeleccionar: (categoria: string) => void;
}

export function BarraCategorias({ categorias, seleccionada, alSeleccionar }: BarraCategoriasProps) {
    return (
        <nav className={estilos.barra}>
            {categorias.map((categoria) => (
                <button
                    key={categoria}
                    type="button"
                    className={`${estilos.categoria} ${categoria === seleccionada ? estilos.activa : ""}`}
                    aria-pressed={categoria === seleccionada}
                    onClick={() => alSeleccionar(categoria)}
                >
                    {categoria}
                </button>
            ))}
        </nav>
    );
}
