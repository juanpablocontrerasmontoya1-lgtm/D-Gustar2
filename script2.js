document.addEventListener('DOMContentLoaded', function() {

    // --- Funcionalidad Mostrar/Ocultar Texto de Bienvenida ---

    // CORRECCIÓN 1: Busca el botón por la clase '.btn-1' (como está en el HTML)
    const botonInfo = document.querySelector('.btn-1'); 
    const contenedorTexto = document.getElementById('texto-bienvenida-contenedor');
    
    // NOTA: No es necesario ocultar el texto por defecto aquí, ya está oculto 
    // por la regla CSS: #texto-bienvenida-contenedor { max-height: 90px; overflow: hidden; }

    if (botonInfo && contenedorTexto) {
        
        botonInfo.addEventListener('click', function(e) {
            // Evita que el enlace # salte al principio de la página
            e.preventDefault(); 
            
            // CORRECCIÓN 2: Usa la clase 'mostrar-completo' para la animación CSS
            contenedorTexto.classList.toggle('mostrar-completo');

            // Lógica para cambiar el texto del botón
            if (contenedorTexto.classList.contains('mostrar-completo')) {
                botonInfo.textContent = 'Ocultar Información';
            } else {
                botonInfo.textContent = 'Información';
            }
        });
    }

    // --- Funcionalidad del Carrito de Compras ---
    // Se mantiene la lógica mínima para el carrito ya que la tabla sigue en el HTML.
    
    const carrito = document.getElementById('carrito');
    const lista = document.querySelector('#lista-carrito tbody');
    const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

    cargarEventListenersCarrito();

    function cargarEventListenersCarrito() {
        if (carrito) {
            carrito.addEventListener('click', eliminarElemento);
        }
        if (vaciarCarritoBtn) {
            vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
        }
    }

    function eliminarElemento(e) {
        e.preventDefault();
        // Se usa 'closest' para asegurarse de eliminar la fila <tr> correcta
        if (e.target.classList.contains('borrar')) {
            e.target.closest('tr').remove(); 
        }
    }

    function vaciarCarrito() {
        // Método más rápido para vaciar el contenido
        while (lista.firstChild) {
            lista.removeChild(lista.firstChild);
        }
    }
});
