import './Proyectos.css';

function Proyectos (){
    const proyectos = [
        {titulo: "Página para restaurante", descripcion: "Sitio web completo para negocio gastronómico con menú, reservas y contacto.", imagen: "/imagenes/proyecto1.jpg"}, 
        {titulo: "Tienda inline / eComerce", descripcion: "Tienda virtual con catálogo de productos, carrito de compras y pasarela de pagos.", imagen: "/imagenes/proyecto2.jpg"},
        {titulo: "Portafolio para fotógrafo", descripcion: "Pagina elegante para mostrar trabajo reativo con galería y formulario de contacto.", imagen: "/imagenes/proyecto3.jpg"}
        ];

    return (
        <section className="proyectos" id='proyectos'>
            <h2>Mis proyectos</h2>
            <div className = "grid-proyectos">
              {proyectos.map(function(proyecto) {
                return (
                    <div className = "tarjeta">
                        <img src={proyecto.imagen} alt='proyecto.titulo' />
                        <h3>{proyecto.titulo}</h3>
                        <p>{proyecto.descripcion}</p>
                    </div>
                );           

              })}  

            </div>
        </section>
    );
}
export default Proyectos;

        