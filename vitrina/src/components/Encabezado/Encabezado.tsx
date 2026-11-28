import estilos from "./Encabezado.module.css";

export function Encabezado(){
    return (
        <header className={estilos.cabecera}>
            <div className={estilos.contenedor_logo}>
                    <div className={estilos.cuadro_logo}>
                        <span className={estilos.logo}>V</span>
                    </div>
                    
                    <div className={estilos.nombre}> Vitrina</div>
            </div>

            <label className={estilos.contenedor_buscador}>
             <span aria-hidden="true">🔍</span>
             <input
                type="search"
                className={estilos.input_buscador}
                placeholder="Buscar productos, marcas y mas .."
             />
            </label>
            <div className={estilos.contenedor_registro}>
                <div>🛒 <span className={estilos.bagde}>0</span></div>
                <div className={estilos.ingresar}>
                    <span>👤</span> Ingresar
                </div>
            </div>
        </header>
    );
}