document.addEventListener('DOMContentLoaded', function() {

    // ==========================================================
    // --- 1. FUNCIONALIDAD: Mostrar/Ocultar Texto de Bienvenida ---
    // ==========================================================

    const botonInfo = document.querySelector('.btn-1'); 
    const contenedorTexto = document.getElementById('texto-bienvenida-contenedor');
    
    if (botonInfo && contenedorTexto) {
        botonInfo.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            contenedorTexto.classList.toggle('mostrar-completo');

            if (contenedorTexto.classList.contains('mostrar-completo')) {
                botonInfo.textContent = 'Ocultar Información';
            } else {
                botonInfo.textContent = 'Información';
            }
        });
    }

    // ==================================================
    // --- 2. FUNCIONALIDAD: Carrito de Compras (CRUD) ---
    // ==================================================
    
    const carrito = document.getElementById('carrito');
    const lista = document.querySelector('#lista-carrito tbody');
    const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

    // Contenedores principales para la delegación de eventos
    const listaProductosDesayunos = document.querySelector('#lista-1');
    const listaProductosAlmuerzos = document.querySelector('#lista-2'); 

    cargarEventListenersCarrito();

    function cargarEventListenersCarrito() {
        // Eventos para el carrito (eliminar y vaciar)
        if (carrito) {
            carrito.addEventListener('click', eliminarElemento);
        }
        if (vaciarCarritoBtn) {
            vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
        }
        
        // Eventos para AGREGAR productos (Delegación)
        if (listaProductosDesayunos) {
            listaProductosDesayunos.addEventListener('click', agregarProducto);
        }
        if (listaProductosAlmuerzos) {
            listaProductosAlmuerzos.addEventListener('click', agregarProducto);
        }
    }

    // Función para ELIMINAR un producto del carrito
    function eliminarElemento(e) {
        e.preventDefault();
        if (e.target.classList.contains('borrar')) {
            e.target.closest('tr').remove(); 
        }
    }

    // Función para VACIAR el carrito
    function vaciarCarrito() {
        while (lista.firstChild) {
            lista.removeChild(lista.firstChild);
        }
    }

    // Función principal para AGREGAR un producto
    function agregarProducto(e) {
        e.preventDefault();
        if (e.target.classList.contains('agregar-carrito')) {
            const productoSeleccionado = e.target.closest('.box');
            leerDatosProducto(productoSeleccionado);
        }
    }

    // Función para obtener los datos del producto
    function leerDatosProducto(producto) {
        const infoProducto = {
            imagen: producto.querySelector('img').src,
            titulo: producto.querySelector('h3').textContent,
            precio: producto.querySelector('.precio').textContent,
            id: producto.querySelector('a').getAttribute('data-id'),
            cantidad: 1 
        };

        insertarCarrito(infoProducto);
    }

    // Función para insertar el producto en la tabla del carrito (HTML)
    function insertarCarrito(producto) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <img src="${producto.imagen}" width="100">
            </td>
            <td>${producto.titulo}</td>
            <td>${producto.precio}</td>
            <td>
                <a href="#" class="borrar" data-id="${producto.id}">X</a>
            </td>
        `;
        lista.appendChild(row);
    }


    // ==========================================================
    // --- 3. FUNCIONALIDAD: Cargar Más Productos (Desayunos/Almuerzos) ---
    // ==========================================================

    // 3.1. Desayunos
    const loadMoreBtnDesayunos = document.getElementById('load-more-desayunos');
    const moreDesayunos = document.querySelectorAll('.box-container#lista-1 .more-desayunos');

    if (loadMoreBtnDesayunos && moreDesayunos.length > 0) {
        loadMoreBtnDesayunos.addEventListener('click', function() {
            moreDesayunos.forEach(box => {
                box.style.display = 'block'; 
            });
            loadMoreBtnDesayunos.style.display = 'none'; 
        });
    }

    // 3.2. Almuerzos
    const loadMoreBtnAlmuerzos = document.getElementById('load-more');
    const moreAlmuerzos = document.querySelectorAll('.box-container#lista-2 .more-almuerzos'); 
    
    if (loadMoreBtnAlmuerzos && moreAlmuerzos.length > 0) {
        loadMoreBtnAlmuerzos.addEventListener('click', function() {
            moreAlmuerzos.forEach(box => {
                box.style.display = 'block'; // Muestra los elementos
            });
            loadMoreBtnAlmuerzos.style.display = 'none'; // Oculta el botón
        });
    } else {
        // Oculta el botón si no hay elementos con la clase 'more-almuerzos' para cargar
        if (loadMoreBtnAlmuerzos) {
            loadMoreBtnAlmuerzos.style.display = 'none';
        }
    }        
});
