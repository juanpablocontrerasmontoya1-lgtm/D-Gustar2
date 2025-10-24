const carrito = document.getElementById('carrito');
// ID del contenedor principal donde el usuario hará clic para agregar productos.
const contenedorDeProductos = document.getElementById('contenedor-de-productos'); 
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

// Inicializa los Event Listeners si todos los elementos necesarios existen
if (carrito && lista && vaciarCarritoBtn) {
    // Si no tienes una sección de productos aún, comenta la siguiente línea
    // hasta que añadas la sección con ID 'contenedor-de-productos'.
    if (contenedorDeProductos) {
        cargarEventListeners();
    } else {
        console.warn("ADVERTENCIA: No se encontró el elemento con ID 'contenedor-de-productos'. La función 'Añadir al Carrito' no funcionará.");
        // Dejamos que el resto de las funciones (eliminar, vaciar) se carguen si los elementos existen
        carrito.addEventListener('click', eliminarElemento);
        vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    }
}


function cargarEventListeners() {
    // 1. Escucha clics en el contenedor principal de productos
    contenedorDeProductos.addEventListener('click', comprarElemento); 
    // 2. Escucha clics dentro del carrito para eliminar
    carrito.addEventListener('click', eliminarElemento);
    // 3. Escucha el botón de vaciar carrito
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
}

function comprarElemento(e) {
    e.preventDefault();

    // Verifica si el clic fue en un elemento con la clase 'agregar-carrito'
    if(e.target.classList.contains('agregar-carrito')) {
        // Asume que la tarjeta del producto es el abuelo del botón.
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento);
    }
}

function leerDatosElemento(elemento) {
    // Esta estructura depende de cómo estén organizadas las tarjetas de tus productos.
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent, 
        // Busca el 'data-id' en el <a> que generalmente es el botón de compra o un enlace dentro de la tarjeta
        id: elemento.querySelector('a').getAttribute('data-id') 
    }

    insertarCarrito(infoElemento)
}

function insertarCarrito(elemento) {

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width=100 alt="${elemento.titulo}" />
        </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a href="#" class="borrar" data-id="${elemento.id}">X</a>
        </td>
    `;

    lista.appendChild(row);

}

function eliminarElemento(e) {

    e.preventDefault();
    
    if(e.target.classList.contains('borrar')) {
        // Sube dos niveles para eliminar la fila (<tr>) completa de la tabla
        e.target.parentElement.parentElement.remove();
    }

}

function vaciarCarrito(e) {
    e.preventDefault();
    // Elimina todos los elementos hijos del tbody de forma eficiente
    while(lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
}


// ====================================================================================
// 2. FUNCIONALIDAD MOSTRAR/OCULTAR TEXTO DE BIENVENIDA (TOGGLE INFO)
// ====================================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Obtiene los elementos por su ID
    const botonInfo = document.getElementById('btn-informacion-toggle');
    const contenedorTexto = document.getElementById('texto-bienvenida-contenedor');
    
    // Si los elementos existen, configura el evento
    if (botonInfo && contenedorTexto) {
        
        botonInfo.addEventListener('click', function(e) {
            e.preventDefault(); // Evita que el enlace salte

            // Alterna la clase 'mostrar-completo' (debe estar definida en tu CSS)
            contenedorTexto.classList.toggle('mostrar-completo');
            
            // Cambia el texto del botón
            if (contenedorTexto.classList.contains('mostrar-completo')) {
                botonInfo.textContent = 'Ocultar Información';
            } else {
                botonInfo.textContent = 'Información';
            }
        });
    }
});
