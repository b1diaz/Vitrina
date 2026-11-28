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

            <div className={estilos.contenedor_buscador}>
             <span>🔍</span>
             <div>Buscar productos, marcas y mas ..</div>
            </div>
            <div className={estilos.contenedor_registro}>
                <div>🛒 <span className={estilos.bagde}>0</span></div>
                <div className={estilos.ingresar}>
                    <span>👤</span> Ingresar
                </div>
            </div>
        </header>
    );
}