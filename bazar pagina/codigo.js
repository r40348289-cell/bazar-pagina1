<script>
    // --- 1. CONFIGURACIÓN DEL INVENTARIO Y ENLACES ---
    const INVENTARIO = [
        { id: 1, titulo: "Joyería Artesanal", comprado: false, precio: 300, info: "Collares y pulseras hechos a mano con materiales reciclados. ¡Pura vibra chida!" },
        { id: 2, titulo: "Libros Vintage", comprado: true, precio: 0, info: "¡RESERVADO! Encuentra historias con alma. Este artículo ya está apartado." },
        { id: 3, titulo: "Decoración Boho", comprado: false, precio: 300, info: "Macetas y atrapasueños para darle ese toque mágico a tu espacio. Con amor." },
        { id: 4, titulo: "Ropa Única", comprado: false, precio: 300, info: "Piezas de ropa seleccionadas, como nuevas. Moda circular y consciente." },
        { id: 5, titulo: "Cerámica de Autor", comprado: true, precio: 0, info: "¡RESERVADO! Tazas y platos hechos a mano. Piezas que cuentan una historia." },
        { id: 6, titulo: "Cámaras Antiguas", comprado: false, precio: 300, info: "Cámaras fotográficas con encanto vintage, listas para usarse." },
        { id: 7, titulo: "Música en Vinilo", comprado: false, precio: 300, info: "Discos de vinilo de todos los géneros. ¡El mejor sonido chido!" },
        { id: 8, titulo: "Plantas Mágicas", comprado: false, precio: 300, info: "Plantas de interior que llenan tu casa de buena energía y amor." }
    ];

    // URL FINAL DEL GOOGLE FORM (Acortada y funcional)
    const GOOGLE_FORM_URL = "https://forms.gle/D5ph8YsqCKK1iK3F6"; 
    
    const NUMERO_DE_CONTACTO = "+52 55 1234 5678"; 

    const modal = document.getElementById("miModal");
    const modalCuerpo = document.getElementById("modal-cuerpo");

    // --- 2. FUNCIONES DE MODAL Y GENERACIÓN DE CÓDIGO ---

    function cerrarModal() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            cerrarModal();
        }
    }

    function generarCodigoUnico(id) {
        const timestamp = Date.now().toString(36);
        const randomPart = Math.random().toString(36).substring(2, 6);
        return `RCNCT-${id}-${timestamp}-${randomPart}`.toUpperCase();
    }
    
    // --- 3. FUNCIÓN PRINCIPAL AL ABRIR UN SLOT ---
    function abrirSlot(idProducto) {
        const producto = INVENTARIO.find(p => p.id === idProducto);
        if (!producto) return;

        let contenidoHTML = `<h2>${producto.titulo}</h2><p style="font-size: 1.1em;">${producto.info}</p><hr>`;

        if (producto.comprado) {
            // Caso 1: Slot COMPRADO/RESERVADO
            contenidoHTML += '<h3 style="color: #ffcc00;">¡Este artículo está reservado!</h3>';
            contenidoHTML += '<p>Gracias por tu interés. Este producto ya tiene dueño. Explora otros tesoros chidos de nuestro bazar.</p>';
        } else {
            // Caso 2: Slot DISPONIBLE 
            contenidoHTML += `<h3 style="color: #ffcc00;">¿Quieres este lugar chido?</h3>`;
            contenidoHTML += `<p>Reserva con <strong>$${producto.precio} pesos</strong>. Rellena el formulario y obtén tu código de reserva único.</p>`;
            
            // Botón que llama a la función de redirección (con alert)
            contenidoHTML += `<button class="boton-detalle" onclick="redirigirAFormulario('${producto.titulo}', ${producto.id})">Rellenar Formulario de Reserva</button>`;
        }

        modalCuerpo.innerHTML = contenidoHTML;
        modal.style.display = "block";
    }

    // --- 4. FUNCIÓN DE RESERVA (GENERACIÓN DE CÓDIGO ÚNICO Y REDIRECCIÓN CON ALERT) ---
    function redirigirAFormulario(titulo, id) {
        // 1. Generar el código
        const codigoUnico = generarCodigoUnico(id);
        
        // 2. ABRIR EL FORMULARIO EN UNA NUEVA PESTAÑA (URL funcional)
        window.open(GOOGLE_FORM_URL, '_blank');
        
        // 3. MOSTRAR EL CÓDIGO ÚNICO CON EL ALERT (como lo pediste)
        const precio = INVENTARIO.find(p => p.id === id).precio;
        setTimeout(() => {
            // Este es el alert que querías mantener:
            alert(`🎉 ¡PASO FINAL PARA ${titulo}! 🎉\n\nTu CÓDIGO ÚNICO DE RESERVA es: \n${codigoUnico}\n\n1. Rellena el Google Form (se abrió en otra pestaña/ventana).\n2. Envía este CÓDIGO al número ${NUMERO_DE_CONTACTO} para confirmar tu pago de reserva de $${precio} pesos.`);
            cerrarModal(); 
        }, 500); 
    }

    // --- 5. INICIALIZACIÓN ---
    document.addEventListener('DOMContentLoaded', () => {
        INVENTARIO.forEach(producto => {
            if (producto.comprado) {
                const etiqueta = document.querySelector(`.precio-${producto.id}`);
                if (etiqueta) {
                    etiqueta.style.display = 'none';
                }
            }
        });
    });
</script>